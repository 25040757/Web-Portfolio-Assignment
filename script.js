// Select elements
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");
const backToTop = document.getElementById('back-to-top');

// Combined scroll listener
window.addEventListener("scroll", () => {
    let current = "";

    // Active nav link
    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });

    // Back to top button visibility
    if (window.scrollY > 400) {
        backToTop.style.display = 'block';
    } else {
        backToTop.style.display = 'none';
    }
});

// Typing animation
const text = "Hi, I'm Chrishelda Lesetja";
const typedText = document.getElementById("typed-text");
let index = 0;

function type() {
    if (index < text.length) {
        typedText.textContent += text.charAt(index);
        index++;
        setTimeout(type, 80);
    }
}

type();

// Scroll animations
const hiddenElements = document.querySelectorAll(
    '.hidden, .slide-left, .slide-right'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.15 });

hiddenElements.forEach((el) => observer.observe(el));

// Animate skill bars on scroll
const skillBars = document.querySelectorAll('.skill-bar-fill');

const barObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const fill = entry.target;
            const width = fill.getAttribute('data-width');
            fill.style.width = width + '%';
        }
    });
}, { threshold: 0.3 });

skillBars.forEach((bar) => barObserver.observe(bar));

// Back to top click
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
