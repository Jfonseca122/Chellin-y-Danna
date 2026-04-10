/* ===================================================
   SERGIO & DANA — JavaScript
   Efectos, animaciones e interacciones de amor ❤
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ─────────────────────────────────────────────────
  // 1. PARTÍCULAS FLOTANTES (corazones y estrellas)
  // ─────────────────────────────────────────────────
  const particlesContainer = document.getElementById('particles');
  const particleSymbols = ['❤', '♡', '✦', '✿', '★', '♥', '❣', '✾'];

  function createParticle() {
    const el = document.createElement('span');
    el.classList.add('particle');
    el.textContent = particleSymbols[Math.floor(Math.random() * particleSymbols.length)];

    const size = Math.random() * 1.2 + 0.5;
    const left = Math.random() * 100;
    const duration = Math.random() * 18 + 12;
    const delay = Math.random() * 10;

    el.style.cssText = `
      left: ${left}%;
      font-size: ${size}rem;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      color: ${randomColor()};
      filter: blur(${Math.random() * 0.5}px);
    `;

    particlesContainer.appendChild(el);

    setTimeout(() => el.remove(), (duration + delay) * 1000);
  }

  function randomColor() {
    const colors = ['#c8445a', '#e8758a', '#c49a3c', '#e8c76d', '#fce8ec', '#e8b4be'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  // Crear partículas continuamente
  for (let i = 0; i < 20; i++) {
    setTimeout(createParticle, i * 600);
  }
  setInterval(createParticle, 1200);


  // ─────────────────────────────────────────────────
  // 2. PÉTALOS DEL HERO
  // ─────────────────────────────────────────────────
  const heroPetals = document.getElementById('heroPetals');
  const petalEmojis = ['🌸', '🌹', '🥀', '🌺', '💮'];

  function createPetal() {
    const el = document.createElement('span');
    el.classList.add('petal');
    el.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];

    const size   = Math.random() * 1.5 + 0.8;
    const left   = Math.random() * 100;
    const dur    = Math.random() * 10 + 8;
    const delay  = Math.random() * 6;

    el.style.cssText = `
      left: ${left}%;
      font-size: ${size}rem;
      animation-duration: ${dur}s;
      animation-delay: ${delay}s;
    `;

    heroPetals.appendChild(el);
    setTimeout(() => el.remove(), (dur + delay) * 1000);
  }

  for (let i = 0; i < 15; i++) {
    setTimeout(createPetal, i * 500);
  }
  setInterval(createPetal, 1000);


  // ─────────────────────────────────────────────────
  // 3. MÚSICA DE FONDO
  // ─────────────────────────────────────────────────
  const musicBtn  = document.getElementById('musicBtn');
  const bgMusic   = document.getElementById('bgMusic');
  let   isPlaying = false;

  musicBtn.addEventListener('click', () => {
    if (isPlaying) {
      bgMusic.pause();
      musicBtn.classList.remove('playing');
      musicBtn.querySelector('.music-label').textContent = 'Música';
      isPlaying = false;
    } else {
      bgMusic.play().then(() => {
        musicBtn.classList.add('playing');
        musicBtn.querySelector('.music-label').textContent = 'Pausar';
        isPlaying = true;
      }).catch(() => {
        // El navegador puede bloquear autoplay; el usuario tiene que interactuar primero
        console.info('Haz clic en el botón de música para reproducir ♪');
      });
    }
  });

  // Fade out de la música al salir de la página
  window.addEventListener('beforeunload', () => {
    if (!bgMusic.paused) {
      bgMusic.volume = 0;
    }
  });


  // ─────────────────────────────────────────────────
  // 4. SCROLL REVEAL
  // ─────────────────────────────────────────────────
  const revealTargets = [
    '.story-text',
    '.quote-card',
    '.gallery-item',
    '.timeline-item',
    '.detail-card',
    '.video-wrapper',
    '.letter-card',
    '.section-header',
    '.main-quote',
  ];

  // Agregar clase reveal a todos los elementos
  revealTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${i * 0.08}s`;
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


  // ─────────────────────────────────────────────────
  // 5. LIGHTBOX PARA FOTOS
  // ─────────────────────────────────────────────────
  const lightbox        = document.getElementById('lightbox');
  const lightboxImg     = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose   = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img     = item.querySelector('img');
      const caption = item.dataset.caption || '';

      if (img && img.src && !img.src.includes('undefined')) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || '';
      } else {
        lightboxImg.src = '';
      }
      lightboxCaption.textContent = caption;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { lightboxImg.src = ''; }, 400);
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });


  // ─────────────────────────────────────────────────
  // 6. CONTADOR ANIMADO EN EL HERO
  // ─────────────────────────────────────────────────
  // Agrega un ticker de corazones latentes en el hero
  const heroTitle = document.querySelector('.hero-content');
  let clickCount = 0;

  heroTitle.addEventListener('click', () => {
    clickCount++;
    spawnHeartBurst(event);
  });

  function spawnHeartBurst(event) {
    for (let i = 0; i < 8; i++) {
      const heart = document.createElement('span');
      heart.textContent = ['❤', '♡', '✦'][Math.floor(Math.random() * 3)];
      heart.style.cssText = `
        position: fixed;
        left: ${event.clientX}px;
        top: ${event.clientY}px;
        font-size: ${Math.random() * 1.5 + 0.8}rem;
        color: ${randomColor()};
        pointer-events: none;
        z-index: 9999;
        animation: burstAway 1.2s ease-out forwards;
        --dx: ${(Math.random() - 0.5) * 140}px;
        --dy: ${(Math.random() - 0.8) * 140}px;
      `;
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 1200);
    }
  }

  // Inyectar keyframe para burst
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    @keyframes burstAway {
      0%   { transform: translate(0, 0) scale(1); opacity: 1; }
      100% { transform: translate(var(--dx), var(--dy)) scale(0.3); opacity: 0; }
    }
  `;
  document.head.appendChild(styleEl);


  // ─────────────────────────────────────────────────
  // 7. CURSOR PERSONALIZADO (corazón flotante)
  // ─────────────────────────────────────────────────
  const cursorHeart = document.createElement('div');
  cursorHeart.style.cssText = `
    position: fixed;
    pointer-events: none;
    z-index: 9998;
    font-size: 1rem;
    color: var(--rose, #c8445a);
    opacity: 0;
    transition: opacity 0.3s;
    transform: translate(-50%, -50%);
    user-select: none;
  `;
  cursorHeart.textContent = '❤';
  document.body.appendChild(cursorHeart);

  let cursorVisible = false;
  document.addEventListener('mousemove', e => {
    cursorHeart.style.left = e.clientX + 'px';
    cursorHeart.style.top  = e.clientY + 'px';
    if (!cursorVisible) {
      cursorHeart.style.opacity = '0.6';
      cursorVisible = true;
    }
  });
  document.addEventListener('mouseleave', () => {
    cursorHeart.style.opacity = '0';
    cursorVisible = false;
  });


  // ─────────────────────────────────────────────────
  // 8. EFECTO PARALLAX SUAVE EN EL HERO
  // ─────────────────────────────────────────────────
  const heroSection = document.querySelector('.hero');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (heroSection && scrolled < window.innerHeight) {
      heroSection.style.transform = `translateY(${scrolled * 0.35}px)`;
    }
  }, { passive: true });


  // ─────────────────────────────────────────────────
  // 9. CORAZONES EN EL FOOTER
  // ─────────────────────────────────────────────────
  const footerHearts = document.getElementById('footerHearts');

  function createFooterHeart() {
    const el = document.createElement('span');
    el.style.cssText = `
      position: absolute;
      font-size: ${Math.random() * 2 + 0.8}rem;
      left: ${Math.random() * 100}%;
      bottom: 0;
      opacity: 0;
      animation: floatUp ${Math.random() * 4 + 4}s ease-out forwards;
      color: ${randomColor()};
      pointer-events: none;
    `;
    el.textContent = ['❤', '♡', '✦'][Math.floor(Math.random() * 3)];
    footerHearts.appendChild(el);
    setTimeout(() => el.remove(), 8000);
  }

  const footerStyle = document.createElement('style');
  footerStyle.textContent = `
    @keyframes floatUp {
      0%   { transform: translateY(0) scale(1); opacity: 0; }
      10%  { opacity: 0.7; }
      100% { transform: translateY(-200px) scale(0.5) rotate(20deg); opacity: 0; }
    }
  `;
  document.head.appendChild(footerStyle);

  // Activar corazones del footer cuando se ve
  const footerObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      setInterval(createFooterHeart, 800);
    }
  }, { threshold: 0.3 });

  const footer = document.querySelector('.site-footer');
  if (footer) footerObserver.observe(footer);


  // ─────────────────────────────────────────────────
  // 10. MANEJO DE VIDEOS (ocultar placeholder si el video carga)
  // ─────────────────────────────────────────────────
  document.querySelectorAll('.video-frame video').forEach((video, i) => {
    const placeholder = document.getElementById(`vp${i + 1}`);
    video.addEventListener('loadeddata', () => {
      if (placeholder) placeholder.style.display = 'none';
    });
    video.addEventListener('error', () => {
      if (placeholder) placeholder.style.display = 'flex';
      video.style.display = 'none';
    });
  });


  // ─────────────────────────────────────────────────
  // 11. HOVER MÁGICO EN LAS TARJETAS DE CITAS
  // ─────────────────────────────────────────────────
  document.querySelectorAll('.quote-card').forEach(card => {
    card.addEventListener('mouseenter', function(e) {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 14;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 14;
      card.style.transform = `translateY(-8px) rotateX(${-y}deg) rotateY(${x}deg)`;
    });
    card.addEventListener('mousemove', function(e) {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 14;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 14;
      card.style.transform = `translateY(-8px) rotateX(${-y}deg) rotateY(${x}deg)`;
    });
    card.addEventListener('mouseleave', function() {
      card.style.transform = '';
    });
    card.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
    card.style.perspective = '800px';
  });


  // ─────────────────────────────────────────────────
  // 12. TÍTULOS DE SECCIÓN — animación de letras
  // ─────────────────────────────────────────────────
  document.querySelectorAll('.section-title').forEach(title => {
    const text = title.textContent;
    title.innerHTML = '';
    text.split('').forEach((char, i) => {
      const span = document.createElement('span');
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.cssText = `
        display: inline-block;
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.5s ease ${i * 0.04}s, transform 0.5s ease ${i * 0.04}s;
      `;
      title.appendChild(span);
    });

    const titleObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        title.querySelectorAll('span').forEach(span => {
          span.style.opacity = '1';
          span.style.transform = 'translateY(0)';
        });
        titleObserver.disconnect();
      }
    }, { threshold: 0.5 });

    titleObserver.observe(title);
  });


  // ─────────────────────────────────────────────────
  // 13. SMOOTH SCROLL para los links internos
  // ─────────────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  console.log(`
  ╔══════════════════════════════════╗
  ║   ❤ Sergio & Dana — 2 años ❤   ║
  ║   Página de amor cargada con    ║
  ║   todo el cariño del mundo 💕   ║
  ╚══════════════════════════════════╝
  `);

}); // End DOMContentLoaded
