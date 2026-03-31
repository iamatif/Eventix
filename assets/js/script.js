// Change header background on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.eventix-header');
    if (window.scrollY > 50) {
        header.style.background = '#0a0a0a'; // Solid dark on scroll
        header.style.padding = '0.5rem 0';
    } else {
        header.style.background = 'rgba(0, 0, 0, 0.75)'; // Transparent back
        header.style.padding = '0.8rem 0';
    }
});

// Close mobile menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
const menuToggle = document.getElementById('eventixNav');
const bsCollapse = new bootstrap.Collapse(menuToggle, {toggle:false});

navLinks.forEach((l) => {
    l.addEventListener('click', () => { 
        if(window.innerWidth < 992) { bsCollapse.hide(); } 
    });
});