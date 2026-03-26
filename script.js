/* ═══════════════ PORTFOLIO — SCRIPT.JS ═══════════════ */

// ——— DOM READY ———
document.addEventListener('DOMContentLoaded', () => {

  // ——— PAGE LOADER ———
  const loader = document.getElementById('page-loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 600);
  });

  // ——— MATRIX RAIN ———
  const canvas = document.getElementById('matrix-canvas');
  const ctx = canvas.getContext('2d');
  const fontSize = 13;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();

  const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノJAVASQLHTML{}();=>|/\\';
  let columns = Math.floor(canvas.width / fontSize);
  let drops = Array(columns).fill(1);

  function drawMatrix() {
    ctx.fillStyle = 'rgba(8,12,16,0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#ED8B00';
    ctx.font = fontSize + 'px JetBrains Mono';
    for (let i = 0; i < drops.length; i++) {
      ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }
  setInterval(drawMatrix, 50);

  // Recalculate on resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeCanvas();
      columns = Math.floor(canvas.width / fontSize);
      drops = Array(columns).fill(1);
    }, 200);
  });

  // ——— CURSOR GLOW (desktop only) ———
  const glow = document.getElementById('glow');
  if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', e => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  } else {
    glow.style.display = 'none';
  }

  // ——— TYPING EFFECT ———
  const phrases = [
    'Java Full Stack Developer.',
    'Java Developer @ Appwars Technologies.',
    'Freelance Web Developer @ Web Orbit Solution.',
    'Building real things. 🚀'
  ];
  let phraseIndex = 0, charIndex = 0, isDeleting = false;
  const typedEl = document.getElementById('typed-text');

  function typeEffect() {
    if (!typedEl) return;
    const phrase = phrases[phraseIndex];
    if (!isDeleting) {
      typedEl.textContent = phrase.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === phrase.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
        return;
      }
    } else {
      typedEl.textContent = phrase.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
    setTimeout(typeEffect, isDeleting ? 40 : 80);
  }
  typeEffect();

  // ——— HAMBURGER MENU ———
  const hamburger = document.getElementById('hamburger');
  const mobileOverlay = document.getElementById('mobile-nav-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav-links a, .mobile-hire-btn');

  if (hamburger && mobileOverlay) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileOverlay.classList.toggle('open');
      document.body.style.overflow = mobileOverlay.classList.contains('open') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileOverlay.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ——— NAV SHRINK ON SCROLL ———
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }, { passive: true });

  // ——— ACTIVE NAV LINK ———
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  function updateActiveNav() {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ——— SCROLL REVEAL ———
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll(
    '.skill-group, .project-card, .exp-item, .cert-card, .contact-card, .contact-form-wrapper, .about-card, .about-text, .ncc-badge'
  ).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${Math.min(i * 0.06, 0.4)}s`;
    revealObserver.observe(el);
  });

  // ——— STAT COUNTER ANIMATION ———
  const statNums = document.querySelectorAll('.stat-num[data-count]');
  let statsCounted = false;

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsCounted) {
        statsCounted = true;
        statNums.forEach(num => {
          const target = parseInt(num.dataset.count);
          let current = 0;
          const step = Math.max(1, Math.floor(target / 30));
          const interval = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(interval);
            }
            num.textContent = current;
          }, 50);
        });
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);

  // ——— CONTACT FORM (Web3Forms) ———
  const contactForm = document.getElementById('contact-form');
  const formToast = document.getElementById('form-toast');
  const formSubmitBtn = document.getElementById('form-submit');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const btnText = formSubmitBtn.querySelector('.btn-text');
      const btnLoading = formSubmitBtn.querySelector('.btn-loading');

      // Show loading
      btnText.style.display = 'none';
      btnLoading.style.display = 'inline';
      formSubmitBtn.disabled = true;

      try {
        const formData = new FormData(contactForm);
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });

        const result = await response.json();

        if (result.success) {
          showToast('✅ Message sent successfully! I\'ll get back to you soon.', 'success');
          contactForm.reset();
        } else {
          showToast('❌ Something went wrong. Please try emailing me directly.', 'error');
        }
      } catch (err) {
        showToast('❌ Network error. Please try emailing me directly.', 'error');
      }

      // Reset button
      btnText.style.display = 'inline';
      btnLoading.style.display = 'none';
      formSubmitBtn.disabled = false;
    });
  }

  function showToast(message, type) {
    if (!formToast) return;
    formToast.textContent = message;
    formToast.className = 'form-toast ' + type + ' show';
    setTimeout(() => {
      formToast.classList.remove('show');
    }, 4000);
  }

  // ——— FOOTER YEAR ———
  const footerYear = document.getElementById('footer-year');
  if (footerYear) footerYear.textContent = new Date().getFullYear();

});