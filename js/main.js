/**
 * CyberSolutionsTZ — Main JavaScript
 * Three.js 3D Hero, Scroll Animations, Carousel, Form Validation
 * Production-ready | v2.0 FINAL
 */

'use strict';

/* ============================================
   1. LOADING SCREEN
   ============================================ */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('loaded');
  }, 1900);
});

/* ============================================
   2. THEME TOGGLE
   ============================================ */
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const stored = localStorage.getItem('cstz-theme') || 'dark';
html.setAttribute('data-theme', stored);

themeToggle?.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('cstz-theme', next);
});

/* ============================================
   3. CUSTOM CURSOR
   ============================================ */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

if (window.matchMedia('(hover: hover)').matches && cursor && follower) {
  let mx = 0, my = 0, fx = 0, fy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  const followCursor = () => {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(followCursor);
  };
  followCursor();

  document.querySelectorAll('a, button, [tabindex="0"]').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.classList.add('active'); follower.classList.add('active'); });
    el.addEventListener('mouseleave', () => { cursor.classList.remove('active'); follower.classList.remove('active'); });
  });
}

/* ============================================
   4. NAVIGATION — STICKY + MOBILE
   ============================================ */
const nav = document.getElementById('mainNav');
const burger = document.getElementById('navBurger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
  const sections = document.querySelectorAll('section[id]');
  let found = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) found = s.id;
  });
  document.querySelectorAll('.nav-link').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + found);
  });
}, { passive: true });

burger?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

navLinks?.querySelectorAll('.nav-link').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger?.classList.remove('open');
    burger?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

/* ============================================
   5. BACK TO TOP
   ============================================ */
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
  backTop?.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });
backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ============================================
   6. THREE.JS — INTERACTIVE 3D HERO
   ============================================ */
function initHero3D() {
  const container = document.getElementById('threejs-hero');
  if (!container || typeof THREE === 'undefined') return;

  const W = container.clientWidth;
  const H = container.clientHeight;
  const dpr = Math.min(window.devicePixelRatio, 2);
  const isMobile = window.innerWidth < 700;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100);
  camera.position.set(0, 0, 5);

  const renderer = new THREE.WebGLRenderer({ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' });
  renderer.setSize(W, H);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  container.appendChild(renderer.domElement);

  // Lights
  const ambientLight = new THREE.AmbientLight(0x1a2a5e, 0.8);
  scene.add(ambientLight);

  const pointLight1 = new THREE.PointLight(0x2563eb, 3, 20);
  pointLight1.position.set(4, 4, 4);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0x06b6d4, 2, 15);
  pointLight2.position.set(-4, -2, 2);
  scene.add(pointLight2);

  // Central torus knot
  const torusKnotGeo = new THREE.TorusKnotGeometry(1.2, 0.38, 128, 16, 2, 3);
  const torusKnotMat = new THREE.MeshPhongMaterial({
    color: 0x1e40af,
    emissive: 0x1e3a8a,
    emissiveIntensity: 0.3,
    shininess: 100,
    wireframe: false,
    transparent: true,
    opacity: 0.88,
  });
  const torusKnot = new THREE.Mesh(torusKnotGeo, torusKnotMat);
  scene.add(torusKnot);

  const torusKnotWire = new THREE.Mesh(
    torusKnotGeo,
    new THREE.MeshBasicMaterial({ color: 0x3b82f6, wireframe: true, transparent: true, opacity: 0.18 })
  );
  scene.add(torusKnotWire);

  // Floating particles
  const particleCount = isMobile ? 200 : 500;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 2.5 + Math.random() * 2.5;
    positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0x60a5fa,
    size: isMobile ? 0.04 : 0.03,
    transparent: true,
    opacity: 0.65,
    sizeAttenuation: true,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Orbiting rings
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(2.0, 0.015, 16, 120),
    new THREE.MeshBasicMaterial({ color: 0x2563eb, transparent: true, opacity: 0.5 })
  );
  ring1.rotation.x = Math.PI / 4;
  scene.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.4, 0.01, 16, 120),
    new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.35 })
  );
  ring2.rotation.x = -Math.PI / 3;
  ring2.rotation.z = Math.PI / 5;
  scene.add(ring2);

  // Mouse / touch interaction
  let targetX = 0, targetY = 0, currentX = 0, currentY = 0;
  container.addEventListener('mousemove', e => {
    const rect = container.getBoundingClientRect();
    targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.8;
    targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.6;
  });
  container.addEventListener('mouseleave', () => { targetX = 0; targetY = 0; });
  container.addEventListener('touchmove', e => {
    const rect = container.getBoundingClientRect();
    const t = e.touches[0];
    targetX = ((t.clientX - rect.left) / rect.width - 0.5) * 0.4;
    targetY = ((t.clientY - rect.top) / rect.height - 0.5) * 0.3;
  }, { passive: true });

  // Animation loop
  let clock = 0;
  const animate = () => {
    requestAnimationFrame(animate);
    clock += 0.01;
    currentX += (targetX - currentX) * 0.05;
    currentY += (targetY - currentY) * 0.05;
    torusKnot.rotation.x = clock * 0.25 + currentY;
    torusKnot.rotation.y = clock * 0.35 + currentX;
    torusKnotWire.rotation.x = torusKnot.rotation.x;
    torusKnotWire.rotation.y = torusKnot.rotation.y;
    particles.rotation.y = clock * 0.06;
    particles.rotation.x = clock * 0.03;
    ring1.rotation.z = clock * 0.4;
    ring2.rotation.z = -clock * 0.3;
    ring2.rotation.y = clock * 0.15;
    pointLight1.intensity = 2.5 + Math.sin(clock * 1.5) * 0.7;
    renderer.render(scene, camera);
  };
  animate();

  // Resize observer
  const ro = new ResizeObserver(entries => {
    for (const entry of entries) {
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
  });
  ro.observe(container);
}

initHero3D();

/* ============================================
   7. HERO CANVAS — PARTICLE BACKGROUND
   ============================================ */
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles;

  const resize = () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    initParticles();
  };

  const initParticles = () => {
    const count = Math.min(Math.floor(W * H / 12000), 80);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.2 + 0.3,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      o: Math.random() * 0.4 + 0.1,
    }));
  };

  const drawLine = (a, b) => {
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d > 130) return;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.strokeStyle = `rgba(37,99,235,${0.12 * (1 - d / 130)})`;
    ctx.lineWidth = 0.5;
    ctx.stroke();
  };

  const isDark = () => document.documentElement.getAttribute('data-theme') !== 'light';

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    const color = isDark() ? '100,160,255' : '37,99,235';
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color},${p.o})`;
      ctx.fill();
    });
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        drawLine(particles[i], particles[j]);
      }
    }
    requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });
  draw();
}

initHeroCanvas();

/* ============================================
   8. SCROLL REVEAL
   ============================================ */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-reveal]').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  revealObserver.observe(el);
});

/* ============================================
   9. ANIMATED COUNTERS
   ============================================ */
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.count);
    const duration = 1800;
    const start = performance.now();
    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    };
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

/* ============================================
   10. MAGNETIC BUTTONS
   ============================================ */
if (window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0,0)';
    });
  });
}

/* ============================================
   11. TESTIMONIALS CAROUSEL
   ============================================ */
const track = document.getElementById('testimonialsTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('carouselDots');

if (track) {
  const cards = track.querySelectorAll('.testimonial-card');
  let current = 0;
  let autoTimer;

  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('carousel-dot');
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Testimonial ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer?.appendChild(dot);
  });

  const dots = dotsContainer?.querySelectorAll('.carousel-dot') || [];

  const goTo = (index) => {
    current = (index + cards.length) % cards.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === current);
      d.setAttribute('aria-selected', i === current);
    });
    resetAuto();
  };

  const resetAuto = () => {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 5500);
  };

  prevBtn?.addEventListener('click', () => goTo(current - 1));
  nextBtn?.addEventListener('click', () => goTo(current + 1));

  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) goTo(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  track.addEventListener('mouseenter', () => clearInterval(autoTimer));
  track.addEventListener('mouseleave', resetAuto);

  goTo(0);
}

/* ============================================
   12. PORTFOLIO FILTER
   ============================================ */
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    const filter = btn.dataset.filter;
    portfolioCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.display = match ? '' : 'none';
      if (match) {
        card.style.animation = 'none';
        requestAnimationFrame(() => { card.style.animation = ''; });
      }
    });
  });
});

/* ============================================
   13. CONTACT FORM VALIDATION
   ============================================ */
const contactForm = document.getElementById('contactForm');

const validate = (field) => {
  const val = field.value.trim();
  const group = field.closest('.form-group');
  const errEl = group?.querySelector('.form-error');
  let msg = '';
  if (field.required && !val) {
    msg = 'This field is required.';
  } else if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    msg = 'Please enter a valid email address.';
  }
  if (errEl) errEl.textContent = msg;
  field.classList.toggle('error', !!msg);
  return !msg;
};

contactForm?.querySelectorAll('input, select, textarea').forEach(field => {
  field.addEventListener('blur', () => validate(field));
  field.addEventListener('input', () => { if (field.classList.contains('error')) validate(field); });
});

contactForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fields = contactForm.querySelectorAll('input[required], select[required], textarea[required]');
  let valid = true;
  fields.forEach(f => { if (!validate(f)) valid = false; });
  if (!valid) return;

  const submitBtn = document.getElementById('submitBtn');
  const btnText = submitBtn.querySelector('.btn-text');
  const btnLoading = submitBtn.querySelector('.btn-loading');
  const formSuccess = document.getElementById('formSuccess');

  submitBtn.disabled = true;
  btnText.hidden = true;
  btnLoading.style.display = 'flex';

  // Simulate submission — replace with fetch() to your backend or Formspree
  await new Promise(r => setTimeout(r, 1800));

  btnLoading.style.display = 'none';
  formSuccess.hidden = false;
  contactForm.reset();

  setTimeout(() => {
    submitBtn.disabled = false;
    btnText.hidden = false;
    formSuccess.hidden = true;
  }, 5000);
});

/* ============================================
   14. NEWSLETTER FORM
   ============================================ */
const newsletterForm = document.getElementById('newsletterForm');
newsletterForm?.addEventListener('submit', async e => {
  e.preventDefault();
  const input = newsletterForm.querySelector('input[type="email"]');
  const btn = newsletterForm.querySelector('button');
  if (!input.value) return;
  btn.textContent = 'Subscribing...';
  btn.disabled = true;
  await new Promise(r => setTimeout(r, 1200));
  btn.textContent = 'Subscribed!';
  input.value = '';
  setTimeout(() => { btn.textContent = 'Subscribe'; btn.disabled = false; }, 3000);
});

/* ============================================
   15. FAQ ACCORDION
   ============================================ */
document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      document.querySelectorAll('.faq-item[open]').forEach(other => {
        if (other !== item) other.open = false;
      });
    }
  });
});

/* ============================================
   16. FOOTER YEAR
   ============================================ */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ============================================
   17. SCROLL PARALLAX (subtle)
   ============================================ */
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      const heroHeading = document.querySelector('.hero-copy');
      if (heroHeading) {
        heroHeading.style.transform = `translateY(${scrollY * 0.08}px)`;
      }
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

/* ============================================
   18. SMOOTH ANCHOR NAVIGATION
   ============================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.pushState(null, '', href);
  });
});

/* ============================================
   19. SERVICE CARDS TILT EFFECT
   ============================================ */
if (window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-6px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* ============================================
   20. PORTFOLIO CARD HOVER GLOW
   ============================================ */
document.querySelectorAll('.portfolio-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', x + '%');
    card.style.setProperty('--mouse-y', y + '%');
  });
});

/* ============================================
   21. WHATSAPP FLOATING BUTTON PULSE
   ============================================ */
// Adds a subtle pulse to WhatsApp quick-action after 5s
setTimeout(() => {
  const waBtn = document.querySelector('.whatsapp-action');
  if (waBtn) {
    waBtn.style.animation = 'waPulse 2.5s ease-in-out 3';
  }
}, 5000);

/* ============================================
   22. ACTIVE NAV ON LOAD
   ============================================ */
window.dispatchEvent(new Event('scroll'));

/* ============================================
   DEV — CONSOLE SIGNATURE
   ============================================ */
console.log('%c CyberSolutionsTZ ', 'background:#2563eb;color:#fff;padding:4px 12px;border-radius:4px;font-weight:bold;font-size:14px;');
console.log('%c Built in Arusha, Tanzania — v2.0 FINAL ', 'color:#06b6d4;font-style:italic;');
