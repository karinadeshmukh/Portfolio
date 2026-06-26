// ==========================
// THEME TOGGLE
// ==========================
const themeToggle = document.getElementById("themeToggle");
const html = document.documentElement;
const themeIcon = themeToggle.querySelector("i");

themeToggle.addEventListener("click", () => {
    const theme = html.getAttribute("data-theme");

    if (theme === "dark") {
        html.setAttribute("data-theme", "light");
        themeIcon.className = "fa-solid fa-sun";
    } else {
        html.setAttribute("data-theme", "dark");
        themeIcon.className = "fa-solid fa-moon";
    }
});

// ==========================
// MOBILE MENU
// ==========================
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.className = "fa-solid fa-xmark";
    } else {
        icon.className = "fa-solid fa-bars";
    }
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.querySelector("i").className = "fa-solid fa-bars";
    });
});

// ==========================
// SCROLL REVEAL
// ==========================
const reveals = document.querySelectorAll(".reveal");

function reveal() {

    const trigger = window.innerHeight * 0.85;

    reveals.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if (top < trigger) {
            item.classList.add("active");
        }
    });

}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

// ==========================
// SMOOTH SCROLL
// ==========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});

// ==========================
// ACTIVE NAVBAR LINK
// ==========================
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.style.color = "";

        if (link.getAttribute("href") === "#" + current) {
            link.style.color = "var(--accent)";
        }

    });

});