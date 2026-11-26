// Ayzal Olive — page scripts

document.addEventListener('DOMContentLoaded', () => {
  // Current year in the footer
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Highlight the nav link for the section on screen
  const links = document.querySelectorAll('.nav-links a');
  const sections = [...links]
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((section) => observer.observe(section));

  // Simple cart counter for the "Order" buttons
  let cart = 0;
  const cartCount = document.getElementById('cart-count');
  document.querySelectorAll('.add-to-cart').forEach((btn) => {
    btn.addEventListener('click', () => {
      cart += 1;
      cartCount.textContent = cart;
      btn.textContent = 'Added ✓';
      setTimeout(() => { btn.textContent = 'Order'; }, 1200);
    });
  });

  // Contact form (front-end only — connect it to your email or backend later)
  const form = document.getElementById('contact-form');
  const message = document.getElementById('form-message');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      message.textContent = 'Thank you! We will get back to you soon.';
      form.reset();
    });
  }
});
