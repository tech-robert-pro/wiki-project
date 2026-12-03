# Incident Postmortem: Bot-Driven Outage & Hardening

> **De-branded and sanitized:** no employer, no domains, no tool names that
> identify the site, no attack specifics a bad actor could reuse. [Bracketed
> items] need your real values before committing.

## Summary

The documentation platform suffered a full outage caused by aggressive scraper
traffic exhausting PHP workers. Diagnosis, mitigation, and the hardening
program that followed are documented here — both as an operational record and
as a repeatable playbook for any small, solo-administered MediaWiki
deployment.

## Timeline (compressed)

| Phase | What happened | Action taken |
|---|---|---|
| Detection | Site unresponsive; users reporting failures | Checked server load: all PHP-FPM workers saturated |
| Diagnosis | Access logs showed sustained automated requests at rates far exceeding human traffic | Identified request pattern; confirmed resource exhaustion, not data loss |
| Mitigation | Blocked offending traffic at the web server layer | Site recovered immediately |
| Hardening (days following) | Repeated probing attempts continued | Full hardening pass (below) |

## Root cause

The stack ran uncached with a permissive default configuration: every request
executed PHP, public entry points exposed more than necessary, and background
jobs ran inline with page requests. Under normal traffic this was invisible; a
bot operating at thousands of requests per minute converted latent fragility
into downtime. The bots were the trigger, the architecture was the cause.

## Hardening measures

1. **Blocking at the edge.** Malicious request patterns blocked at the web
   server before reaching PHP. Application-layer blocking was rejected as a
   fix — if PHP must execute to reject a request, the attacker still spends
   your CPU.
2. **Page caching.** Enabled so anonymous (the overwhelming majority of)
   traffic is served static. Repeat page loads measured roughly **4× faster**.
3. **Reduced attack surface.** Closed public exposure of the installer,
   version disclosure files, and user lists.
4. **Security headers.** Added standard hardening headers
   ([list the ones you set, e.g. HSTS, X-Content-Type-Options, frame options]).
5. **Scheduled jobs.** Moved background jobs from inline execution to a
   scheduled runner, so page requests stop paying for maintenance work.

## Monitoring & prevention (if applicable)

- [Did you add uptime monitoring / alerting after this? If yes, one sentence.]
- [Rate-limiting rules that persist beyond the incident?]
- [Backup restore verified as part of the recovery checklist?]

## Lessons for solo-administered deployments

- Cache-first architecture is not an optimization; it is the difference
  between surviving and not surviving a traffic anomaly.
- The exposure audit ("what is publicly reachable that doesn't need to be?")
  takes an hour and should be done before an incident forces it.
- Diagnose from the resource layer up (CPU/workers → web server logs →
  application). Symptoms at the application level were misleading; worker
  saturation was the truth.

## What I'd do differently

Health monitoring before the outage, not after — the incident was detected by
users before it was detected by me. Solo operation means your alerting has to
be your pager.
