document.addEventListener("DOMContentLoaded", function() {
    
    // --- 1. PARTNER LOGO TICKER (Infinite Smooth Flow) ---
    const partnerSwiper = new Swiper('.partner-slider', {
        slidesPerView: 2,      
        spaceBetween: 30,
        loop: true,            
        speed: 4000, 
        allowTouchMove: false, 
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
        },
        breakpoints: {
            768: { slidesPerView: 3, spaceBetween: 40 },
            1024: { slidesPerView: 5, spaceBetween: 50 },
        }
    });

    // --- 2. FEATURED VENDORS SLIDER (Fixed Alignment) ---
    const vendorSwiper = new Swiper('.vendors-swiper', {
        slidesPerView: 1.2,
        spaceBetween: 20,
        loop: true,
        centeredSlides: true, 
        autoplay: { delay: 3000, disableOnInteraction: false },
        navigation: {
            nextEl: '.vendor-next',
            prevEl: '.vendor-prev',
        },
        breakpoints: {
            576: { slidesPerView: 1.5 },
            768: { slidesPerView: 2.2 },
            1024: {
                slidesPerView: 3,      
                spaceBetween: 30,
                centeredSlides: false, // Desktop par left-aligned
            }
        }
    });

    // --- 3. RESPONSIVE SLIDERS LOGIC (Service, Why Choose, Locations) ---
    let serviceSwiper, chooseSwiper, locationSwiper;

    function handleResponsiveSliders() {
        const width = window.innerWidth;

        // A. Service Slider (< 1024)
        if (width < 1024) {
            if (!serviceSwiper) {
                serviceSwiper = new Swiper('.service-swiper', {
                    slidesPerView: 1.5,
                    centeredSlides: true,
                    loop: true,
                    spaceBetween: 0,
                    pagination: { el: '.swiper-pagination', clickable: true },
                    breakpoints: {
                        576: { slidesPerView: 2.5 },
                        768: { slidesPerView: 3.5 }
                    }
                });
            }
        } else if (serviceSwiper) {
            serviceSwiper.destroy(true, true);
            serviceSwiper = null;
        }

        // B. Why Choose Slider (< 1024)
        if (width < 1024) {
            if (!chooseSwiper) {
                chooseSwiper = new Swiper('.choose-swiper', {
                    slidesPerView: 1.3,
                    centeredSlides: true,
                    spaceBetween: 20,
                    loop: true,
                    pagination: { el: '.swiper-pagination', clickable: true },
                    breakpoints: {
                        600: { slidesPerView: 2.2 },
                        768: { slidesPerView: 2.5 }
                    }
                });
            }
        } else if (chooseSwiper) {
            chooseSwiper.destroy(true, true);
            chooseSwiper = null;
        }

        // C. Locations Slider (< 992)
        if (width < 992) {
            if (!locationSwiper) {
                locationSwiper = new Swiper('.locations-swiper', {
                    slidesPerView: 1.2,
                    centeredSlides: true,
                    spaceBetween: 15,
                    loop: true,
                    pagination: { el: '.swiper-pagination', clickable: true },
                    breakpoints: {
                        600: { slidesPerView: 2.2 },
                        768: { slidesPerView: 2.5 }
                    }
                });
            }
        } else if (locationSwiper) {
            locationSwiper.destroy(true, true);
            locationSwiper = null;
        }
    }

    // --- 4. INITIALIZE & RESIZE EVENT ---
    handleResponsiveSliders();
    
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(handleResponsiveSliders, 250); // Performance optimization
    });

    // --- 5. INTERACTIVE CARD CLICKS ---
    document.querySelectorAll('.vendor-card, .feature-card').forEach(card => {
        card.addEventListener('click', function() {
            const container = this.closest('.swiper-wrapper') || this.parentElement;
            container.querySelectorAll('.active').forEach(activeCard => {
                if (activeCard !== this) activeCard.classList.remove('active');
            });
            this.classList.toggle('active');
        });
    });

});