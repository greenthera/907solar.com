const header = document.querySelector('.site-header');
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelectorAll('.nav-links a');

if (toggle && header) {
  toggle.addEventListener('click', () => {
    header.classList.toggle('menu-open');
  });

  links.forEach((link) => {
    link.addEventListener('click', () => header.classList.remove('menu-open'));
  });
}

const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((item) => observer.observe(item));
