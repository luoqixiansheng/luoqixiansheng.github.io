/* ======================================================
   NAVIGATION: active link highlighting & mobile toggle
====================================================== */
const navbar    = document.getElementById('navbar');
const navLinks  = document.querySelector('.nav-links');
const navToggle = document.getElementById('navToggle');
const sections  = document.querySelectorAll('section[id]');
const allLinks  = document.querySelectorAll('.nav-links a');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
allLinks.forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Highlight active nav link based on scroll position
function updateActiveLink() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 90;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  allLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

/* ======================================================
   SCROLL ANIMATIONS (Intersection Observer)
====================================================== */
const animatedEls = document.querySelectorAll(
  '.section-title, .section-subtitle, .about-grid, ' +
  '.skills-card, .project-card, .resume-container, ' +
  '.contact-grid, .hero-content'
);

animatedEls.forEach(el => el.classList.add('fade-up'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children slightly
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

animatedEls.forEach(el => observer.observe(el));

// Stagger skill cards & project cards
document.querySelectorAll('.skills-card, .project-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.08}s`;
});

/* ======================================================
   SKILL BAR ANIMATION: trigger when Skills section visible
====================================================== */
const skillsSection = document.getElementById('skills');
const skillFills    = document.querySelectorAll('.skill-fill');
let barsAnimated    = false;

const barObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !barsAnimated) {
    barsAnimated = true;
    skillFills.forEach(fill => {
      const targetWidth = fill.style.width;
      fill.style.width = '0';
      requestAnimationFrame(() => {
        fill.style.transition = 'width 1s ease';
        fill.style.width = targetWidth;
      });
    });
  }
}, { threshold: 0.3 });

if (skillsSection) barObserver.observe(skillsSection);

/* ======================================================
   CONTACT FORM (static demo — no backend required)
====================================================== */
function handleFormSubmit(event) {
  event.preventDefault();
  const note = document.getElementById('formNote');
  note.textContent = '✓ Message received! (Demo mode — connect a form backend like Formspree to enable real email delivery.)';

  // Reset after 5 seconds
  setTimeout(() => {
    event.target.reset();
    note.textContent = '';
  }, 5000);
}

/* ======================================================
   SMOOTH TYPING EFFECT on hero headline (optional)
====================================================== */
(function typeEffect() {
  const roles = [
    'Data Scientist',
    'ML Engineer',
    'Analytics Consultant',
    'AI Researcher'
  ];
  const el = document.querySelector('.hero-name');
  if (!el) return;

  // Leave name static — only animate tag line if you want
})();
