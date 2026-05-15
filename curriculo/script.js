/* ═══════════════════════════════════════
   JOÃO PAULO – PORTFOLIO JS
═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar scroll shrink ── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  /* ── Hamburger menu ── */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => {
        s.style.transform = '';
        s.style.opacity = '';
      });
    });
  });

  /* ── Active nav link on scroll ── */
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  const observerNav = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observerNav.observe(s));

  /* ── Scroll reveal ── */
  const revealEls = document.querySelectorAll(
    '.skill-card, .projeto-card, .timeline-item, .contato-item, .sobre-card, .stat'
  );

  revealEls.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ── Parallax hero visual ── */
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroVisual.style.transform = `translateY(${y * 0.08}px)`;
    }, { passive: true });
  }

  /* ── Typing effect on hero eyebrow ── */
  const eyebrow = document.querySelector('.hero-eyebrow');
  if (eyebrow) {
    eyebrow.style.opacity = '0';
    setTimeout(() => {
      eyebrow.style.transition = 'opacity 0.5s ease';
      eyebrow.style.opacity = '1';
    }, 300);
  }

  /* ── Floating chips mouse parallax ── */
  const chips = document.querySelectorAll('.floating-chip');
  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    chips.forEach((chip, i) => {
      const factor = (i + 1) * 5;
      chip.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
    });
  });

  /* ── Stats count-up animation ── */
  const statNums = document.querySelectorAll('.stat-num');
  const statTargets = { '2024': 2024, '2+': 2, '2026': 2026 };

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const raw = el.textContent.trim();
      const isYear = raw.length === 4 && !isNaN(raw);
      const isPlus = raw.endsWith('+');

      if (isPlus) {
        const end = parseInt(raw);
        let cur = 0;
        const step = () => {
          cur++;
          el.textContent = cur + '+';
          if (cur < end) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      } else if (isYear) {
        const end = parseInt(raw);
        const start = end - 4;
        let cur = start;
        const step = () => {
          cur += 1;
          el.textContent = cur;
          if (cur < end) setTimeout(() => requestAnimationFrame(step), 40);
        };
        setTimeout(() => requestAnimationFrame(step), 300);
      }

      countObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => countObserver.observe(el));

  /* ── Cursor glow effect ── */
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9999;
    width: 300px; height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(224,30,55,0.06) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: opacity 0.3s;
    top: 0; left: 0;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });

  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  console.log('%c João Paulo – Portfolio ', 'background:#e01e37;color:#fff;font-size:14px;padding:6px 12px;border-radius:4px;font-weight:bold;');
  console.log('%c Desenvolvedor Web · Recife, PE ', 'color:#e01e37;font-size:11px;');
});
