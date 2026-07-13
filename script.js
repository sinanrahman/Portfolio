// ===========================
//  GSAP & SCROLL ANIMATIONS
// ===========================
gsap.registerPlugin(ScrollTrigger);

// ===========================
//  CUSTOM CURSOR
// ===========================
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  gsap.to(cursor, { x: mouseX, y: mouseY, duration: 0.08, ease: 'power2.out' });
});

(function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.transform = `translate(${followerX - 18}px, ${followerY - 18}px)`;
  requestAnimationFrame(animateFollower);
})();

// ===========================
//  HERO CANVAS PARTICLE BACKGROUND
// ===========================
const canvas = document.getElementById('heroCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let W, H;

function resizeCanvas() {
  W = canvas.width = canvas.offsetWidth;
  H = canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.size = Math.random() * 1.5 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.6 + 0.1;
    this.color = Math.random() > 0.5 ? '99,102,241' : '6,182,212';
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
    ctx.fill();
  }
}

// Create particles
for (let i = 0; i < 120; i++) particles.push(new Particle());

// Draw connecting lines
function drawLines() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(99,102,241,${0.06 * (1 - dist / 100)})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  drawLines();
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===========================
//  NAVBAR SCROLL BEHAVIOR
// ===========================
const navbar = document.getElementById('navbar');
ScrollTrigger.create({
  start: 'top -80',
  onUpdate: self => navbar.classList.toggle('scrolled', self.scroll() > 80)
});

// ===========================
//  HAMBURGER MENU
// ===========================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ===========================
//  HERO ENTRANCE ANIMATIONS
// ===========================
const heroTL = gsap.timeline({ paused: true, delay: 0.2 });

heroTL
  .from('#heroBadge', { y: 30, opacity: 0, duration: 0.6, ease: 'back.out(1.5)' })
  .from('.hero-name .line', {
    y: 80, opacity: 0, duration: 0.9, stagger: 0.15,
    ease: 'power4.out', skewY: 3
  }, '-=0.3')
  .from('#heroTitle', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
  .from('#heroTagline', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
  .from('#heroActions', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
  .from('#heroStats', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
  .from('#heroVisual', { x: 60, opacity: 0, duration: 0.9, ease: 'power3.out' }, '-=0.8')
  .from('.floating-badge', {
    scale: 0, opacity: 0, duration: 0.5, stagger: 0.15, ease: 'back.out(1.5)'
  }, '-=0.4')
  .from('.scroll-indicator', { opacity: 0, y: 10, duration: 0.6 }, '-=0.2');

// ===========================
//  COUNTER ANIMATION (hero stats)
// ===========================
function animateCounter(el, target) {
  let start = 0;
  const duration = 2000;
  const startTime = performance.now();
  function tick(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(start + (target - start) * ease);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

ScrollTrigger.create({
  trigger: '#heroStats',
  start: 'top 80%',
  once: true,
  onEnter: () => {
    document.querySelectorAll('.stat-number').forEach(el => {
      animateCounter(el, parseInt(el.dataset.target));
    });
  }
});

// ===========================
//  SECTION REVEAL ANIMATIONS
// ===========================
function revealOnScroll(selector, vars = {}) {
  gsap.from(selector, {
    scrollTrigger: {
      trigger: selector,
      start: 'top 85%',
      once: true,
    },
    y: 50, opacity: 0, duration: 0.8, ease: 'power3.out',
    ...vars
  });
}

// About section
gsap.from('.about-visual', {
  scrollTrigger: { trigger: '#about', start: 'top 80%', once: true },
  x: -60, opacity: 0, duration: 1, ease: 'power3.out'
});
gsap.from('.about-content', {
  scrollTrigger: { trigger: '#about', start: 'top 80%', once: true },
  x: 60, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.2
});
gsap.from('.contact-chip', {
  scrollTrigger: { trigger: '.about-contacts', start: 'top 90%', once: true },
  y: 15, stagger: 0.1, duration: 0.5, ease: 'back.out(1.5)'
});

// Skills
gsap.from('.skill-category', {
  scrollTrigger: { trigger: '.skills-grid', start: 'top 80%', once: true },
  y: 60, opacity: 0, stagger: 0.15, duration: 0.8, ease: 'power3.out'
});

// Skill bars – animate on enter
ScrollTrigger.create({
  trigger: '.skills-grid',
  start: 'top 75%',
  once: true,
  onEnter: () => {
    document.querySelectorAll('.bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.width + '%';
    });
  }
});

// Experience timeline
gsap.from('.timeline-item', {
  scrollTrigger: { trigger: '.timeline', start: 'top 80%', once: true },
  x: -50, opacity: 0, stagger: 0.25, duration: 0.9, ease: 'power3.out'
});

// Projects
gsap.from('.project-card', {
  scrollTrigger: { trigger: '.projects-grid', start: 'top 80%', once: true },
  y: 70, opacity: 0, stagger: 0.15, duration: 0.85, ease: 'power3.out'
});

// Certifications
gsap.from('.cert-card', {
  scrollTrigger: { trigger: '#certCard', start: 'top 85%', once: true },
  scale: 0.9, opacity: 0, duration: 0.9, ease: 'back.out(1.5)'
});

// Contact items
gsap.from('.contact-item', {
  scrollTrigger: { trigger: '.contact-grid', start: 'top 85%', once: true },
  x: -30, stagger: 0.1, duration: 0.6, ease: 'power3.out'
});
gsap.from('.contact-form', {
  scrollTrigger: { trigger: '.contact-grid', start: 'top 85%', once: true },
  x: 30, duration: 0.8, ease: 'power3.out', delay: 0.15
});

// ===========================
//  PARALLAX EFFECTS
// ===========================
// gsap.to('#heroCanvas', {
//   scrollTrigger: {
//     trigger: '.hero',
//     start: 'top top',
//     end: 'bottom top',
//     scrub: true
//   },
//   y: -100, ease: 'none'
// });

// ===========================
//  HOVER GLOW ON PROJECT CARDS
// ===========================
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const glow = card.querySelector('.project-card-glow');
    if (glow) {
      glow.style.left = `${x - 100}px`;
      glow.style.top = `${y - 100}px`;
    }
  });
});

// ===========================
//  FLOATING BADGE MOUSE PARALLAX
// ===========================
document.addEventListener('mousemove', e => {
  const xFactor = (e.clientX / window.innerWidth - 0.5) * 20;
  const yFactor = (e.clientY / window.innerHeight - 0.5) * 20;
  gsap.to('.fb-1', { x: xFactor * 0.8, y: yFactor * 0.8, duration: 1.2, ease: 'power2.out' });
  gsap.to('.fb-2', { x: xFactor * -0.6, y: yFactor * -0.6, duration: 1.4, ease: 'power2.out' });
  gsap.to('.fb-3', { x: xFactor * 0.5, y: yFactor * 0.5, duration: 1.6, ease: 'power2.out' });
});

// ===========================
//  ACTIVE NAV LINK ON SCROLL
// ===========================
const sections = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('.nav-link');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      allNavLinks.forEach(l => l.style.color = '');
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.style.color = '#6366f1';
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => observer.observe(s));

// ===========================
//  CONTACT FORM SUBMIT
// ===========================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<span>Sending…</span>';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = '<span>✓ Sent!</span>';
      gsap.fromTo(btn, { scale: 0.95 }, { scale: 1, duration: 0.4, ease: 'back.out(1.5)' });
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.disabled = false;
        contactForm.reset();
      }, 2500);
    }, 1200);
  });
}

// (TextPlugin removed – title text is rendered directly in HTML)

// ===========================
//  SECTION HEADER ANIMATIONS
// ===========================
gsap.utils.toArray('.section-header').forEach(header => {
  gsap.from(header.querySelectorAll('.section-tag, .section-title, .section-subtitle'), {
    scrollTrigger: { trigger: header, start: 'top 85%', once: true },
    y: 30, opacity: 0, stagger: 0.15, duration: 0.7, ease: 'power3.out'
  });
});

// ===========================
//  GSAP MAGNETIC BUTTONS
// ===========================
document.querySelectorAll('.btn-primary, .btn-secondary, .nav-cta').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.25;
    const dy = (e.clientY - cy) * 0.25;
    gsap.to(btn, { x: dx, y: dy, duration: 0.5, ease: 'power2.out' });
  });
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
  });
});

// ===========================
//  STAGGER SKILL PILLS
// ===========================
gsap.utils.toArray('.skill-pill').forEach((pill, i) => {
  ScrollTrigger.create({
    trigger: pill,
    start: 'top 92%',
    once: true,
    onEnter: () => {
      gsap.from(pill, {
        scale: 0, opacity: 0, duration: 0.4,
        ease: 'back.out(1.7)',
        delay: i * 0.03
      });
    }
  });
});

// ===========================
//  SOFT SKILLS STAGGER
// ===========================
gsap.from('.soft-skill-item', {
  scrollTrigger: { trigger: '#skillSoft', start: 'top 85%', once: true },
  x: -10, stagger: 0.08, duration: 0.45, ease: 'back.out(1.5)'
});

// ===========================
//  LOADING SCREEN
// ===========================
window.addEventListener('load', () => {
  const loaderText = document.querySelector('.loader-text');
  const loaderProgress = document.querySelector('.loader-progress');

  // Wait for initial fade-in animations (approx 0.8s in CSS) to complete start
  setTimeout(() => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 2) + 1; // Random increment for organic feel
      if (progress > 100) progress = 100;

      if (loaderText) loaderText.textContent = `${progress}%`;
      if (loaderProgress) loaderProgress.style.width = `${progress}%`;

      if (progress === 100) {
        clearInterval(interval);
        setTimeout(() => {
          document.body.classList.add('loaded');
          if (typeof heroTL !== 'undefined') {
            heroTL.restart();
          }
        }, 300); // Short pause at 100%
      }
    }, 20); // Fast updates
  }, 1000); // Start counter after base elements fade in
});

// ===========================
//  PROFILE IMAGE INTERACTION
// ===========================
const profileImage = document.getElementById('profileImage');
if (profileImage) {
  const overlay = profileImage.querySelector('.photo-overlay');
  profileImage.addEventListener('click', () => {
    profileImage.classList.add('revealed');
    // small scale animation on click
    gsap.fromTo(profileImage.querySelector('img'),
      { scale: 0.95 },
      { scale: 1, duration: 0.4, ease: "back.out(1.7)" }
    );
  });
}
