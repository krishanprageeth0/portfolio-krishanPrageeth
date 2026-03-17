var typed = new Typed(".text", {
    strings: ["Frontend Developer", "Graphic Designer", "Web Developer"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true

});

// Preloader Logic
window.addEventListener('load', () => {
    let preloader = document.querySelector('.preloader');

    // Optional delay to let the user see the animation (e.g., 1.5 seconds)
    setTimeout(() => {
        preloader.classList.add('fade-out');
    }, 1500);
});

let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });

    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

// Portfolio Filter
let filterItems = document.querySelectorAll('.portfolio-filters .filter-item');
let portfolioBoxes = document.querySelectorAll('.portfolio-container .portfolio-box');

filterItems.forEach(item => {
    item.addEventListener('click', () => {
        // Remove active class from all filter items
        filterItems.forEach(filter => filter.classList.remove('active'));
        // Add active class to clicked item
        item.classList.add('active');

        let filterValue = item.getAttribute('data-filter');

        portfolioBoxes.forEach(box => {
            if (filterValue === 'all' || box.getAttribute('data-category') === filterValue) {
                box.style.display = 'block';
            } else {
                box.style.display = 'none';
            }
        });
    });
});

// Portfolio Modal
let portfolioLinks = document.querySelectorAll('.portfolio-link');
let modal = document.getElementById('portfolioModal');
let modalImg = document.getElementById('modalImg');
let modalTitle = document.getElementById('modalTitle');
let modalDesc = document.getElementById('modalDesc');
let modalTools = document.getElementById('modalTools');
let closeModal = document.querySelector('.close-modal');

portfolioLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        let box = link.closest('.portfolio-box');
        let img = box.querySelector('img').src;
        let title = box.querySelector('h4').innerText;
        let desc = box.querySelector('p').innerText;
        let tools = link.getAttribute('data-tools');

        modalImg.src = img;
        modalTitle.innerText = title;
        modalDesc.innerText = desc;
        modalTools.innerText = tools;

        modal.classList.add('active');
    });
});

closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// Custom Cursor
let cursor = document.querySelector('.cursor');
let cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    // Normal cursor position
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

    // Follower cursor position with slight delay for smooth effect
    setTimeout(() => {
        cursorFollower.style.left = e.clientX + 'px';
        cursorFollower.style.top = e.clientY + 'px';
    }, 50);
});

// Hover effect for links and buttons
let hoverElements = document.querySelectorAll('a, button, .portfolio-box, .filter-item, .bx');

hoverElements.forEach(elem => {
    elem.addEventListener('mouseenter', () => {
        cursorFollower.classList.add('hovering');
        cursor.style.transform = 'translate(-50%, -50%) scale(0.5)';
    });

    elem.addEventListener('mouseleave', () => {
        cursorFollower.classList.remove('hovering');
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});

// --- GSAP ScrollTrigger Animations --- //
gsap.registerPlugin(ScrollTrigger);

// Home Section Intro
gsap.from(".home-content h3", {
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
});
gsap.from(".home-content h1", {
    x: -50,
    opacity: 0,
    duration: 1,
    delay: 0.3,
    ease: "power3.out"
});
gsap.from(".home-content p", {
    x: 50,
    opacity: 0,
    duration: 1,
    delay: 0.5,
    ease: "power3.out"
});
gsap.from(".Home-sci a", {
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    delay: 0.8,
    ease: "back.out(1.7)"
});

// Scroll Reveal for other sections
const scrollSections = [".about", ".timeline-section", "#Services", ".skills", ".portfolio-section", ".Contact"];

scrollSections.forEach(sec => {
    gsap.from(`${sec} .sub-title, ${sec} h2`, {
        scrollTrigger: {
            trigger: sec,
            start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });
});

// Parallax/Reveal for About Image
gsap.from(".about-img", {
    scrollTrigger: {
        trigger: ".about",
        start: "top 70%",
    },
    x: -50,
    opacity: 0,
    duration: 1
});

gsap.from(".about-text p", {
    scrollTrigger: {
        trigger: ".about",
        start: "top 70%",
    },
    x: 50,
    opacity: 0,
    duration: 1
});

// --- Barba.js Page Transitions --- //
function pageTransition() {
    let tl = gsap.timeline();
    tl.to(".transition-overlay", {
        duration: 0.5,
        scaleY: 1,
        transformOrigin: "bottom left",
        y: "0%",
        ease: "power4.inOut"
    });
    tl.to(".transition-overlay", {
        duration: 0.5,
        scaleY: 0,
        transformOrigin: "top left",
        y: "-100%",
        ease: "power4.inOut",
        delay: 0.1
    });
}

function delay(n) {
    n = n || 2000;
    return new Promise((done) => {
        setTimeout(() => {
            done();
        }, n);
    });
}

if (typeof barba !== 'undefined') {
    barba.init({
        sync: true,
        transitions: [{
            name: 'overlay-transition',
            async leave(data) {
                const done = this.async();
                pageTransition();
                await delay(500);
                done();
            },
            async enter(data) {
                // Re-initialize ScrollTrigger after page transition
                ScrollTrigger.refresh();
                window.scrollTo(0, 0);
            },
            async once(data) {
                // Initial load
            }
        }]
    });
}
