// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Custom Smooth Scroll (Simulated)
// For a high-end feel, we ensure all reveals are elegant

// Initialization
window.addEventListener('load', () => {
    initAnimations();
});

function initAnimations() {
    // Hero Animations
    const tl = gsap.timeline();
    
    tl.from('.hero-tag', {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: 'power3.out'
    });

    tl.from('h1.reveal-text', {
        y: 60,
        opacity: 0,
        duration: 1.5,
        ease: 'expo.out'
    }, '-=0.5');

    tl.from('.hero-description', {
        opacity: 0,
        y: 30,
        duration: 1.2,
        ease: 'power3.out'
    }, '-=1');

    tl.from('.hero-cta', {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.8');

    tl.from('header', {
        y: -100,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out'
    }, '-=1.5');

    // Section Reveals
    const revealElements = document.querySelectorAll('.reveal-text');
    
    revealElements.forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            y: 40,
            opacity: 0,
            duration: 1.2,
            ease: 'power4.out'
        });
    });

    // Profile Image Reveal
    gsap.from('.profile-frame img', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 70%'
        },
        scale: 1.2,
        duration: 2,
        ease: 'power2.out'
    });

    // Gallery Items Reveal
    gsap.from('.artwork-item', {
        scrollTrigger: {
            trigger: '.artwork-grid',
            start: 'top 85%'
        },
        y: 60,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: 'expo.out'
    });
}

// Form Submission (Simulated)
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', e => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.textContent;
        
        btn.textContent = 'Sending signal...';
        btn.disabled = true;

        setTimeout(() => {
            btn.textContent = 'Inquiry Received';
            btn.style.backgroundColor = '#9d8665';
            contactForm.reset();
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
                btn.disabled = false;
            }, 3000);
        }, 1500);
    });
}
