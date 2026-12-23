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
    "huxx-1.png",
    "huxx-2.png",
    "huxx-3.png"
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
// HUXX HYBRID CURSOR WITH TRAIL
const cursorRing = document.querySelector(".huxx-cursor-ring");
const cursorDot = document.querySelector(".huxx-cursor-dot");

if (cursorRing && cursorDot) {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    window.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;

        mouseX = event.clientX;
        mouseY = event.clientY;

        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;

        const hovering = event.target.closest(
            "a, button, input, textarea, select"
        );

        cursorRing.classList.toggle(
            "is-hovering",
            Boolean(hovering)
        );
    });

    function animateCursor() {
        ringX += (mouseX - ringX) * 0.12;
        ringY += (mouseY - ringY) * 0.12;

        cursorRing.style.left = `${ringX}px`;
        cursorRing.style.top = `${ringY}px`;

        requestAnimationFrame(animateCursor);
    }

    animateCursor();
}
// HUXX FADING GLOW TRAIL
let lastTrailTime = 0;

window.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;

    const now = Date.now();

    if (now - lastTrailTime < 35) return;

    lastTrailTime = now;

    const trail = document.createElement("span");
    trail.className = "huxx-trail";

    trail.style.left = `${event.clientX}px`;
    trail.style.top = `${event.clientY}px`;

    document.body.appendChild(trail);

    setTimeout(() => {
        trail.remove();
    }, 650);
});
// HUXX MOBILE TOUCH RIPPLE
window.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch") return;

    const ripple = document.createElement("span");
    ripple.className = "huxx-touch-ripple";

    ripple.style.left = `${event.clientX}px`;
    ripple.style.top = `${event.clientY}px`;

    document.body.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
});