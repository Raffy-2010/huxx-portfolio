// MOBILE NAVIGATION
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    ".section-heading, .about-layout, .service-card, .why-card, .contact-content"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});

// HUXX IMAGE SHUFFLE
const huxxImage = document.querySelector("#huxx-image");

const huxxImages = [
    "huxx-1.webp",
    "huxx-2.webp",
    "huxx-3.webp"
];

let currentImage = 0;

if (huxxImage) {
    setInterval(() => {
        currentImage = (currentImage + 1) % huxxImages.length;

        huxxImage.style.opacity = "0";

        setTimeout(() => {
            huxxImage.src = huxxImages[currentImage];
            huxxImage.style.opacity = "1";
        }, 700);

    }, 5000);
}