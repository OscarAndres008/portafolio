// Navbar scroll effect
const navbar = document.getElementById('navbar');

if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}


// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');

        const icon = menuToggle.querySelector('i');
        if (icon) {
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
}


// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});


// Smooth scroll for anchor links (excluyendo #blog)
document.querySelectorAll('a[href^="#"]:not([href="#blog"])').forEach(anchor => {
    anchor.addEventListener('click', function(event) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;

        const target = document.querySelector(href);
        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// Formulario de contacto
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        alert('¡Gracias por tu mensaje! Te contactaré pronto.');
    });
}


// Mensaje video aún no disponible
const btnDemoRpa = document.getElementById("btnDemoRpa");

if (btnDemoRpa) {
    btnDemoRpa.addEventListener("click", function () {
        alert("🎥 Video aún no disponible.");
    });
}


// Modal Blog en Mantenimiento
document.addEventListener("DOMContentLoaded", () => {
    const blogLink = document.getElementById("blogLink");
    const blogModal = document.getElementById("blogModal");
    const closeBlogModal = document.getElementById("closeBlogModal");

    if (!blogLink || !blogModal || !closeBlogModal) return;

    const openModal = (e) => {
        e.preventDefault();
        blogModal.classList.add("active");
        blogModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        if (navLinks) {
            navLinks.classList.remove("active");
        }
    };

    const closeModal = () => {
        blogModal.classList.remove("active");
        blogModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    };

    blogLink.addEventListener("click", openModal);
    closeBlogModal.addEventListener("click", closeModal);

    blogModal.addEventListener("click", (e) => {
        if (e.target === blogModal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && blogModal.classList.contains("active")) {
            closeModal();
        }
    });
});

const openToroModal =
    document.getElementById('openToroModal');

const toroModal =
    document.getElementById('toroModal');

const closeToroModal =
    document.getElementById('closeToroModal');

openToroModal.addEventListener('click', () => {
    toroModal.classList.add('active');
});

closeToroModal.addEventListener('click', () => {
    toroModal.classList.remove('active');
});

toroModal.addEventListener('click', (e) => {
    if (e.target === toroModal) {
        toroModal.classList.remove('active');
    }
});

const openGilMoraModal =
    document.getElementById("openGilMoraModal");

const gilMoraModal =
    document.getElementById("gilMoraModal");

const closeGilMoraModal =
    document.getElementById("closeGilMoraModal");

openGilMoraModal.addEventListener("click", () => {
    gilMoraModal.classList.add("active");
});

closeGilMoraModal.addEventListener("click", () => {
    gilMoraModal.classList.remove("active");
});

gilMoraModal.addEventListener("click", (e) => {
    if (e.target === gilMoraModal) {
        gilMoraModal.classList.remove("active");
    }
});