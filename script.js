// Elite Kicks interactive features

document.addEventListener("DOMContentLoaded", function () {
alert("JavaScript is connected!");
    // Feature 1: Welcome message
    const welcomeHeading = document.querySelector("header h1");

    if (welcomeHeading) {
        welcomeHeading.addEventListener("click", function () {
            alert("Welcome to Elite Kicks! Find your perfect pair today.");
        });
    }

    // Feature 2: Highlight navigation links
    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.forEach(function (item) {
                item.style.fontWeight = "normal";
            });

            link.style.fontWeight = "bold";
        });
    });

});
