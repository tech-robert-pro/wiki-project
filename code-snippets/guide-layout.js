'use strict';

/* ── Three-column guide layout (steps 0–9) — TEST MODE: only with ?layout=3 in the address ── */
mw.hook( 'wikipage.content' ).add( function () {
    if ( new URLSearchParams( location.search ).get( 'layout' ) !== '3' ) { return; }  // test switch
    if ( !document.querySelector( '.pdf-download-enabled' ) ) { return; }            // guide pages only
    var toc = document.getElementById( 'toc' );
    var main = document.getElementById( 'maincontentwrapper' );
    var bodyContent = document.getElementById( 'bodyContent' );
    if ( !toc || !main || !bodyContent || document.getElementById( 'gl-chapters' ) ) { return; }
    var tocChapters = toc.querySelectorAll( 'li.toclevel-1' );
    if ( !tocChapters.length ) { return; }                                             // no chapters: normal layout

    document.body.classList.add( 'gl-3col' );

    var guideName = mw.config.get( 'wgTitle' ).replace( /\/[a-z]{2,3}(-[a-z]+)?$/i, '' ) + ' User Guide';
    var idOf = function ( a ) {
        var h = a.getAttribute( 'href' ) || '';
        try { return decodeURIComponent( h.slice( 1 ) ); } catch ( e ) { return h.slice( 1 ); }
    };
    var textOf = function ( a ) { return ( a.querySelector( '.toctext' ) || a ).textContent; };
    var makeLink = function ( a ) {
        var l = document.createElement( 'a' );
        l.href = a.getAttribute( 'href' );
        l.textContent = textOf( a );
        return l;
    };

    // Desktop (1200 px+): left column with the chapters
    var nav = document.createElement( 'nav' );
    nav.id = 'gl-chapters';
    nav.setAttribute( 'aria-label', 'Guide chapters' );
    var title = document.createElement( 'div' );
    title.className = 'gl-chapters-title';
    title.textContent = guideName;
    nav.appendChild( title );
    var list = document.createElement( 'ol' );
    nav.appendChild( list );

    // Tablet and phone (under 1200 px): one "Contents" bar that opens to chapters + sections
    var bar = document.createElement( 'details' );
    bar.id = 'gl-guidebar';
    var summary = document.createElement( 'summary' );
    var kicker = document.createElement( 'span' );
    kicker.className = 'gl-guidebar-kicker';
    kicker.textContent = 'Contents';
    var label = document.createElement( 'span' );
    label.className = 'gl-guidebar-label';
    summary.appendChild( kicker );
    summary.appendChild( label );
    bar.appendChild( summary );
    var barList = document.createElement( 'ol' );
    barList.className = 'gl-guidebar-list';
    barList.setAttribute( 'aria-label', guideName );
    bar.appendChild( barList );

    // Build both from the TOC
    var chapters = [], sections = [], subsections = [];
    tocChapters.forEach( function ( li ) {
        var a = li.querySelector( ':scope > a' );
        if ( !a ) { return; }
        var leftItem = document.createElement( 'li' );
        var left = makeLink( a );
        leftItem.appendChild( left );
        list.appendChild( leftItem );

        var barItem = document.createElement( 'li' );
        barItem.appendChild( makeLink( a ) );
        barList.appendChild( barItem );

        var span = document.getElementById( idOf( a ) );
        var ch = { el: span ? ( span.closest( 'h1' ) || span ) : null, left: left, li: li, barItem: barItem, name: textOf( a ) };

        var subs = li.querySelectorAll( ':scope > ul > li.toclevel-2 > a' );
        if ( subs.length ) {
            var subList = document.createElement( 'ol' );
            subs.forEach( function ( sa ) {
                var sItem = document.createElement( 'li' );
                var sLink = makeLink( sa );
                sItem.appendChild( sLink );
                subList.appendChild( sItem );
                var sSpan = document.getElementById( idOf( sa ) );
                if ( sSpan ) {
                    sections.push( { el: sSpan.closest( 'h2' ) || sSpan, link: sa, barLink: sLink, chapter: ch, name: textOf( sa ) } );
                }
            } );
            barItem.appendChild( subList );
        }
        // H3 entries (third TOC level) of this chapter, for highlighting in the right column
        li.querySelectorAll( 'li.toclevel-3 > a' ).forEach( function ( ta ) {
            var tSpan = document.getElementById( idOf( ta ) );
            if ( tSpan ) { subsections.push( { el: tSpan.closest( 'h3' ) || tSpan, link: ta, chapter: ch } ); }
        } );
        if ( ch.el ) { chapters.push( ch ); }
    } );

    main.parentNode.insertBefore( nav, main );
    bodyContent.parentNode.insertBefore( bar, bodyContent );

    // ── Step 6: Previous / Next links at the end of each chapter ──
    var pagerLink = function ( ch, isNext ) {
        var a = document.createElement( 'a' );
        a.href = ch.left.getAttribute( 'href' );
        a.className = isNext ? 'gl-next' : 'gl-prev';
        var kick = document.createElement( 'span' );
        kick.className = 'gl-pager-kicker';
        kick.textContent = isNext ? 'Next chapter' : 'Previous chapter';
        var name = document.createElement( 'span' );
        name.className = 'gl-pager-name';
        name.textContent = isNext ? ch.name + ' \u2192' : '\u2190 ' + ch.name;
        a.appendChild( kick );
        a.appendChild( name );
        return a;
    };
    chapters.forEach( function ( ch, i ) {
        var prev = chapters[ i - 1 ], next = chapters[ i + 1 ];
        var pager = document.createElement( 'nav' );
        pager.className = 'gl-chapter-pager';
        pager.setAttribute( 'aria-label', 'Chapter navigation' );
        if ( prev ) { pager.appendChild( pagerLink( prev, false ) ); }
        if ( next ) { pager.appendChild( pagerLink( next, true ) ); }
        if ( next ) {
            next.el.parentNode.insertBefore( pager, next.el );   // just before the next chapter's heading
        } else {
            ch.el.parentNode.appendChild( pager );               // end of the last chapter
        }
    } );

    // ── Step 9: one chapter at a time ──
    // Wrap each chapter (its heading up to the next chapter heading) in its own <section>
    var paged = false, shown = null;
    var chParent = chapters.length ? chapters[ 0 ].el.parentNode : null;
    var canPage = !!chParent && chapters.every( function ( c ) { return c.el.parentNode === chParent; } );
    if ( canPage ) {
        chapters.forEach( function ( ch, i ) {
            var box = document.createElement( 'section' );
            box.className = 'gl-chapter';
            chParent.insertBefore( box, ch.el );
            var stop = chapters[ i + 1 ] ? chapters[ i + 1 ].el : null;
            var node = ch.el;
            while ( node && node !== stop ) {
                var nextNode = node.nextSibling;
                box.appendChild( node );
                node = nextNode;
            }
            ch.box = box;
        } );
        paged = true;
        document.body.classList.add( 'gl-paged' );
    }

    // Show the chapter that contains the address's #target (or the first chapter)
    var targetOf = function () {
        var id = location.hash.slice( 1 );
        if ( !id ) { return null; }
        try { id = decodeURIComponent( id ); } catch ( e ) {}
        return document.getElementById( id );
    };
    var showChapter = function ( ch ) {
        chapters.forEach( function ( x ) { x.box.classList.toggle( 'is-shown', x === ch ); } );
        shown = ch;
    };
    var route = function ( scroll ) {
        if ( !paged ) { return; }
        var target = targetOf();
        var ch = null;
        if ( target ) {
            chapters.forEach( function ( x ) { if ( x.box.contains( target ) ) { ch = x; } } );
        }
        showChapter( ch || shown || chapters[ 0 ] );
        if ( scroll ) {
            // A chapter link opens the chapter like a new page (top of the page);
            // a section link scrolls to that section
            if ( target && ch && !ch.el.contains( target ) ) { target.scrollIntoView(); } else { window.scrollTo( 0, 0 ); }
        }
        update();
    };
    window.addEventListener( 'hashchange', function () { route( true ); } );
    // Clicking a link to the place you're already at (same #address) still jumps there
    document.addEventListener( 'click', function ( e ) {
        var a = e.target.closest( 'a[href^="#"]' );
        if ( paged && a && a.getAttribute( 'href' ) === location.hash ) { e.preventDefault(); route( true ); }
    } );

    // "Show whole guide" switch (for Ctrl+F across the whole guide), in both menus
    var toggles = [];
    var setPaged = function ( on ) {
        paged = on && canPage;
        document.body.classList.toggle( 'gl-paged', paged );
        toggles.forEach( function ( t ) { t.textContent = paged ? 'Show whole guide' : 'Show one chapter at a time'; } );
        if ( paged ) { window.scrollTo( 0, 0 ); route( false ); } else { if ( shown ) { shown.el.scrollIntoView(); } update(); }
    };
    var makeToggle = function ( holder ) {
        var b = document.createElement( 'button' );
        b.type = 'button';
        b.className = 'gl-paged-toggle';
        b.addEventListener( 'click', function () {
            setPaged( !paged );
            bar.open = false;
        } );
        holder.appendChild( b );
        toggles.push( b );
    };
    if ( canPage ) {
        makeToggle( nav );
        makeToggle( bar );
    }

    // Close the bar after choosing a link, or with Escape
    bar.addEventListener( 'click', function ( e ) {
        if ( e.target.closest( 'a' ) ) { bar.open = false; }
    } );
    bar.addEventListener( 'keydown', function ( e ) {
        if ( e.key === 'Escape' ) { bar.open = false; summary.focus(); }
    } );

    // Right column on desktop: "On this page"
    var tocTitle = document.querySelector( '#tweekiTOC .toctitle h2' );
    if ( tocTitle ) { tocTitle.textContent = 'On this page'; }

    // Follow the reader: the last heading whose top has passed 120 px is the one being read
    var lastOf = function ( items ) {
        var cur = items[ 0 ];
        for ( var i = 0; i < items.length; i++ ) {
            if ( items[ i ].el.getBoundingClientRect().top <= 120 ) { cur = items[ i ]; } else { break; }
        }
        return cur;
    };
    var update = function () {
        var c = paged ? shown : lastOf( chapters );
        chapters.forEach( function ( x ) {
            var on = x === c;
            x.left.classList.toggle( 'is-current', on );
            if ( on ) { x.left.setAttribute( 'aria-current', 'true' ); } else { x.left.removeAttribute( 'aria-current' ); }
            x.li.classList.toggle( 'gl-toc-current', on );
            x.barItem.classList.toggle( 'is-current', on );
        } );
        var pool = paged ? sections.filter( function ( x ) { return x.chapter === c; } ) : sections;
        var s = lastOf( pool );
        var reached = !!( s && c && s.chapter === c && s.el.getBoundingClientRect().top <= 120 );
        sections.forEach( function ( x ) {
            var on = reached && x === s;
            x.link.classList.toggle( 'gl-active', on );
            x.barLink.classList.toggle( 'gl-active', on );
        } );
        // H3: highlight the one being read, if it belongs to the highlighted H2
        var subPool = subsections.filter( function ( x ) { return x.chapter === c; } );
        var t = lastOf( subPool );
        var tReached = !!( t && t.el.getBoundingClientRect().top <= 120 && ( !reached || s.link.parentNode.contains( t.link ) ) );
        subsections.forEach( function ( x ) { x.link.classList.toggle( 'gl-active', tReached && x === t ); } );
        label.textContent = c ? c.name + ( reached ? ' › ' + s.name : '' ) : '';
    };
    var ticking = false;
    window.addEventListener( 'scroll', function () {
        if ( !ticking ) {
            ticking = true;
            requestAnimationFrame( function () { ticking = false; update(); } );
        }
    }, { passive: true } );
    if ( canPage ) { setPaged( true ); route( !!location.hash ); } else { update(); }
} );


/* ── TOC accordion ──────────────────────────────────────────────────────── */
/* The toggle is a real <button> placed AFTER the link, not inside it:
   - no nested interactive controls (axe: nested-interactive)
   - no overlapping touch targets (WCAG 2.2 SC 2.5.8)
   - Enter and Space work natively, so no keydown handler is needed       */
mw.hook( 'wikipage.content' ).add( function () {
    var $toc = $( '#tweekiTOC' );
    if ( !$toc.length ) return;

    $toc.find( 'li.toclevel-1' ).each( function ( i ) {
        var $li = $( this );
        var $a  = $li.children( 'a' );
        var $ul = $li.children( 'ul' );
        if ( !$ul.length || $li.children( '.toc-chevron' ).length ) return; // no sub-list, or already set up

        var name  = $.trim( $a.find( '.toctext' ).text() ) || $.trim( $a.text() );
        var subId = 'toc-sub-' + i;

        $ul.attr( 'id', subId ).addClass( 'toc-sub-collapsed' );

        var $btn = $( '<button type="button" class="toc-chevron" aria-expanded="false"></button>' )
            .attr( 'aria-controls', subId )
            .attr( 'aria-label', name + ' subsections' )
            .append( '<span aria-hidden="true">\u276f</span>' );
        $a.after( $btn );

        function setOpen( open ) {
            $ul.toggleClass( 'toc-sub-collapsed', !open );
            $btn.toggleClass( 'open', open ).attr( 'aria-expanded', open ? 'true' : 'false' );
        }

        // Following the link to a section also expands its subsections (unchanged behaviour)
        $a.on( 'click', function () {
            setOpen( true );
        } );

        $btn.on( 'click', function () {
            setOpen( $ul.hasClass( 'toc-sub-collapsed' ) );
        } );
    } );
} );
