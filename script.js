
// Current Year in Footer
const footer = document.querySelector("footer p");

footer.textContent =
    `© ${new Date().getFullYear()} Indal Mahara. All Rights Reserved.`;

// Navbar Active Link
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// Welcome Message
console.log("Welcome to Indal Mahara's Portfolio!");
