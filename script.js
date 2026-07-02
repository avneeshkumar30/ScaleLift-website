document.addEventListener('DOMContentLoaded', () => {

  /* ===================== FOOTER YEAR ===================== */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ===================== LOADER ===================== */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 400);
  });
  // Fallback in case load event already fired / assets are slow
  setTimeout(() => loader && loader.classList.add('hidden'), 2500);

  /* ===================== AOS INIT ===================== */
  if (window.AOS) {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
    });
  }

  /* ===================== NAV SCROLL STATE ===================== */
  const navWrap = document.getElementById('navWrap');
  const onScroll = () => {
    if (window.scrollY > 24) navWrap.classList.add('scrolled');
    else navWrap.classList.remove('scrolled');

    backToTop.classList.toggle('visible', window.scrollY > 500);
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ===================== MOBILE NAV TOGGLE ===================== */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ===================== SMOOTH SCROLL ===================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length <= 1) return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 90;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ===================== MOUSE GLOW ===================== */
  const glow = document.getElementById('mouseGlow');
  let glowX = 0, glowY = 0, curX = 0, curY = 0;
  window.addEventListener('mousemove', (e) => {
    glowX = e.clientX;
    glowY = e.clientY;
  });
  const animateGlow = () => {
    curX += (glowX - curX) * 0.12;
    curY += (glowY - curY) * 0.12;
    glow.style.transform = `translate(${curX}px, ${curY}px) translate(-50%,-50%)`;
    requestAnimationFrame(animateGlow);
  };
  if (window.matchMedia('(pointer: fine)').matches) {
    requestAnimationFrame(animateGlow);
  } else {
    glow.style.display = 'none';
  }

  /* ===================== BUTTON RIPPLE ===================== */
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const circle = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      circle.classList.add('ripple-effect');
      circle.style.width = circle.style.height = `${size}px`;
      circle.style.left = `${e.clientX - rect.left - size / 2}px`;
      circle.style.top = `${e.clientY - rect.top - size / 2}px`;
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 650);
    });
  });

  /* ===================== ANIMATED COUNTERS ===================== */
  const counters = document.querySelectorAll('.stat-number');
  const runCounter = (el) => {
    if (el.dataset.static) {
      el.textContent = el.dataset.static;
      return;
    }
    const target = parseInt(el.dataset.target, 10) || 0;
    const suffix = el.dataset.suffix || '';
    const duration = 1600;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(eased * target);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        runCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));

  /* ===================== BACK TO TOP ===================== */
  const backToTop = document.getElementById('backToTop');
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ===================== CONTACT FORM ===================== */
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        formNote.textContent = "Thanks — we've received your message and will reply within one business day.";
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        form.reset();
      }, 900);
    });
  }

});