document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    const isDesktop = window.innerWidth > 1024 && !window.matchMedia("(pointer: coarse)").matches;

    // 1. Lenis Smooth Scrolling (Desktop only; native touch scroll on mobile/tablet)
    if (isDesktop) {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            smooth: true,
        });
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
    }

    // 2. Custom Cursor (Desktop non-touch only)
    const cursor = document.getElementById('cursor');
    if (cursor && isDesktop) {
        window.addEventListener('mousemove', (e) => {
            gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1, ease: "power2.out" });
        });

        // Enlarge cursor on hover of links/buttons
        const interactables = document.querySelectorAll('a, .neu-btn, .work-card, .scatter-img');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => gsap.to(cursor, { scale: 2 }));
            el.addEventListener('mouseleave', () => gsap.to(cursor, { scale: 1 }));
        });
    }

    const mm = gsap.matchMedia();

    // 3. Hero Animation (Desktop only so mobile/tablet scroll is never pinned/stuck)
    const heroWrap = document.querySelector('.hero-sticky');
    if (heroWrap) {
        mm.add("(min-width: 1025px)", () => {
            gsap.to(heroWrap, {
                scrollTrigger: {
                    trigger: '#hero-wrap',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true
                },
                opacity: 0,
                y: -100
            });
        });
    }

    // 4. Marquee Logic (matching template behavior)
    const m1 = document.getElementById('marquee-1');
    const m2 = document.getElementById('marquee-2');

    // Continuous horizontal animation
    if (m1 && m2) {
        gsap.to(m1, { xPercent: -50, repeat: -1, duration: 20, ease: "none", force3D: true });
        gsap.set(m2, { xPercent: -50 });
        gsap.to(m2, { xPercent: 0, repeat: -1, duration: 20, ease: "none", force3D: true });

        // Vertical scroll interaction only on desktop so mobile/tablet rows never stack
        mm.add("(min-width: 1025px)", () => {
            const tlMarquee = gsap.timeline({
                scrollTrigger: {
                    trigger: '#marquee-section',
                    start: 'top center',
                    end: '110% center',
                    scrub: 0.1
                }
            });
            tlMarquee.fromTo(m1, { yPercent: 0 }, { yPercent: -100 });
            tlMarquee.fromTo(m2, { yPercent: 0 }, { yPercent: -100 }, '<');
        });
    }

    // 5. Works Section (Sticky Counter Logic matching template, active when counter col is shown)
    const workCards = document.querySelectorAll('.work-card');
    const workIndex = document.getElementById('work-index');
    let currentIndex = 0;

    if (workCards.length > 0 && workIndex) {
        mm.add("(min-width: 901px)", () => {
            workCards.forEach((card, i) => {
                gsap.to(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 40%',
                        end: 'bottom 40%',
                        scrub: false,
                        onEnter: () => {
                            if (currentIndex !== i) {
                                animateCounter(i + 1);
                                currentIndex = i;
                            }
                        },
                        onEnterBack: () => {
                            if (currentIndex !== i) {
                                animateCounterBack(i + 1);
                                currentIndex = i;
                            }
                        }
                    }
                });
            });
        });
    }

    function animateCounter(newNum) {
        gsap.timeline()
            .to(workIndex, { yPercent: -100, duration: 0.2, ease: "power2.in" })
            .set(workIndex, { innerText: newNum + ".", yPercent: 100 })
            .to(workIndex, { yPercent: 0, duration: 0.2, ease: "power2.out" });
    }

    function animateCounterBack(newNum) {
        gsap.timeline()
            .to(workIndex, { yPercent: 100, duration: 0.2, ease: "power2.in" })
            .set(workIndex, { innerText: newNum + ".", yPercent: -100 })
            .to(workIndex, { yPercent: 0, duration: 0.2, ease: "power2.out" });
    }

    // 6. Infinite Image Marquee Gallery
    const imagesArray = [
        "WhatsApp Image 2026-08-31 at 12.15.19 PM (1).jpeg", "WhatsApp Image 2026-08-31 at 12.15.19 PM.jpeg",
        "WhatsApp Image 2026-08-31 at 12.15.20 PM (1).jpeg", "WhatsApp Image 2026-08-31 at 12.15.20 PM (2).jpeg", "WhatsApp Image 2026-08-31 at 12.15.20 PM.jpeg",
        "WhatsApp Image 2026-08-31 at 12.15.21 PM (1).jpeg", "WhatsApp Image 2026-08-31 at 12.15.21 PM (2).jpeg", "WhatsApp Image 2026-08-31 at 12.15.21 PM.jpeg",
        "WhatsApp Image 2026-08-31 at 12.15.22 PM (1).jpeg", "WhatsApp Image 2026-08-31 at 12.15.22 PM (2).jpeg", "WhatsApp Image 2026-08-31 at 12.15.22 PM (3).jpeg", "WhatsApp Image 2026-08-31 at 12.15.22 PM.jpeg",
        "WhatsApp Image 2026-08-31 at 12.15.23 PM (1).jpeg", "WhatsApp Image 2026-08-31 at 12.15.23 PM (2).jpeg", "WhatsApp Image 2026-08-31 at 12.15.23 PM.jpeg",
        "WhatsApp Image 2026-08-31 at 12.15.24 PM (1).jpeg", "WhatsApp Image 2026-08-31 at 12.15.24 PM (2).jpeg", "WhatsApp Image 2026-08-31 at 12.15.24 PM.jpeg",
        "WhatsApp Image 2026-08-31 at 12.15.25 PM (1).jpeg", "WhatsApp Image 2026-08-31 at 12.15.25 PM (2).jpeg", "WhatsApp Image 2026-08-31 at 12.15.25 PM.jpeg",
        "WhatsApp Image 2026-08-31 at 12.15.26 PM (1).jpeg", "WhatsApp Image 2026-08-31 at 12.15.26 PM (2).jpeg", "WhatsApp Image 2026-08-31 at 12.15.26 PM.jpeg",
        "WhatsApp Image 2026-08-31 at 12.15.27 PM (1).jpeg", "WhatsApp Image 2026-08-31 at 12.15.27 PM (2).jpeg", "WhatsApp Image 2026-08-31 at 12.15.27 PM.jpeg"
    ];

    const row1 = document.getElementById('img-row-1');
    const row2 = document.getElementById('img-row-2');
    const row3 = document.getElementById('img-row-3');

    if (row1 && row2 && row3) {
        // Divide the 27 images into 3 chunks of 9
        const chunks = [
            imagesArray.slice(0, 9),
            imagesArray.slice(9, 18),
            imagesArray.slice(18, 27)
        ];

        const rows = [row1, row2, row3];

        rows.forEach((row, rowIndex) => {
            // We append the chunk TWICE to create a seamless infinite loop
            const chunk = chunks[rowIndex];
            for(let loop = 0; loop < 2; loop++) {
                chunk.forEach(imgSrc => {
                    const item = document.createElement('div');
                    item.className = 'img-marquee-item';
                    item.innerHTML = `<img src="images/${imgSrc}" loading="lazy" alt="Organic Lead">`;
                    row.appendChild(item);
                });
            }
        });

        // Setup GSAP infinite scrolling
        // row 1 & 3 move Left (-50%), row 2 moves Right (+50%)
        gsap.to(row1, { xPercent: -50, ease: "none", duration: 35, repeat: -1, force3D: true });

        // For row 2 to move right continuously, start it at -50% and move to 0
        gsap.set(row2, { xPercent: -50 });
        gsap.to(row2, { xPercent: 0, ease: "none", duration: 40, repeat: -1, force3D: true });

        gsap.to(row3, { xPercent: -50, ease: "none", duration: 30, repeat: -1, force3D: true });

        // Add scroll velocity to the marquees on desktop only
        mm.add("(min-width: 1025px)", () => {
            const tlMarqueeImgs = gsap.timeline({
                scrollTrigger: {
                    trigger: '#organic-marquee-gallery',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                }
            });

            tlMarqueeImgs.to(row1, { x: "-=300px" }, 0);
            tlMarqueeImgs.to(row2, { x: "+=300px" }, 0);
            tlMarqueeImgs.to(row3, { x: "-=300px" }, 0);
        });
    }

});
