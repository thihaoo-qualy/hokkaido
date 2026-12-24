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

// header section
const menuCheckbox = document.getElementById('menuCheckbox');
const menuLinks = document.querySelectorAll('.p-pc-nav a[href^="#"]');

menuCheckbox.addEventListener('change', function () {
    document.body.classList.toggle('u-no-scroll', this.checked);
});

menuLinks.forEach((link) => {
    link.addEventListener('click', () => {
        menuCheckbox.checked = false;
        document.body.classList.remove('u-no-scroll');
    });
});

