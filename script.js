const navbar      = document.getElementById('navbar');
const navLinks    = document.querySelectorAll('.nav-link');
const sections    = document.querySelectorAll('.section');
const progressBar = document.getElementById('progress-bar');
const hamburger   = document.getElementById('hamburger');
const navMenu     = document.getElementById('nav-links');

// Debounce function (performance optimization)
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// Main scroll handler
function onScroll() {
  const scrollY = window.scrollY;

  // Change navbar background on scroll
  if (scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active link highlighting
  let currentSection = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (scrollY >= sectionTop - 80) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });

  // Scroll progress bar
  const totalScrollable = document.body.scrollHeight - window.innerHeight;
  const progress = (scrollY / totalScrollable) * 100;
  progressBar.style.width = progress + '%';
}

window.addEventListener('scroll', debounce(onScroll, 10));
onScroll();

// Smooth scroll on link click
navLinks.forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId      = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      const offsetTop = targetSection.offsetTop - 64;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

// Hamburger toggle
hamburger.addEventListener('click', function () {
  navMenu.classList.toggle('open');
  hamburger.classList.toggle('open');
});

// Close menu on outside click
document.addEventListener('click', function (e) {
  if (!navbar.contains(e.target)) {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
  }
});