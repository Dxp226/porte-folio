// ===========================
// PARTICLE CANVAS
// ===========================
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animationId;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticle() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    radius: Math.random() * 1.5 + 0.5,
    opacity: Math.random() * 0.5 + 0.1,
    color: Math.random() > 0.5 ? '#38bdf8' : '#0ea5e9',
  };
}

function initParticles(count = 80) {
  particles = Array.from({ length: count }, createParticle);
}

function drawParticle(p) {
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
  ctx.fillStyle = p.color;
  ctx.globalAlpha = p.opacity;
  ctx.fill();
}

function connectParticles() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.strokeStyle = '#38bdf8';
        ctx.globalAlpha = (1 - dist / 120) * 0.12;
        ctx.lineWidth = 0.8;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.globalAlpha = 1;
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;
    drawParticle(p);
  });
  connectParticles();
  animationId = requestAnimationFrame(animateParticles);
}

resizeCanvas();
initParticles();
animateParticles();
window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
});

// ===========================
// NAVBAR SCROLL BEHAVIOR
// ===========================
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNavLink();
});

function updateActiveNavLink() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// ===========================
// HAMBURGER MENU
// ===========================
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinksContainer.classList.toggle('open');
  hamburger.classList.toggle('open');
});

navLinksContainer.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinksContainer.classList.remove('open');
  });
});

// ===========================
// TYPED TEXT EFFECT
// ===========================
const typedEl = document.getElementById('typedText');
const phrases = [
  'Ingénieur Électrotechnicien',
  'Passionné d\'Automatique',
  'Expert en réseaux BT/HTA',
  'Futur acteur de la transition énergétique',
  'Leader & Entrepreneur',
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 60;

function typeEffect() {
  const currentPhrase = phrases[phraseIndex];
  if (isDeleting) {
    typedEl.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 30;
  } else {
    typedEl.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 65;
  }

  if (!isDeleting && charIndex === currentPhrase.length) {
    typingSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingSpeed = 400;
  }

  setTimeout(typeEffect, typingSpeed);
}

typeEffect();

// ===========================
// ANIMATED COUNTERS
// ===========================
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, 16);
}

const statNumbers = document.querySelectorAll('.stat-number');
let countersStarted = false;

function checkCounters() {
  if (!countersStarted) {
    const firstStat = statNumbers[0];
    if (firstStat) {
      const rect = firstStat.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        countersStarted = true;
        statNumbers.forEach(el => animateCounter(el));
      }
    }
  }
}

window.addEventListener('scroll', checkCounters);
checkCounters();

// ===========================
// SCROLL REVEAL ANIMATIONS
// ===========================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

function setupReveal() {
  const elements = document.querySelectorAll(`
    .about-text, .info-card, .tag,
    .skill-category-card, .soft-skill-item,
    .project-card, .timeline-item,
    .assoc-card, .contact-card, .availability-badge,
    .contact-form, .section-header
  `);
  elements.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 5) * 80}ms`;
    revealObserver.observe(el);
  });
}

setupReveal();

// ===========================
// SKILL BARS ANIMATION
// ===========================
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fills = entry.target.querySelectorAll('.skill-fill');
      fills.forEach(fill => {
        const width = fill.getAttribute('data-width');
        setTimeout(() => {
          fill.style.width = width + '%';
        }, 200);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-category-card').forEach(card => {
  skillObserver.observe(card);
});

// ===========================
// TIMELINE TABS
// ===========================
const tabs = document.querySelectorAll('.timeline-tab');
const tabContents = {
  experiences: document.getElementById('tab-content-experiences'),
  formation: document.getElementById('tab-content-formation'),
  associatif: document.getElementById('tab-content-associatif'),
};

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const targetTab = tab.getAttribute('data-tab');
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    Object.values(tabContents).forEach(c => c.classList.add('hidden'));
    tabContents[targetTab].classList.remove('hidden');

    // Re-trigger reveal for newly visible items
    tabContents[targetTab].querySelectorAll('.reveal').forEach(el => {
      el.classList.remove('visible');
      setTimeout(() => el.classList.add('visible'), 50);
    });
  });
});

// ===========================
// CONTACT FORM
// ===========================
function handleFormSubmit(event) {
  event.preventDefault();
  const btn = document.getElementById('submitBtn');
  const success = document.getElementById('formSuccess');

  btn.disabled = true;
  btn.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="spin">
      <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" stroke-dasharray="31" stroke-dashoffset="10"/>
    </svg>
    Envoi en cours...
  `;

  // Simulate sending (replace with actual email service)
  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = `
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline stroke="currentColor" stroke-width="2" points="22 4 12 14.01 9 11.01"/></svg>
      Message envoyé !
    `;
    success.classList.remove('hidden');
    event.target.reset();

    setTimeout(() => {
      btn.innerHTML = `
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><line stroke="currentColor" stroke-width="2" x1="22" y1="2" x2="11" y2="13"/><polygon stroke="currentColor" stroke-width="2" points="22 2 15 22 11 13 2 9 22 2"/></svg>
        Envoyer le message
      `;
      success.classList.add('hidden');
    }, 5000);
  }, 1500);
}

// Add spin animation for loader
const style = document.createElement('style');
style.textContent = `
  .spin {
    animation: spin 1s linear infinite;
  }
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);

// ===========================
// SMOOTH SCROLL FOR CTA
// ===========================
document.getElementById('scrollIndicator').addEventListener('click', () => {
  document.getElementById('apropos').scrollIntoView({ behavior: 'smooth' });
});

// ===========================
// MOUSE PARALLAX FOR HERO
// ===========================
const heroVisual = document.querySelector('.hero-visual');
document.addEventListener('mousemove', (e) => {
  if (!heroVisual) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  heroVisual.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
});

// ===========================
// PROFILE IMAGE FALLBACK
// ===========================
const profileImg = document.getElementById('profileImg');
if (profileImg) {
  profileImg.addEventListener('error', () => {
    profileImg.style.display = 'none';
    const fallback = document.createElement('div');
    fallback.style.cssText = `
      width: 100%; height: 100%;
      border-radius: 50%;
      background: linear-gradient(135deg, #f97316, #3b82f6);
      display: flex; align-items: center; justify-content: center;
      font-size: 4rem; font-weight: 900; color: white;
    `;
    fallback.textContent = 'SWD';
    profileImg.parentNode.insertBefore(fallback, profileImg.nextSibling);
  });
}

console.log('%c⚡ Portfolio de Sawadogo Wendyam Damien', 'color: #f97316; font-size: 18px; font-weight: bold;');
console.log('%cIngénieur Électricien | Automatique | Transition Énergétique', 'color: #94a3b8;');
