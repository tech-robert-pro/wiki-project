# Backup Procedure — Nightly Backup & Restore Verification

> Sanitized from production operations notes. Structure, schedule, and
> commands are real; identifying paths are genericized.

## What gets backed up

A MediaWiki install is only restorable if **three** things are captured
together — a database dump alone loses uploads, and images alone lose content.
This routine captures four artifacts:

| Artifact | What it holds | Cadence | Size |
|---|---|---|---|
| `db-my_wiki.sql.gz` | Full database dump (`mysqldump --single-transaction`) — all pages, revisions, user accounts, extension tables | Nightly | ~57 MB |
| `server-config.tar.gz` | `/etc/nginx`, `/etc/php/8.3/fpm`, `LocalSettings.php`, `robots.txt` | Nightly | small |
| `www-data.crontab` | The scheduled-job entries (job runner, parser-cache purge, sitemap, site scan) | Nightly | tiny |
| `site-files.tar.gz` | `/var/www/wiki` **excluding** `cache/`, `images/thumb/`, `images/temp/`, `sitemap/` (MediaWiki rebuilds all four) | Sundays, or on demand via `wiki-backup.sh full` | ~3.2 GB |

First full run: **3.2 GB in about 6 minutes**.

**No MySQL password is stored anywhere in this setup.** The script runs as
root and uses MySQL's socket authentication, so the dump needs no credential.
The backups themselves are treated as secret — the dump contains user data,
and the config archive contains `LocalSettings.php`:

- Backup folders `chmod 700`, files `600`, owned by the admin user
- Never shared, never copied to a public location

## Schedule

- **Frequency:** nightly at 03:45 from root's crontab (after the scheduled
  job runner's window)
- **Retention:** 14 days — two weekly site-file sets — then pruned
- **Storage:** `/home/ubuntu/backups/YYYY-MM-DD/` on the server's disk,
  plus a weekly off-server copy (below)

## The script

Production script: `/usr/local/sbin/wiki-backup.sh` (mode 750). Shape:

```bash
#!/bin/bash
# Sketch of the production routine — not the literal script.
set -euo pipefail

STAMP=$(date +%F)
BACKUP_DIR="/home/ubuntu/backups/$STAMP"

mkdir -p "$BACKUP_DIR"

# 1. Database dump (root socket login; --single-transaction: no table
#    locking, consistent snapshot while the wiki serves traffic)
mysqldump --single-transaction my_wiki | gzip > "$BACKUP_DIR/db-my_wiki.sql.gz"

# 2. Server configuration
tar -czf "$BACKUP_DIR/server-config.tar.gz" \
    /etc/nginx /etc/php/8.3/fpm \
    /var/www/wiki/LocalSettings.php /var/www/wiki/robots.txt

# 3. Scheduled jobs
crontab -u www-data -l > "$BACKUP_DIR/www-data.crontab"

# 4. Site files — full run only; nightly runs skip this 3.2 GB step
[ "$1" = full ] && tar -czf "$BACKUP_DIR/site-files.tar.gz" \
    --exclude=cache --exclude=images/thumb --exclude=images/temp \
    --exclude=sitemap /var/www/wiki

# 5. Prune: keep 14 days
find /home/ubuntu/backups -maxdepth 1 -mtime +14 -exec rm -rf {} \;

echo "backup OK: $(du -sh $BACKUP_DIR | cut -f1)"
```

**Install** (paste via terminal, not file-upload — multi-line uploads to
`/tmp` proved unreliable):

```bash
sudo tee /usr/local/sbin/wiki-backup.sh <<'EOF'
(…script content…)
EOF
sudo chmod 750 /usr/local/sbin/wiki-backup.sh
sudo /usr/local/sbin/wiki-backup.sh full     # test run before scheduling
```

**Schedule:**

```bash
(sudo crontab -l 2>/dev/null; echo '45 3 * * * /usr/local/sbin/wiki-backup.sh >> /var/log/mediawiki/backup.log 2>&1') | sudo crontab -
```

**Verify it ran:** `tail /var/log/mediawiki/backup.log` should end with
`backup OK: <size>` for each night. Checking this line is part of the
quarterly maintenance pass (see update-checklist.md).

## Off-server copy

The backups live on the server's **only disk** — a server-loss scenario
would take the production data and every backup with it. Mitigation: after
Sunday's full run, synchronize `/home/ubuntu/backups` to a PC or network
share (GUI file-sync tool; a few GB over the LAN).

**Known limitation — this step is manual.** No automatic copy leaves the
server today. Automating it (scheduled rsync to a second machine or object
storage) is a tracked maintenance item, not a solved one.

## Restore procedure

> **Not yet rehearsed.** The steps below are written but unverified — a
> trial restore on a spare server is outstanding. Treat them as the plan,
> not the proof, until the verification log below has a passing row.

1. **Database:** `gunzip -c db-my_wiki.sql.gz | sudo mysql my_wiki`
2. **Site files:** `sudo tar -xzf site-files.tar.gz -C /var/www`
3. **Configuration:** unpack `server-config.tar.gz` to a **scratch folder**
   and copy back only what is needed — unpacking over `/` overwrites live
   config wholesale.
4. **Scheduled jobs:** `sudo crontab -u www-data www-data.crontab`
5. **Bring it up:** `sudo touch /var/www/wiki/LocalSettings.php` (clears the
   file cache), reload nginx and PHP-FPM, then run the health checks in
   update-checklist.md (site scan, core-page checks).

## Restore verification log

A backup is unverified until it has been **restored**. Quarterly, on a spare
machine or VM: restore all artifacts, confirm a recent page loads, images
render, a known recent edit is present, and login works. Record it here.

| Date | Backup tested | Restored to | Result | Notes |
|---|---|---|---|---|
| — | — | — | **Pending** | Trial restore outstanding; first verification not yet run. Dumps are ~57 MB and compress cleanly, but "should work" is not a result. |

Failure to verify is the most common way backups fail silently for years —
compressed dumps corrupt, paths drift, MySQL versions become incompatible.
Ten minutes a quarter buys certainty. This row stays honest until it's done.

## Note: version control

Custom skin code, the guide-layout JavaScript/CSS, and this operations
documentation live in git, not just in backups. The backup protects
**content**; version control protects the **code and process** that present
it. This repository is the sanitized public mirror of the latter.
