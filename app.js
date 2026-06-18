const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('[data-nav-links]');
const body = document.body;

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    body.classList.toggle('menu-open', isOpen);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      body.classList.remove('menu-open');
    });
  });
}

const heroImages = document.querySelectorAll('.hero__bg');
const heroButtons = document.querySelectorAll('.ribbon-card');
let heroIndex = 0;
let heroTimer;

function setHero(index) {
  heroIndex = index;
  heroImages.forEach((img, i) => img.classList.toggle('active', i === index));
  heroButtons.forEach((btn, i) => btn.classList.toggle('active', i === index));
}

function startHeroSlider() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    setHero((heroIndex + 1) % heroImages.length);
  }, 5200);
}

heroButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setHero(Number(button.dataset.hero));
    startHeroSlider();
  });
});

if (heroImages.length) startHeroSlider();

const filterButtons = document.querySelectorAll('.menu-filter button');
const dishes = document.querySelectorAll('.dish-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    dishes.forEach((dish) => {
      const categories = dish.dataset.category || '';
      dish.classList.toggle('hide', filter !== 'all' && !categories.includes(filter));
    });
  });
});

const reserveBtn = document.querySelector('#reserveBtn');
const guestName = document.querySelector('#guestName');
const guestCount = document.querySelector('#guestCount');

function updateReservationMessage() {
  if (!reserveBtn) return;
  const name = guestName?.value.trim() || 'Guest';
  const guests = guestCount?.value || '2 Guests';
  const text = `Hello Gabbar Dhaba, I want to book a table. Name: ${name}. Guests: ${guests}.`;
  reserveBtn.href = `https://wa.me/919628182818?text=${encodeURIComponent(text)}`;
}

[guestName, guestCount].forEach((field) => {
  if (field) field.addEventListener('input', updateReservationMessage);
});
updateReservationMessage();

const lightbox = document.querySelector('[data-lightbox-modal]');
const lightboxImage = lightbox?.querySelector('img');
const closeLightbox = lightbox?.querySelector('.lightbox__close');

function openLightbox(src) {
  if (!lightbox || !lightboxImage) return;
  lightboxImage.src = src;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  body.style.overflow = 'hidden';
}

function closeLightboxModal() {
  if (!lightbox || !lightboxImage) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  body.style.overflow = '';
}

document.querySelectorAll('[data-lightbox]').forEach((item) => {
  item.addEventListener('click', () => openLightbox(item.dataset.lightbox));
});

closeLightbox?.addEventListener('click', closeLightboxModal);
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightboxModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeLightboxModal();
});

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item) => revealObserver.observe(item));
