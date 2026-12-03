// 1. Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
    });
  });
}

// 2. Hero Tech Grid & Ambient Floating Orbs
const heroSection = document.querySelector('.hero');
if (heroSection) {
  const techGrid = document.createElement('div');
  techGrid.className = 'hero-tech-grid';

  const orb1 = document.createElement('div');
  orb1.className = 'hero-orb hero-orb-1';

  const orb2 = document.createElement('div');
  orb2.className = 'hero-orb hero-orb-2';

  heroSection.prepend(orb2);
  heroSection.prepend(orb1);
  heroSection.prepend(techGrid);
}

// 3. Scroll Progress Bar & Dynamic Navbar Shadow
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.prepend(progressBar);

const navbarWrap = document.querySelector('.navbar-wrap');

window.addEventListener(
  'scroll',
  () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;

    if (navbarWrap) {
      navbarWrap.classList.toggle('scrolled', scrollTop > 30);
    }
  },
  { passive: true }
);

// 4. Silky Staggered Scroll Reveal (1.1s + Auto-Cleanup untuk Hover Responsif)
const revealSelectors = [
  '.section-head',
  '.bento-card',
  '.pillar-item',
  '.why-card',
  '.flip-card',
  '.framework-box',
  '.step-node',
  '.recognition-panel',
  '.partner-card',
  '.sector-card',
  '.wa-cta-banner',
  '.faq-item'
];

const revealElements = document.querySelectorAll(revealSelectors.join(', '));

revealElements.forEach((el) => {
  el.classList.add('reveal-item');
  const parent = el.parentElement;
  if (parent) {
    const siblings = Array.from(parent.children).filter((child) =>
      child.matches(revealSelectors.join(', '))
    );
    const index = siblings.indexOf(el);
    if (index > 0) {
      el.style.setProperty('--reveal-delay', `${Math.min(index * 160, 800)}ms`);
    }
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = entry.target;
        target.classList.add('is-visible');
        revealObserver.unobserve(target);

        const delayMs = parseInt(
          target.style.getPropertyValue('--reveal-delay') || '0',
          10
        );
        setTimeout(() => {
          target.classList.remove('reveal-item', 'is-visible');
          target.style.removeProperty('--reveal-delay');
        }, 1200 + delayMs);
      }
    });
  },
  { threshold: 0.14, rootMargin: '0px 0px -50px 0px' }
);

revealElements.forEach((el) => revealObserver.observe(el));

// 5. Cursor Spotlight Glow on Cards
const spotlightSelectors = [
  '.bento-card',
  '.why-card',
  '.partner-card',
  '.sector-card',
  '.flip-front'
];

document.querySelectorAll(spotlightSelectors.join(', ')).forEach((card) => {
  card.classList.add('spotlight-card');
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  });
});

// 6. Magnetic Hover Effect on Primary Buttons
document
  .querySelectorAll('.btn-primary, .btn-wa-primary, .ai-trigger')
  .forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
      btn.style.transform = `translate(${x}px, ${y - 2}px) scale(1.02)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

// 7. Interactive 3D Flip Cards + Gentle Cursor Tilt (Fokus Layanan)
document.querySelectorAll('.flip-card').forEach((card) => {
  const inner = card.querySelector('.flip-inner');

  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
    if (inner) inner.style.transform = '';
  });

  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.classList.toggle('flipped');
      if (inner) inner.style.transform = '';
    }
  });

  card.addEventListener('mousemove', (e) => {
    if (card.classList.contains('flipped') || !inner) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    inner.style.transform = `rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    if (!card.classList.contains('flipped') && inner) {
      inner.style.transform = '';
    }
  });
});

// 8. Slow & Deliberate Workflow Wave on 7-Step Framework (3.2s per step)
const stepNodes = document.querySelectorAll('.step-node');
if (stepNodes.length > 0) {
  let currentStep = 0;
  setInterval(() => {
    stepNodes.forEach((node) => node.classList.remove('active-step'));
    stepNodes[currentStep].classList.add('active-step');
    currentStep = (currentStep + 1) % stepNodes.length;
  }, 3200);
}

// 9. FAQ Accordion
document.querySelectorAll('.faq-item').forEach((item) => {
  const btn = item.querySelector('.faq-btn');
  const icon = item.querySelector('.faq-plus');

  if (btn && icon) {
    btn.addEventListener('click', () => {
      const active = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((el) => {
        el.classList.remove('open');
        const plus = el.querySelector('.faq-plus');
        if (plus) plus.textContent = '+';
      });
      if (!active) {
        item.classList.add('open');
        icon.textContent = '−';
      }
    });
  }
});

// 10. Floating Widget Tanya Jawara AI (Typing Indicator 1.1 Detik)
const aiTrigger = document.getElementById('aiTrigger');
const aiClose = document.getElementById('aiClose');
const aiBox = document.getElementById('aiBox');
const aiMessages = document.getElementById('aiMessages');

const replies = {
  'Apa saja fokus layanan Jawara Data?':
    'Jawara Data berfokus pada 4 pilar utama: <strong>AI &amp; Data Intelligence</strong>, <strong>Enterprise Digital Solutions</strong> (ERP, CRM, Automation, Dashboard), <strong>Government Digital Solutions</strong> (SPBE, Smart City, Command Center), serta <strong>Platform &amp; Products</strong>.',
  'Bagaimana tahapan pengerjaannya?':
    'Kami menerapkan 7 tahap terstruktur: <strong>Assessment → Strategy → Solution Design → Development → Implementation → Training → Support &amp; Continuous Improvement</strong>.',
  'Dimana lokasi & kontak resmi?':
    '<strong>PT Jawara Data Nusantara</strong> berlokasi di Banjarbaru, Kalimantan Selatan. Hubungi WhatsApp resmi di <strong>+62 822 80008 144</strong> atau email <strong>info@jawaradata.com</strong>.'
};

if (aiTrigger && aiBox) {
  aiTrigger.addEventListener('click', () => aiBox.classList.toggle('active'));
}

if (aiClose && aiBox) {
  aiClose.addEventListener('click', () => aiBox.classList.remove('active'));
}

document.querySelectorAll('.ai-chips button').forEach((btn) => {
  btn.addEventListener('click', () => {
    const q = (btn.getAttribute('data-q') || '').trim();
    const answer =
      replies[q] ||
      'Silakan hubungi WhatsApp resmi kami di <strong>+62 822 80008 144</strong> untuk berkonsultasi langsung dengan tim Jawara Data.';

    if (aiMessages) {
      aiMessages.innerHTML += `<div class="ai-msg user">${q}</div>`;

      const typingId = `typing-${Date.now()}`;
      aiMessages.innerHTML += `
        <div class="ai-msg bot" id="${typingId}">
          <div class="typing-dots"><span></span><span></span><span></span></div>
        </div>
      `;
      aiMessages.scrollTop = aiMessages.scrollHeight;

      setTimeout(() => {
        const typingEl = document.getElementById(typingId);
        if (typingEl) typingEl.remove();
        aiMessages.innerHTML += `<div class="ai-msg bot">${answer}</div>`;
        aiMessages.scrollTop = aiMessages.scrollHeight;
      }, 1100);
    }
  });
});