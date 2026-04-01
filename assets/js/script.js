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