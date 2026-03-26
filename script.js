 // Matrix rain
    const canvas = document.getElementById('matrix-canvas');
    const ctx = canvas.getContext('2d');
    function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノJAVASQLHTML{}();';
    const fontSize = 13;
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

    // Cursor glow
    const glow = document.getElementById('glow');
    document.addEventListener('mousemove', e => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });

    // Typing effect for hero sub
    const phrases = ['Java Full Stack Developer.', 'Java Developer @ Appwars Technologies.', 'Freelance Web Developer @ Web Orbit Solution.', 'Building real things. 🚀'];
    let pi = 0, ci = 0, del = false;
    const heroSub = document.querySelector('.hero-sub');
    const originalHTML = heroSub.innerHTML;
    // Add typing span
    heroSub.innerHTML = `Based in <span class="highlight">Noida, UP</span> · <span id="typed-text"></span><span class="typed-cursor">|</span>`;
    const typedEl = document.getElementById('typed-text');
    function type() {
      const phrase = phrases[pi];
      if (!del) {
        typedEl.textContent = phrase.slice(0, ci + 1);
        ci++;
        if (ci === phrase.length) { del = true; setTimeout(type, 1800); return; }
      } else {
        typedEl.textContent = phrase.slice(0, ci - 1);
        ci--;
        if (ci === 0) { del = false; pi = (pi + 1) % phrases.length; }
      }
      setTimeout(type, del ? 60 : 90);
    }
    type();

    // Scroll reveal
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.skill-group,.project-card,.exp-item,.cert-card').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(el);
    });

    // Active nav link
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
      navLinks.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + current ? 'var(--java)' : 'var(--muted)';
      });
    });