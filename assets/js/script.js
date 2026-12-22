const acc = document.querySelectorAll(".p-accord_btn");

acc.forEach((item) => {

    const button = item.querySelector(".p-faq_btn");

    button.addEventListener("click", function() {

        const panel = item.nextElementSibling;
        const isExpanded = this.getAttribute("aria-expanded") === "true";

        this.classList.toggle("active", !isExpanded);
        this.setAttribute("aria-expanded", String(!isExpanded));
        panel.classList.toggle("is-open", !isExpanded);

    });

});


// hamburger menu
const menuCheckbox = document.getElementById("menuCheckbox");

document.querySelectorAll(".p-sp-nav_list a").forEach((link) => {
    link.addEventListener("click", () => {
        menuCheckbox.checked = false;
    });
});

// no scroll
const navLinks = document.querySelectorAll('.p-sp-nav_list a');

// 1. Lock or unlock scroll when the hamburger checkbox is toggled
menuCheckbox.addEventListener('change', () => {
  document.body.classList.toggle('u-no-scroll', menuCheckbox.checked);
});

// 2. Uncheck the box and unlock scroll when any menu link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    menuCheckbox.checked = false;
    document.body.classList.remove('u-no-scroll');
  });
});


// scroll to top
const topButton = document.getElementById("top--btn");
const footer = document.querySelector(".hokkaido-footer");

function updateTopButtonVisibility() {
    topButton.classList.toggle("is-visible", window.scrollY >= 100);

    const footerTop = footer.getBoundingClientRect().top;
    const bottomOffset = Math.max(60, window.innerHeight - footerTop + 60);
    topButton.style.bottom = `${bottomOffset}px`;
}

window.addEventListener("scroll", updateTopButtonVisibility, { passive: true });
window.addEventListener("resize", updateTopButtonVisibility);
updateTopButtonVisibility();

topButton.addEventListener("click", function (event) {
    event.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth"
    });
});

