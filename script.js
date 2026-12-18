// Elite Kicks interactive features

document.addEventListener("DOMContentLoaded", function () {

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
// Feature 3: Search sneakers
const searchInput = document.getElementById("sneakerSearch");
const searchMessage = document.getElementById("searchMessage");
const products = document.querySelectorAll("article");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const searchText = searchInput.value.toLowerCase();

        products.forEach(function (product) {
            const sneakerName = product.querySelector("h3").textContent.toLowerCase();

            product.style.display = sneakerName.includes(searchText) ? "" : "none";
        });
    });

    // Feature 4: Back to Top button
    const backToTopButton = document.createElement("button");

    backToTopButton.textContent = "Back to Top";
    backToTopButton.type = "button";
    backToTopButton.style.position = "fixed";
    backToTopButton.style.bottom = "20px";
    backToTopButton.style.right = "20px";
    backToTopButton.style.padding = "10px 15px";
    backToTopButton.style.backgroundColor = "#b84a4a";
    backToTopButton.style.color = "white";
    backToTopButton.style.border = "none";
    backToTopButton.style.borderRadius = "5px";
    backToTopButton.style.cursor = "pointer";
    backToTopButton.style.display = "none";

    document.body.appendChild(backToTopButton);

    window.addEventListener("scroll", function () {
        backToTopButton.style.display =
            window.scrollY > 300 ? "block" : "none";
    });

    backToTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});
