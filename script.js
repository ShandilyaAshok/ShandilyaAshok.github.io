// Mobile Navigation Toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#primary-nav");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// Release Category Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const releaseCards = document.querySelectorAll("#releases-grid .media-card");

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const selected = btn.dataset.filter;

        filterButtons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");

        releaseCards.forEach((card) => {
            const match = selected === "all" || card.dataset.category === selected;
            card.classList.toggle("is-hidden", !match);
        });
    });
});

// Dynamic Copyright Year
const yearEl = document.querySelector("#year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
