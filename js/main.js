document.addEventListener("DOMContentLoaded", function () {

    // =============================
    // 1. MOBILE NAVIGATION TOGGLE
    // =============================
    const navToggle = document.querySelector(".nav__toggle");
    const navMenu = document.querySelector(".nav__menu");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", function () {
            navMenu.classList.toggle("nav__menu--open");

            // change icon
            navToggle.textContent =
                navMenu.classList.contains("nav__menu--open") ? "✕" : "☰";
        });

        // close menu on link click
        document.querySelectorAll(".nav__link").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("nav__menu--open");
                navToggle.textContent = "☰";
            });
        });
    }


    // =============================
    // 2. SMOOTH SCROLL (ONE PAGE NAV)
    // =============================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    // =============================
    // 3. ACTIVE NAV LINK ON SCROLL
    // =============================
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav__link");

    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 100) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("nav__link--active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("nav__link--active");
            }
        });
    });


    // =============================
    // 4. CONTACT FORM VALIDATION
    // =============================
    const form = document.getElementById("contact-form");
    const messageBox = document.getElementById("form-message");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const inputs = form.querySelectorAll("input, textarea");
            let valid = true;

            inputs.forEach(input => {
                if (input.value.trim() === "") {
                    valid = false;
                }
            });

            if (!valid) {
                messageBox.style.display = "block";
                messageBox.style.background = "#f87171";
                messageBox.style.color = "white";
                messageBox.textContent = "Please fill all fields!";
                return;
            }

            messageBox.style.display = "block";
            messageBox.style.background = "#22c55e";
            messageBox.style.color = "white";
            messageBox.textContent = "Message sent successfully!";

            form.reset();

            setTimeout(() => {
                messageBox.style.display = "none";
            }, 3000);
        });
    }


    // =============================
    // 5. FADE IN ANIMATION ON SCROLL
    // =============================
    const elements = document.querySelectorAll(".card, .feature, h2, .hero__content");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("fade-in--visible");
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(el => {
        el.classList.add("fade-in");
        observer.observe(el);
    });

});