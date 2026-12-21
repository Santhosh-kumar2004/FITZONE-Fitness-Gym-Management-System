
// FITZONE WEBSITE JAVASCRIPT

// 1. Automatically update footer year

document.getElementById("year").textContent =
    new Date().getFullYear();


// 2. Close mobile navbar after clicking a link

const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        if (navbarMenu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
        }
    });
});


// 3. Active navbar link while scrolling

window.addEventListener("scroll", () => {

    const sections = document.querySelectorAll("section[id]");
    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


// 4. Scroll reveal animation

const revealElements = document.querySelectorAll(
    ".section-title, .section-tag, .feature-card, .program-card, .trainer-card, .price-card, .about-banner, .experience-card, .cta-box"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// 5. Smooth scroll for internal links

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});

console.log("FITZONE website loaded successfully!");
