const menuToggle = document.querySelector('.menu-toggle');
const navigationLinks = document.querySelector('.navigation-links');

menuToggle?.addEventListener('click', () => {
    const isOpen = navigationLinks.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navigationLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        navigationLinks.classList.remove('is-open');
        menuToggle?.setAttribute('aria-expanded', 'false');
    });
});

const currentYear = document.querySelector('#current-year');
if (currentYear) currentYear.textContent = new Date().getFullYear();
