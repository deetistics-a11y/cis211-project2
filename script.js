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
}
