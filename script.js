
// MOBILE NAVIGATION MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.textContent = isOpen ? "✕" : "☰";
});

// CLOSE MENU AFTER CLICKING A LINK

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.textContent = "☰";

    });

});

// DARK AND LIGHT MODE

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const darkMode = document.body.classList.contains("dark-mode");

    themeBtn.textContent = darkMode ? "☀️" : "🌙";

    themeBtn.setAttribute(
        "aria-label",
        darkMode ? "Switch to light mode" : "Switch to dark mode"
    );

});

// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (event) {

    // Prevent automatic form submission
    event.preventDefault();

    // Get values entered by the user
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    // Check whether all fields are filled
    if (name === "" || email === "" || message === "") {

        formStatus.textContent = "Please fill in all fields.";

        formStatus.style.color = "red";

        return;
    }

    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formStatus.textContent = "Please enter a valid email address.";

        formStatus.style.color = "red";

        return;
    }

    // Prepare the email
    const subject = encodeURIComponent("Portfolio Contact Message");

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    // Replace with your real email address
    const recipient = "YOUR-EMAIL@example.com";

    // Open the user's email application
    window.location.href =
        "mailto:" + recipient +
        "?subject=" + subject +
        "&body=" + body;

    formStatus.textContent =
        "Your email application should open with your message. Send it there to complete delivery.";

    formStatus.style.color = "green";

    // Clear the form
    contactForm.reset();

});
