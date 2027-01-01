document.addEventListener("DOMContentLoaded", () => {
    
    // --- 0. MOBILE MENU ---
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("nav-links");
    hamburger.addEventListener("click", () => {
        const open = navLinks.classList.toggle("open");
        hamburger.setAttribute("aria-expanded", open ? "true" : "false");
        hamburger.textContent = open ? "✕" : "☰";
    });
    navLinks.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
            navLinks.classList.remove("open");
            hamburger.textContent = "☰";
            hamburger.setAttribute("aria-expanded", "false");
        });
    });

    // --- 1. SCROLL ANIMATIONS ---
    const faders = document.querySelectorAll('.fade-in');
    
    const appearOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px" 
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); 
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // --- 2. HERO PHOTO FADE ON SCROLL ---
    let ticking = false;
    const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            document.body.classList.toggle('scrolled', window.scrollY > 60);
            ticking = false;
        });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // --- 3. PROJECTS PHOTO FADE IN/OUT ---
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
        const projectsObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                projectsSection.classList.toggle('photo-on', entry.isIntersecting);
            });
        }, { threshold: 0.12 });
        projectsObserver.observe(projectsSection);
    }

    // --- 4. FIELD PHOTO GALLERIES & LIGHTBOX ---
    const galleries = {
        solar: {
            label: "01 / Off-Grid Solar PV — Klinik Kesihatan",
            items: [
                {
                    src: "photos/solar-array-wide.jpg",
                    short: "Rural off-grid PV array installation",
                    caption: "Ground-mounted off-grid Solar PV array installed with the EK Jaya site team for a rural health clinic (Klinik Kesihatan)."
                },
                {
                    src: "photos/solar-dc-wiring.jpg",
                    short: "Hands-on DC string wiring under array",
                    caption: "DC string wiring and cable management underneath the mounted solar PV structure."
                },
                {
                    src: "photos/solar-mc4-closeup.jpg",
                    short: "MC4 connector & junction box wiring",
                    caption: "Close-up of MC4 connector termination and underside PV panel junction box wiring."
                },
                {
                    src: "photos/solar-inverter-routing.jpg",
                    short: "Under-array routing to inverter room",
                    caption: "Under-array structure and DC cable routing leading into the inverter and AC/DC control panel room."
                }
            ]
        },
        mill: {
            label: "02 / Palm Oil Mill Overhaul & Plant PM",
            items: [
                {
                    src: "photos/mill-bearing-pm.jpg",
                    short: "Bearing inspection & greasing (full PPE)",
                    caption: "Routine preventive maintenance: bearing inspection and greasing on an industrial centrifugal blower at Borneo Samudera Palm Oil Mill."
                },
                {
                    src: "photos/mill-digester-interior.jpg",
                    short: "Digester vessel shaft & stirring arms",
                    caption: "Interior view of the press-station digester vessel showing the vertical shaft and stirring arms during overhaul inspection."
                },
                {
                    src: "photos/mill-overhaul-parts.jpg",
                    short: "Staged stirring arms & clamping bolts",
                    caption: "Replacement stirring arms, expeller blades, and high-tensile clamping bolts staged on the press deck for digester vessel overhaul."
                }
            ]
        }
    };

    const lightbox = document.getElementById('photo-lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbMeta = document.getElementById('lightbox-meta');
    const lbCaption = document.getElementById('lightbox-caption');
    const lbClose = document.getElementById('lightbox-close');
    const lbPrev = document.getElementById('lightbox-prev');
    const lbNext = document.getElementById('lightbox-next');

    let activeKey = null;
    let activeIdx = 0;

    function renderLightbox() {
        if (!activeKey || !galleries[activeKey]) return;
        const g = galleries[activeKey];
        const item = g.items[activeIdx];
        lbImg.src = item.src;
        lbImg.alt = item.caption;
        lbMeta.textContent = `${g.label}  ·  ${activeIdx + 1} / ${g.items.length}`;
        lbCaption.textContent = item.caption;
    }

    function openLightbox(key, idx) {
        activeKey = key;
        activeIdx = idx;
        renderLightbox();
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.hidden = true;
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.card-gallery').forEach((card) => {
        const key = card.dataset.gallery;
        const g = galleries[key];
        if (!g) return;

        let idx = 0;
        const img = card.querySelector('img');
        const countEl = card.querySelector('.photo-count');
        const capEl = card.querySelector('.photo-caption');

        const updateCard = () => {
            const item = g.items[idx];
            img.src = item.src;
            img.alt = item.caption;
            if (countEl) countEl.textContent = `${idx + 1} / ${g.items.length}`;
            if (capEl) capEl.textContent = item.short;
        };

        card.querySelector('.photo-prev')?.addEventListener('click', (e) => {
            e.stopPropagation();
            idx = (idx - 1 + g.items.length) % g.items.length;
            updateCard();
        });

        card.querySelector('.photo-next')?.addEventListener('click', (e) => {
            e.stopPropagation();
            idx = (idx + 1) % g.items.length;
            updateCard();
        });

        card.addEventListener('click', () => openLightbox(key, idx));
    });

    if (lightbox) {
        lbClose.addEventListener('click', closeLightbox);
        lightbox.querySelector('.lightbox-backdrop').addEventListener('click', closeLightbox);
        lbPrev.addEventListener('click', () => {
            if (!activeKey) return;
            const len = galleries[activeKey].items.length;
            activeIdx = (activeIdx - 1 + len) % len;
            renderLightbox();
        });
        lbNext.addEventListener('click', () => {
            if (!activeKey) return;
            const len = galleries[activeKey].items.length;
            activeIdx = (activeIdx + 1) % len;
            renderLightbox();
        });
        document.addEventListener('keydown', (e) => {
            if (lightbox.hidden) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') lbPrev.click();
            if (e.key === 'ArrowRight') lbNext.click();
        });
    }
});
