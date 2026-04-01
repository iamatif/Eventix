// Hero Banner Partner Slider
document.addEventListener("DOMContentLoaded", function() {
    
    // Partner Logo Slider Initialization
    const partnerSwiper = new Swiper('.partner-slider', {
        slidesPerView: 2,      
        spaceBetween: 30,      // Gap
        loop: true,            
        speed: 4000,           
        autoplay: {
            delay: 0,          // 0 delay for continuous motion
            disableOnInteraction: false,
        },
        breakpoints: {
            
            768: {
                slidesPerView: 3,
                spaceBetween: 40,
            },
            
            1024: {
                slidesPerView: 5,
                spaceBetween: 50,
            },
        },
        
        allowTouchMove: false, 
    });
});


// Right Service Section

document.addEventListener("DOMContentLoaded", function() {
    let serviceSwiper;

    function initServiceSlider() {
        if (window.innerWidth < 1024) {
            // Mobile & Tab par Centered Slider
            if (!serviceSwiper) {
                serviceSwiper = new Swiper('.service-swiper', {
                    slidesPerView: 1.5,      // Side wali slides aadhi dikhengi
                    centeredSlides: true,    // Active slide center mein rahegi
                    loop: true,              // Infinite loop
                    spaceBetween: 0,
                    autoplay: {
                        delay: 3000,
                        disableOnInteraction: false,
                    },
                    pagination: {
                        el: '.swiper-pagination',
                        clickable: true,
                        dynamicBullets: false,
                    },
                    breakpoints: {
                        576: { slidesPerView: 2.5 }, // Tablets par thodi zyada slides
                        768: { slidesPerView: 3.5 }
                    }
                });
            }
        } else {
            // Desktop par Grid mode (Slider Destroy)
            if (serviceSwiper) {
                serviceSwiper.destroy(true, true);
                serviceSwiper = null;
            }
        }
    }

    initServiceSlider();
    window.addEventListener('resize', initServiceSlider);
});



// WHy Choose Area
document.addEventListener("DOMContentLoaded", function() {
    let chooseSwiper;

    function handleChooseLayout() {
        if (window.innerWidth < 1024) {
            if (!chooseSwiper) {
                chooseSwiper = new Swiper('.choose-swiper', {
                    slidesPerView: 1.3,
                    centeredSlides: true,
                    spaceBetween: 20,
                    loop: true,
                    autoplay: {
                        delay: 3000,
                        disableOnInteraction: false,
                    },
                    pagination: {
                        el: '.swiper-pagination',
                        clickable: true,
                    },
                    breakpoints: {
                        600: { slidesPerView: 2.2 },
                        768: { slidesPerView: 2.5 }
                    }
                });
            }
        } else {
            if (chooseSwiper) {
                chooseSwiper.destroy(true, true);
                chooseSwiper = undefined;
            }
        }
    }

    handleChooseLayout();
    window.addEventListener('resize', handleChooseLayout);
});


// Featured Vendor SLiders

document.addEventListener("DOMContentLoaded", function() {
    
    const vendorSwiper = new Swiper('.vendors-swiper', {
        slidesPerView: 1.2,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        centeredSlides: true,
        navigation: {
            nextEl: '.vendor-next',
            prevEl: '.vendor-prev',
        },
        breakpoints: {
            // Mobile (Large)
            576: {
                slidesPerView: 1.5,
            },
            // Tablet
            768: {
                slidesPerView: 2.2,
            },
            // Desktop
            1024: {
                slidesPerView: 3.2, /* 3 cards full, 4th partial */
                spaceBetween: 30,
            }
        }
    });

    // Mobile click fix for cards
    const vendorCards = document.querySelectorAll('.vendor-card');
    vendorCards.forEach(card => {
        card.addEventListener('click', () => {
            vendorCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
        });
    });
});


// Locations SLider

document.addEventListener("DOMContentLoaded", function() {
    let locationSwiper;

    function handleLocationLayout() {
        if (window.innerWidth < 992) {
            // Mobile/Tablet: Slider Initialize
            if (!locationSwiper) {
                locationSwiper = new Swiper('.locations-swiper', {
                    slidesPerView: 1.2,
                    centeredSlides: true,
                    spaceBetween: 15,
                    loop: true,
                    autoplay: {
                        delay: 3000,
                        disableOnInteraction: false,
                    },
                    pagination: {
                        el: '.swiper-pagination',
                        clickable: true,
                    },
                    breakpoints: {
                        600: { slidesPerView: 2.2 },
                        768: { slidesPerView: 2.5 }
                    }
                });
            }
        } else {
            // Desktop: Slider Destroy for Grid
            if (locationSwiper) {
                locationSwiper.destroy(true, true);
                locationSwiper = undefined;
            }
        }
    }

    handleLocationLayout();
    window.addEventListener('resize', handleLocationLayout);
});