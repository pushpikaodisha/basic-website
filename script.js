// Theme persistence
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('basicWebsiteTheme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark-mode');
}

function syncThemeLabel() {
  if (!themeToggle) return;
  const isDark = document.body.classList.contains('dark-mode');
  themeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
}
syncThemeLabel();

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('basicWebsiteTheme', isDark ? 'dark' : 'light');
    syncThemeLabel();
  });
}

// Mobile menu drawer
const menuToggle = document.getElementById('menuToggle');
const primaryNav = document.getElementById('primaryNav');
if (menuToggle && primaryNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Hero CTA smooth scroll
const ctaButton = document.getElementById('ctaButton');
if (ctaButton) {
  ctaButton.addEventListener('click', () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  });
}

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    e.preventDefault();
    const target = document.getElementById(href.slice(1));
    target?.scrollIntoView({ behavior: 'smooth' });
    primaryNav?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// Scroll-to-Top Button
const scrollToTopButton = document.getElementById('scrollToTop');
if (scrollToTopButton) {
  window.addEventListener('scroll', () => {
    scrollToTopButton.style.display = window.scrollY > 300 ? 'grid' : 'none';
  });

  scrollToTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Interactive Showcase Carousel
const carousel = document.querySelector('.carousel');
const carouselInner = document.querySelector('.carousel-inner');
const carouselItems = document.querySelectorAll('.carousel-item');
const prevButton = document.querySelector('.carousel-control.prev');
const nextButton = document.querySelector('.carousel-control.next');
const dotsContainer = document.getElementById('carouselDots');
let currentIndex = 0;
let autoPlayTimer = null;

function renderDots() {
  if (!dotsContainer) return;
  dotsContainer.innerHTML = '';
  carouselItems.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot' + (idx === currentIndex ? ' active' : '');
    dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
    dot.addEventListener('click', () => goToSlide(idx));
    dotsContainer.appendChild(dot);
  });
}

function goToSlide(index) {
  if (!carouselInner || carouselItems.length === 0) return;
  currentIndex = (index + carouselItems.length) % carouselItems.length;
  carouselInner.style.transform = `translateX(-${currentIndex * 100}%)`;
  carouselItems.forEach((item, idx) => item.classList.toggle('active', idx === currentIndex));
  dotsContainer?.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
    dot.classList.toggle('active', idx === currentIndex);
  });
}

function startAutoPlay() {
  stopAutoPlay();
  autoPlayTimer = setInterval(() => goToSlide(currentIndex + 1), 5000);
}

function stopAutoPlay() {
  if (autoPlayTimer) {
    clearInterval(autoPlayTimer);
    autoPlayTimer = null;
  }
}

if (carouselInner && carouselItems.length > 0) {
  renderDots();
  prevButton?.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextButton?.addEventListener('click', () => goToSlide(currentIndex + 1));
  carousel?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goToSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') goToSlide(currentIndex + 1);
  });
  carousel?.addEventListener('mouseenter', stopAutoPlay);
  carousel?.addEventListener('mouseleave', startAutoPlay);
  startAutoPlay();
}

// Contact Form Validation
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
if (contactForm && formMessage) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !email || !message) {
      formMessage.textContent = 'Please fill out all fields before submitting.';
      formMessage.style.color = '#dc2626';
      return;
    }

    if (!emailValid) {
      formMessage.textContent = 'Please provide a valid email address.';
      formMessage.style.color = '#dc2626';
      return;
    }

    formMessage.textContent = 'Message validated and queued successfully.';
    formMessage.style.color = '#16a34a';
    contactForm.reset();
  });
}
