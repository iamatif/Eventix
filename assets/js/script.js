// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", function() {

    // --- 1. Master Animation Function ---
    // Selector: Kaun sa text animate hoga
    // Trigger: Kis area par scroll karne se hoga
    function animateTextAlways(selector, triggerElement = null) {
        gsap.to(selector, {
            scrollTrigger: {
                trigger: triggerElement || selector,
                start: "top 85%", // Jab element 85% screen par aaye
                end: "bottom 15%", // Jab element screen se nikalne wala ho
                
                // Sabse important line: 
                // onEnter, onLeave, onEnterBack, onLeaveBack
                toggleActions: "restart none none none", 
                
                // Agar aap chahte hain ke scroll ke saath text move kare (Scrubbing), 
                // to aap niche wali line uncomment kar sakte hain:
                // scrub: 1 
            },
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
            overwrite: "auto" // Animation conflicts ko rokne ke liye
        });
    }

    // --- 2. Initial Reset (Taaki text pehle se niche aur invisible ho) ---
    const allAnimatedText = `.hero-title, .hero-subtitle, .section-title, .section-subtitle, 
                             .card-title, .card-text, .occ-title, .feat-title, .feat-desc, 
                             .vendor-name, .vendor-desc, .cta-title, .cta-subtitle, 
                             .footer-heading, .footer-tagline, .footer-links li, .copyright-text`;
    
    gsap.set(allAnimatedText, { y: 40, autoAlpha: 0 });

    // --- 3. Hero Section (Page Load Animation) ---
    gsap.to(".hero-title, .hero-subtitle", {
        y: 0,
        autoAlpha: 1,
        duration: 1.2,
        stagger: 0.3,
        ease: "power4.out"
    });

    // --- 4. Section Headers (Always Re-trigger) ---
    document.querySelectorAll('.text-center.mb-5, .col-md-8').forEach(header => {
        const titles = header.querySelectorAll('.section-title, .section-subtitle');
        if(titles.length > 0) {
            animateTextAlways(titles, header);
        }
    });

    // --- 5. Card Contents (Always Re-trigger) ---
    document.querySelectorAll('.swiper-slide, .feature-card, .occasion-card').forEach(card => {
        const texts = card.querySelectorAll('.card-title, .card-text, .occ-title, .feat-title, .feat-desc, .vendor-name, .vendor-desc');
        if(texts.length > 0) {
            animateTextAlways(texts, card);
        }
    });

    // --- 6. CTA Banner Text (Always Re-trigger) ---
    animateTextAlways(".cta-title, .cta-subtitle", ".vendor-cta-section");

    // --- 7. Footer Text (Always Re-trigger) ---
    document.querySelectorAll('footer .col-lg-4, footer .col-lg-2, footer .col-lg-3, .footer-bottom').forEach(col => {
        const fText = col.querySelectorAll('.footer-heading, .footer-tagline, .footer-links li, .copyright-text');
        if(fText.length > 0) {
            animateTextAlways(fText, col);
        }
    });

});
// Hamburger Menu

document.addEventListener("DOMContentLoaded", function() {
    // 1. Offcanvas instance selection
    const offcanvasEl = document.getElementById('eventixNav');
    
    if (offcanvasEl && typeof bootstrap !== 'undefined') {
        const bsOffcanvas = new bootstrap.Offcanvas(offcanvasEl);

        // 2. Sidebar close on link click (important for SPAs or anchor links)
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link:not(.dropdown-toggle)');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth < 992) {
                    bsOffcanvas.hide();
                }
            });
        });
    }

    // 3. Dropdown mobile fix (Prevents closing when clicking inside)
    const dropdownInsideOffcanvas = document.querySelectorAll('.offcanvas .dropdown-menu');
    dropdownInsideOffcanvas.forEach(menu => {
        menu.addEventListener('click', function (e) {
            e.stopPropagation();
        });
    });
});



// Reveal Text Area of Why Choose

document.addEventListener("DOMContentLoaded", function() {
    const cards = document.querySelectorAll('.feature-card');

    cards.forEach(card => {
        card.addEventListener('click', function() {
            // Pehle sab cards se active class hatao
            cards.forEach(c => c.classList.remove('active'));
            // Sirf click kiye huye card par active class lagao
            this.classList.add('active');
        });
    });

    // Swiper initialization logic same rahegi jo pichli thi
});