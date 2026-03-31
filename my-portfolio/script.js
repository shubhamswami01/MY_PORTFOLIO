document.addEventListener("DOMContentLoaded", function() {
    
    // --- Typed.js Animation ---
    // Add your roles or titles here
    const typed = new Typed(".typed-text", {
        strings: ["Web Developer", "Quick Learner", "Problem Solver"],
        typeSpeed: 70,
        backSpeed: 50,
        loop: true,
        backDelay: 2000,
    });

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // --- Mobile Hamburger Menu ---
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    }));

    // --- Scroll-in Animation using Intersection Observer ---
    const sections = document.querySelectorAll(".scroll-section");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    sections.forEach(section => {
        observer.observe(section);
    });

});