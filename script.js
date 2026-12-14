
// SELECT ELEMENTS

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const yearElement = document.getElementById("year");

// MOBILE MENU

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("active");

        const icon = menuToggle.querySelector("i");

        if (navMenu.classList.contains("active")) {
            icon.classList.replace("fa-bars", "fa-xmark");
            menuToggle.setAttribute("aria-label", "Tutup menu");
        } else {
            icon.classList.replace("fa-xmark", "fa-bars");
            menuToggle.setAttribute("aria-label", "Buka menu");
        }
    });

    // CLOSE MENU AFTER CLICKING A LINK

    const navLinks = document.querySelectorAll(".nav-menu a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("active");

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.replace("fa-xmark", "fa-bars");
            }

            menuToggle.setAttribute("aria-label", "Buka menu");
        });
    });

    // CLOSE MENU WHEN CLICKING OUTSIDE

    document.addEventListener("click", function (event) {
        if (
            !menuToggle.contains(event.target) &&
            !navMenu.contains(event.target)
        ) {
            navMenu.classList.remove("active");

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.replace("fa-xmark", "fa-bars");
            }

            menuToggle.setAttribute("aria-label", "Buka menu");
        }
    });
}

// AUTOMATIC FOOTER YEAR

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
