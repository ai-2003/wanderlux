/* ============================================================
   WanderLux - shared JavaScript
   Handles the mobile menu, the rotating home page banner,
   the scroll reveal animation and the footer year.
   ============================================================ */

/* ---------- Mobile navigation menu ---------- */
var menuToggle = document.getElementById("menuToggle");
var navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        var isOpen = navLinks.classList.toggle("open");
        menuToggle.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    // Close the menu after a link is tapped on a phone
    var links = navLinks.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
        links[i].addEventListener("click", closeMenu);
    }

    // Escape key closes the menu and puts focus back on the button
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && navLinks.classList.contains("open")) {
            closeMenu();
            menuToggle.focus();
        }
    });
}

function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

/* ---------- Rotating destination banner (home page) ---------- */
var slides = document.querySelectorAll(".slide");
var dots = document.querySelectorAll(".slider-dots button");
var slideCaption = document.getElementById("slideCaption");

// Caption text that goes with each slide
var slideCaptions = [
    "Bali, Indonesia — from AUD $1,199",
    "Maldives — from AUD $2,499",
    "Paris, France — from AUD $1,899"
];

var currentSlide = 0;
var slideTimer;

function showSlide(index) {
    for (var i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
        if (dots[i]) {
            dots[i].classList.remove("active");
        }
    }

    slides[index].classList.add("active");
    if (dots[index]) {
        dots[index].classList.add("active");
    }
    if (slideCaption && slideCaptions[index]) {
        slideCaption.textContent = slideCaptions[index];
    }

    currentSlide = index;
}

function nextSlide() {
    var next = currentSlide + 1;
    if (next >= slides.length) {
        next = 0;
    }
    showSlide(next);
}

function startSlider() {
    slideTimer = setInterval(nextSlide, 5000);
}

if (slides.length > 1) {
    startSlider();

    // The small dots let the visitor jump straight to a slide
    for (var d = 0; d < dots.length; d++) {
        dots[d].addEventListener("click", function () {
            var index = Array.prototype.indexOf.call(dots, this);
            clearInterval(slideTimer);
            showSlide(index);
            startSlider();
        });
    }
}

/* ---------- Scroll reveal animation ---------- */
var revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(function (element) {
        observer.observe(element);
    });
} else {
    // Older browsers simply show everything
    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });
}

/* ---------- Current year in the footer ---------- */
var yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}
