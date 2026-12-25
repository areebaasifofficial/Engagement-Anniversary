
    /* =========================================================================
       1. AMBIENT BACKGROUND GENERATOR (Sparkles + Floating Glass Heart Cards)
       ========================================================================= */
    const ambientLayer = document.getElementById('ambient-layer');

    // Create twinkling white sparkles across the viewport
    function initSparkles(count = 42) {
      for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'sparkle';
        const size = Math.random() * 3.5 + 1.5;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 100}vw`;
        star.style.top = `${Math.random() * 100}vh`;
        star.style.setProperty('--dur', `${(Math.random() * 3.5 + 2).toFixed(2)}s`);
        star.style.animationDelay = `${(Math.random() * 4).toFixed(2)}s`;
        ambientLayer.appendChild(star);
      }
    }

    // SVG template for glowing crimson/pink heart inside floating glass cards
    function createHeartSVG(size = 44) {
      const uniqueId = 'hg_' + Math.random().toString(36).slice(2, 8);
      return `
        <svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${uniqueId}" x1="12" y1="10" x2="52" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#ff6b9d"/>
              <stop offset="50%" stop-color="#ff1e56"/>
              <stop offset="100%" stop-color="#b91c48"/>
            </linearGradient>
          </defs>
          <path d="M32 56.5C32 56.5 8 40.8 8 22.5C8 14.5 14.2 8.5 21.8 8.5C26.4 8.5 30.4 10.8 32 14.3C33.6 10.8 37.6 8.5 42.2 8.5C49.8 8.5 56 14.5 56 22.5C56 40.8 32 56.5 32 56.5Z" fill="url(#${uniqueId})"/>
          <ellipse cx="21" cy="19" rx="5" ry="2.8" transform="rotate(-32 21 19)" fill="rgba(255,255,255,0.45)"/>
        </svg>
      `;
    }

    // Spawn a floating glassmorphic card with a heart (and occasionally "I Love You ❤️")
    function spawnFloatingElement(initialOffsetVh = 0) {
      const isTextOnly = Math.random() < 0.35;
      const el = document.createElement('div');

      const leftPos = Math.random() * 92 + 2; // 2vw to 94vw
      const duration = Math.random() * 10 + 15; // 15s to 25s
      const sway = (Math.random() - 0.5) * 90;
      const rotStart = (Math.random() - 0.5) * 18;
      const rotEnd = rotStart + (Math.random() - 0.5) * 24;

      if (isTextOnly) {
        el.className = 'floating-love-text';
        const phrases = ['I Love You ❤️', 'Forever & Always 💕', 'My Soulmate 💖', 'I Love You ❤️'];
        el.textContent = phrases[Math.floor(Math.random() * phrases.length)];
        el.style.setProperty('--max-op', (Math.random() * 0.35 + 0.55).toFixed(2));
      } else {
        el.className = 'floating-glass-card';
        const cardSize = Math.floor(Math.random() * 34 + 62); // 62px - 96px
        el.style.width = `${cardSize}px`;
        el.style.height = `${cardSize}px`;
        const showInnerLabel = cardSize > 82 && Math.random() > 0.45;
        el.innerHTML = createHeartSVG(Math.floor(cardSize * 0.58)) + 
          (showInnerLabel ? `<span style="font-size:9px;font-weight:600;color:rgba(255,235,245,0.9);">Love You</span>` : '');
        el.style.setProperty('--max-op', (Math.random() * 0.3 + 0.55).toFixed(2));
      }

      el.style.left = `${leftPos}vw`;
      if (initialOffsetVh > 0) {
        el.style.bottom = `${initialOffsetVh}vh`;
      }
      el.style.setProperty('--float-dur', `${duration.toFixed(1)}s`);
      el.style.setProperty('--sway', `${sway.toFixed(0)}px`);
      el.style.setProperty('--rot-start', `${rotStart.toFixed(1)}deg`);
      el.style.setProperty('--rot-end', `${rotEnd.toFixed(1)}deg`);

      ambientLayer.appendChild(el);

      setTimeout(() => {
        if (el.parentNode) el.remove();
      }, duration * 1000 + 500);
    }

    // Seed initial floating cards immediately so the screen matches the video on load
    function seedInitialFloatingElements() {
      const presetPositions = [12, 28, 46, 64, 78];
      presetPositions.forEach((vh) => spawnFloatingElement(vh));
    }

    initSparkles(44);
    seedInitialFloatingElements();
    setInterval(() => spawnFloatingElement(0), 2100);


    /* =========================================================================
       2. 5-SLIDE LOVE STORY NAVIGATION
       ========================================================================= */
    const dotButtons = document.querySelectorAll('.dot-btn');
    const slidePanels = document.querySelectorAll('.slide-content');
    let currentSlide = 0;

    function goToSlide(index) {
      if (index < 0 || index >= slidePanels.length) return;
      currentSlide = index;

      dotButtons.forEach((btn, idx) => {
        btn.classList.toggle('active', idx === index);
      });

      slidePanels.forEach((panel, idx) => {
        panel.classList.toggle('active', idx === index);
      });
    }

    dotButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const slideIdx = parseInt(btn.getAttribute('data-slide'), 10);
        goToSlide(slideIdx);
      });
    });

    // "Open Love Story 💌" transitions smoothly to Slide 2 (Our Love Timeline)
    document.getElementById('open-story-btn').addEventListener('click', () => {
      goToSlide(1);
      triggerKissBurst(window.innerWidth / 2, window.innerHeight / 2, 10);
    });


    /* =========================================================================
       3. FLYING KISSES BURST & SWEET TOAST NOTIFICATIONS
       ========================================================================= */
    const toastEl = document.getElementById('love-toast');
    let toastTimeout;

    const sweetMessages = [
      "😘 A sweet flying kiss just landed on your cheek! ❤️",
      "💋 Sending you a million kisses & endless love! 💕",
      "💖 You are my today and all of my tomorrows! ✨",
      "😘 Caught a kiss! Happy Anniversary, my love! 🌹",
      "💞 My heart beats only for you, forever & always! ❤️"
    ];

    function showLoveToast(message) {
      toastEl.textContent = message;
      toastEl.classList.add('show');
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toastEl.classList.remove('show');
      }, 3000);
    }

    function triggerKissBurst(originX, originY, count = 18) {
      const emojis = ['😘', '💋', '❤️', '💕', '💖', '🌹', '✨'];

      for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'flying-kiss';
        particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        // Spread trajectories upward and outward across the screen
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
        const distance = Math.random() * 280 + 140;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance - 60;
        const rot = (Math.random() - 0.5) * 55;
        const dur = Math.random() * 1.1 + 1.6;

        particle.style.left = `${originX + (Math.random() - 0.5) * 40}px`;
        particle.style.top = `${originY + (Math.random() - 0.5) * 20}px`;
        particle.style.fontSize = `${(Math.random() * 1.1 + 1.4).toFixed(2)}rem`;
        particle.style.setProperty('--dx', `${dx.toFixed(0)}px`);
        particle.style.setProperty('--dy', `${dy.toFixed(0)}px`);
        particle.style.setProperty('--rot', `${rot.toFixed(0)}deg`);
        particle.style.setProperty('--kiss-dur', `${dur.toFixed(2)}s`);

        document.body.appendChild(particle);

        setTimeout(() => {
          if (particle.parentNode) particle.remove();
        }, dur * 1000 + 100);
      }
    }

    document.getElementById('send-kiss-btn').addEventListener('click', (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      triggerKissBurst(centerX, centerY, 20);
      const randomMsg = sweetMessages[Math.floor(Math.random() * sweetMessages.length)];
      showLoveToast(randomMsg);
    });

    document.getElementById('celebrate-kisses-btn').addEventListener('click', (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      triggerKissBurst(rect.left + rect.width / 2, rect.top, 26);
      showLoveToast("💖 Showering you with infinite love & anniversary kisses! 😘");
    });


    /* =========================================================================
       4. GENTLE ROMANTIC MUSIC SYNTHESIZER (Web Audio API - No External Files)
       ========================================================================= */
   const musicToggleBtn = document.getElementById('music-toggle');
const musicLabel = document.getElementById('music-label');
const musicIcon = document.getElementById('music-icon');
const bgMusic = document.getElementById('bg-music');

let isPlayingMusic = false;

async function startRomanticMusic() {
  try {
    await bgMusic.play();
    isPlayingMusic = true;
    musicToggleBtn.classList.add('playing');
    musicLabel.textContent = 'Playing Love Melody';
    musicIcon.textContent = '🎶';
    showLoveToast('🎵 Romantic melody playing...');
  } catch (err) {
    console.error('Audio playback failed:', err);
  }
}

function stopRomanticMusic() {
  bgMusic.pause();
  isPlayingMusic = false;
  musicToggleBtn.classList.remove('playing');
  musicLabel.textContent = 'Love Music';
  musicIcon.textContent = '🎵';
}

musicToggleBtn.addEventListener('click', () => {
  if (isPlayingMusic) {
    stopRomanticMusic();
  } else {
    startRomanticMusic();
  }
});
  