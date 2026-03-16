// Particles Configuration
particlesJS('particles-js', {
    particles: {
        number: { value: 30 },
        color: { value: "#b45f4b" },
        shape: { type: "circle" },
        opacity: { value: 0.2, random: true },
        size: { value: 2, random: true },
        line_linked: { enable: false },
        move: { enable: true, speed: 1, random: true }
    }
});

// Main functionality
(function() {
    // typing effect for hero roles
    const roles = [
        "Award-Winning Journalist",
        "Corporate MC & Host",
        "Founder – Inspire My Sister",
        "Co-Founder – Oxygen HD South Sudan"
    ];
    let index = 0, charIndex = 0;
    const typingElement = document.getElementById('typing-text');
    
    function type() {
        if (charIndex < roles[index].length) {
            typingElement.textContent += roles[index].charAt(charIndex);
            charIndex++;
            setTimeout(type, 80);
        } else {
            setTimeout(erase, 2000);
        }
    }
    
    function erase() {
        if (charIndex > 0) {
            typingElement.textContent = roles[index].substring(0, charIndex-1);
            charIndex--;
            setTimeout(erase, 40);
        } else {
            index = (index + 1) % roles.length;
            setTimeout(type, 200);
        }
    }
    setTimeout(type, 500);

    // sticky nav
    window.addEventListener('scroll', function() {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    });

    // scroll reveal
    const reveals = document.querySelectorAll('.reveal');
    function checkReveal() {
        for (let el of reveals) {
            const winTop = window.scrollY + window.innerHeight - 100;
            const elTop = el.offsetTop;
            if (winTop > elTop) el.classList.add('active');
        }
    }
    window.addEventListener('scroll', checkReveal);
    window.addEventListener('load', checkReveal);

    // counters
    const counters = document.querySelectorAll('.counter-item');
    function animateCounters() {
        counters.forEach(c => {
            const target = +c.getAttribute('data-target');
            let current = +c.innerText;
            if (current < target) {
                let inc = Math.ceil(target/50);
                current = Math.min(current+inc, target);
                c.innerText = current;
                setTimeout(animateCounters, 30);
            }
        });
    }
    
    window.addEventListener('scroll', function once() {
        if (document.getElementById('about').getBoundingClientRect().top < window.innerHeight) {
            animateCounters();
            window.removeEventListener('scroll', once);
        }
    });

    // gallery filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const filter = this.dataset.filter;
            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // lightbox
    const lightbox = document.getElementById('lightbox');
    const galleryImgs = document.querySelectorAll('.gallery-item img');
    galleryImgs.forEach(img => {
        img.addEventListener('click', function(e) {
            lightbox.querySelector('img').src = this.src;
            lightbox.classList.add('active');
        });
    });
    lightbox.addEventListener('click', function() {
        this.classList.remove('active');
    });
})();

// Hamburger Menu - FIXED and FULLY FUNCTIONING
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    window.addEventListener('scroll', () => {
        if (navLinks.classList.contains('active')) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}