// Opening sequence: show the animated intro, then reveal the portfolio.
window.addEventListener("load", () => {
    const intro = document.querySelector(".intro-screen");
    window.setTimeout(() => {
        intro?.classList.add("hide");
        document.body.classList.remove("is-loading");
        window.setTimeout(() => intro?.remove(), 1000);
    }, 2400);
});

// Smooth in-page navigation.
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
        const selector = link.getAttribute("href");
        const target = selector && document.querySelector(selector);
        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });
});

// Reveal content panels as they enter the viewport.
const revealItems = document.querySelectorAll(
    ".section-heading, .about-mark, .about-copy, .skill-card, .project-card, .experience-card, .contact-section > p, .contact-btn, .resume-btn"
);
revealItems.forEach((item, index) => {
    item.classList.add("js-reveal");
    if (item.matches(".skill-card, .project-card, .contact-btn")) {
        item.style.transitionDelay = `${(index % 4) * 90}ms`;
    }
});

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.14 });
    revealItems.forEach(item => observer.observe(item));
} else {
    revealItems.forEach(item => item.classList.add("is-visible"));
}

// Lightweight animated particles: no external library required.
const canvas = document.getElementById("particle-canvas");
const ctx = canvas?.getContext("2d");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canvas && ctx && !reduceMotion) {
    let width = 0;
    let height = 0;
    let particles = [];
    const particleCount = Math.min(450, Math.floor(window.innerWidth / 3));

    function resizeCanvas() {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * ratio);
        canvas.height = Math.floor(height * ratio);
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        particles = Array.from({ length: particleCount }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 2.2 + 0.8,
            speedX: (Math.random() - 0.5) * 0.28,
            speedY: Math.random() * -0.42 - 0.08,
            alpha: Math.random() * 0.55 + 0.18,
            pulse: Math.random() * Math.PI * 2
        }));
    }

    function drawParticles() {
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
            p.x += p.speedX;
            p.y += p.speedY;
            p.pulse += 0.018;
            if (p.y < -8) { p.y = height + 8; p.x = Math.random() * width; }
            if (p.x < -8) p.x = width + 8;
            if (p.x > width + 8) p.x = -8;

            const glow = p.alpha * (0.65 + Math.sin(p.pulse) * 0.35);
            ctx.beginPath();
            ctx.fillStyle = `rgba(255, 100, 200, ${glow})`;
            ctx.shadowBlur = 22;
            ctx.shadowColor = "rgba(255, 0, 150, 1)";
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.shadowBlur = 0;
        requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    drawParticles();
    window.addEventListener("resize", resizeCanvas);
}

// Avoid leaving an intro overlay visible if a browser restores the page from cache.
window.addEventListener("pageshow", event => {
    if (event.persisted) {
        document.querySelector(".intro-screen")?.classList.add("hide");
        document.body.classList.remove("is-loading");
    }
});
