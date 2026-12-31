/*
    Silver — the only JavaScript on the site.

    Three enhancements, all optional. The layout adds a `js` class to the
    document before first paint and site.css hides scroll-reveal elements
    only inside that class, so with JavaScript switched off, or if this file
    never loads, every word and every frame is still on the page — the phone
    menu still opens and closes, because it is a real <details>.

    Pages change in place (data-instant-navigation on <body>): the menu in
    the rail binds once, while the reveals and the peek — both inside <main>
    — are torn down and set up again for each new page through setUp(root).
*/
(function () {
    'use strict'

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    var finePointer = window.matchMedia('(pointer: fine)').matches

    // What the current <main> owns — released before the next one is set up.
    var observer = null
    var frame = null

    /* ---- Scroll reveals ------------------------------------------------ */

    function revealOnScroll(scope) {
        var reveals = scope.querySelectorAll('[data-reveal]')

        if (!reveals.length) {
            return
        }

        if (!('IntersectionObserver' in window) || reduced) {
            // No observer support, or the visitor asked for less motion:
            // show everything at once and skip the rest.
            for (var i = 0; i < reveals.length; i++) {
                reveals[i].classList.add('is-visible')
            }

            return
        }

        observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) {
                    return
                }

                entry.target.classList.add('is-visible')
                observer.unobserve(entry.target)
            })
        }, {
            rootMargin: '0px 0px -10% 0px',
            threshold: 0.05,
        })

        for (var j = 0; j < reveals.length; j++) {
            observer.observe(reveals[j])
        }

        // Safety net. An observer never fires in a tab that is hidden or
        // rendered off-screen, which is exactly how screenshot services
        // capture a page — so without this the thumbnail of this template
        // would photograph a blank sheet. On load, reveal anything already
        // inside the viewport; if the document is hidden there will be no
        // scrolling at all, so reveal the lot.
        var settle = function () {
            var hidden = document.visibilityState === 'hidden'

            for (var n = 0; n < reveals.length; n++) {
                var box = reveals[n].getBoundingClientRect()

                // is-shown on top of is-visible: it lands on the finished
                // state with no transition to wait on, which is what makes a
                // load-time capture of this page come out complete.
                if (hidden || (box.top < window.innerHeight && box.bottom > 0)) {
                    reveals[n].classList.add('is-visible')
                    reveals[n].classList.add('is-shown')
                }
            }
        }

        if (document.readyState === 'complete') {
            settle()
        } else {
            window.addEventListener('load', settle)
        }
    }

    /* ---- The mobile menu ------------------------------------------------ */

    // <details> has no light dismiss of its own: without this the phone menu
    // stays open behind whatever you tap next, and Escape does nothing. Both
    // are what anyone who has used a menu expects, so they are wired here
    // rather than left to the one visitor who thinks to tap the icon again.
    var menu = document.querySelector('header details')

    if (menu) {
        document.addEventListener('click', function (event) {
            if (menu.open && !menu.contains(event.target)) {
                menu.open = false
            }
        })

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && menu.open) {
                menu.open = false
                var summary = menu.querySelector('summary')

                if (summary) {
                    summary.focus()
                }
            }
        })
    }

    /* ---- The peek ------------------------------------------------------ */

    // A cover image that follows the cursor down the writing index. Fine
    // pointers only: on touch the list is already complete without it.
    function peekOnHover(scope) {
        var peek = scope.querySelector('[data-peek]')
        var rows = scope.querySelectorAll('[data-peek-src]')

        if (!peek || !rows.length || reduced || !finePointer) {
            return
        }

        var image = peek.querySelector('img')
        var pointer = { x: 0, y: 0 }

        function paint() {
            peek.style.setProperty('--peek-x', pointer.x + 'px')
            peek.style.setProperty('--peek-y', pointer.y + 'px')
            frame = null
        }

        // Place it straight away, without waiting for an animation frame. Used on
        // the way in: mouseenter fires before any mousemove, so deferring here
        // would open the cover at the last known point — the top-left corner on a
        // first hover — for one frame before it caught up.
        function place(event) {
            pointer.x = event.clientX
            pointer.y = event.clientY
            paint()
        }

        function track(event) {
            pointer.x = event.clientX
            pointer.y = event.clientY

            if (!frame) {
                frame = window.requestAnimationFrame(paint)
            }
        }

        for (var k = 0; k < rows.length; k++) {
            rows[k].addEventListener('mouseenter', function (event) {
                var src = event.currentTarget.getAttribute('data-peek-src')

                if (src && image.getAttribute('src') !== src) {
                    image.setAttribute('src', src)
                }

                image.setAttribute('alt', '')
                place(event)
                peek.classList.add('is-open')
            })

            rows[k].addEventListener('mouseleave', function () {
                peek.classList.remove('is-open')
            })

            rows[k].addEventListener('mousemove', track)
        }
    }

    /* ---- Set-up and tear-down of what lives inside <main> --------------- */

    function tearDown() {
        if (observer) {
            observer.disconnect()
            observer = null
        }

        if (frame) {
            window.cancelAnimationFrame(frame)
            frame = null
        }
    }

    function setUp(scope) {
        tearDown()
        revealOnScroll(scope)
        peekOnHover(scope)
    }

    // This file is deferred, so the page is already parsed.
    setUp(document)

    document.addEventListener('instant:navigated', function (event) {
        if (menu) {
            menu.open = false
        }

        setUp(event.detail.main)
    })
})()
