// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = followerX + 'px';
  follower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, [role="button"], .nav__menu').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('is-hovering');
    follower.classList.add('is-hovering');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-hovering');
    follower.classList.remove('is-hovering');
  });
});

// ===== MOBILE MENU =====
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

function toggleMenu() {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  const spans = menuToggle.querySelectorAll('span');
  if (menuOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(4px, 4px)';
    spans[1].style.transform = 'rotate(-45deg) translate(4px, -4px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.transform = '';
  }
}

menuToggle.addEventListener('click', toggleMenu);
menuToggle.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') toggleMenu(); });

mobileMenu.querySelectorAll('.mobile-menu__link').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = true;
    toggleMenu();
  });
});

// ===== NAV SCROLL EFFECT =====
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.mixBlendMode = window.scrollY > 80 ? 'normal' : 'difference';
  nav.style.background = window.scrollY > 80 ? 'rgba(10,10,10,0.9)' : 'transparent';
  nav.style.backdropFilter = window.scrollY > 80 ? 'blur(20px)' : 'none';
  nav.style.borderBottom = window.scrollY > 80 ? '1px solid rgba(255,255,255,0.06)' : 'none';
  nav.style.transition = 'background 0.4s, backdrop-filter 0.4s';
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll(
  '.project, .about__grid, .contact__content, .section-header'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => observer.observe(el));

// ===== HERO TITLE ANIMATION =====
window.addEventListener('load', () => {
  document.querySelectorAll('.hero__line').forEach((line, i) => {
    line.style.opacity = '0';
    line.style.transform = 'translateY(60px)';
    line.style.transition = `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 0.15}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 0.15}s`;
    setTimeout(() => {
      line.style.opacity = '1';
      line.style.transform = 'translateY(0)';
    }, 100);
  });

  const tag = document.querySelector('.hero__tag');
  if (tag) {
    tag.style.opacity = '0';
    tag.style.transition = 'opacity 0.6s ease 0.4s';
    setTimeout(() => { tag.style.opacity = '1'; }, 100);
  }

  const sub = document.querySelector('.hero__sub');
  if (sub) {
    sub.style.opacity = '0';
    sub.style.transition = 'opacity 0.6s ease 0.6s';
    setTimeout(() => { sub.style.opacity = '1'; }, 100);
  }
});

// ===== PROJECT FILTER =====
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    const items = document.querySelectorAll('.pg-item');

    items.forEach((item, i) => {
      const match = filter === 'all' || item.dataset.cat === filter;
      if (match) {
        item.classList.remove('hidden');
        item.style.animationDelay = (i * 0.03) + 's';
        item.classList.remove('mosaic-in');
        void item.offsetWidth; // reflow
        item.classList.add('mosaic-in');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// Initial entrance animation
window.addEventListener('load', () => {
  document.querySelectorAll('.pg-item').forEach((item, i) => {
    item.style.opacity = '0';
    item.style.transform = 'scale(0.96)';
    item.style.transition = `opacity 0.5s ease ${i * 0.025}s, transform 0.5s ease ${i * 0.025}s`;
    setTimeout(() => {
      item.style.opacity = '1';
      item.style.transform = 'scale(1)';
    }, 100);
  });
});
