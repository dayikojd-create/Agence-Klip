/* ==========================================================================
   AGENCE KLIP — Interactive Studio Engine (ES6)
   - Letter-by-letter "Agence Klip" elastic load, periodic & scroll wave, hover
   - 3D Hardware Motion Console (AK-KLIP-01) OLED canvas, LED keypad & flip
   - 16:9 Widescreen Showreel & Fullscreen Video Modal procedural motion engine
   - Portfolio filtering, Scroll Reveal & Multi-step Typeform Qualification
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. SIGNATURE LETTER-BY-LETTER LOGO ANIMATION ("Agence Klip")
     ------------------------------------------------------------------------ */
  const brandWords = Array.from(document.querySelectorAll('.klip-brand-word'));

  function triggerLogoEntrance(scope = document) {
    const words = Array.from(scope.querySelectorAll('.klip-brand-word'));
    words.forEach((word) => {
      const chars = Array.from(word.querySelectorAll('.klip-char'));
      chars.forEach((ch, idx) => {
        ch.style.setProperty('--char-index', idx);
        ch.classList.remove('is-ready', 'is-waving', 'is-entered');
        // Force reflow for clean re-trigger
        void ch.offsetWidth;
        ch.classList.add('is-entered');

        const totalDelay = idx * 40 + 740;
        setTimeout(() => {
          ch.classList.remove('is-entered');
          ch.classList.add('is-ready');
        }, totalDelay);
      });
    });
  }

  function triggerLogoWave(targetWord = null) {
    const targets = targetWord ? [targetWord] : brandWords;
    targets.forEach((word) => {
      const chars = Array.from(word.querySelectorAll('.klip-char.is-ready'));
      if (!chars.length) return;
      chars.forEach((ch) => {
        ch.classList.remove('is-waving');
        void ch.offsetWidth;
        ch.classList.add('is-waving');
      });
      const cleanupTime = chars.length * 38 + 720;
      setTimeout(() => {
        chars.forEach((ch) => ch.classList.remove('is-waving'));
      }, cleanupTime);
    });
  }

  // Run elastic staggered entrance on initial load
  triggerLogoEntrance();

  // Periodic living wave across "Agence Klip" every 6 seconds while visitor browses
  setInterval(() => {
    if (!document.hidden) {
      triggerLogoWave();
    }
  }, 6000);

  // Subtle scroll-triggered wave (throttled)
  let lastScrollWave = 0;
  window.addEventListener(
    'scroll',
    () => {
      const now = Date.now();
      if (now - lastScrollWave > 3800 && window.scrollY > 120) {
        lastScrollWave = now;
        triggerLogoWave(brandWords[0]);
      }
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     2. MOBILE MENU & SCROLL REVEAL
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
    });
    mobileMenu.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const revealElements = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     3. 3D HARDWARE MOTION CONSOLE (AK-KLIP-01) — OLED + KEYPAD + LID FLIP
     ------------------------------------------------------------------------ */
  const consoleScenes = [
    {
      badge: '01 PUBS META ET TIKTOK',
      title: 'Motion et Conversion',
      sub: 'ANIMATION SUR MESURE 60 FPS',
      mini: 'META ADS 9:16',
      accent: '#F26A21'
    },
    {
      badge: '02 REELS ET SHORTS',
      title: 'Accroche 3 Secondes',
      sub: 'TEXTES CINÉTIQUES DYNAMIQUES',
      mini: 'TIKTOK 60 FPS',
      accent: '#FFBA52'
    },
    {
      badge: '03 VIDÉO EXPLICATIVE',
      title: 'Clarté et Confiance',
      sub: 'SCÉNARIO ET VOIX QUÉBÉCOISE',
      mini: 'EXPLICATIF HD',
      accent: '#FF8533'
    },
    {
      badge: '04 IDENTITÉ 2D ET 3D',
      title: 'Agence Klip Studio',
      sub: 'DIRECTION ARTISTIQUE SUR MESURE',
      mini: 'MARQUE 3D 4K',
      accent: '#FFBA52'
    }
  ];

  let activeConsoleScene = 0;
  const consoleStage = document.getElementById('console-stage');
  const consoleChassis = document.getElementById('console-chassis');
  const consoleLid = document.getElementById('console-lid');
  const consoleBadge = document.getElementById('console-scene-badge');
  const consoleKineticTop = document.getElementById('console-kinetic-top');
  const consoleKineticSub = document.getElementById('console-kinetic-sub');
  const consoleTimecode = document.getElementById('console-timecode');
  const miniReelCaption = document.getElementById('mini-reel-caption');
  const keypadButtons = Array.from(document.querySelectorAll('#console-keypad .matrix-key'));

  function triggerConsoleFlip(nextSceneIndex = null) {
    if (!consoleLid) return;
    consoleLid.classList.remove('is-flipping');
    void consoleLid.offsetWidth;
    consoleLid.classList.add('is-flipping');

    setTimeout(() => {
      if (nextSceneIndex !== null) {
        activeConsoleScene = nextSceneIndex % consoleScenes.length;
      } else {
        activeConsoleScene = (activeConsoleScene + 1) % consoleScenes.length;
      }
      const scene = consoleScenes[activeConsoleScene];
      if (consoleBadge) consoleBadge.textContent = scene.badge;
      if (consoleKineticTop) consoleKineticTop.textContent = scene.title;
      if (consoleKineticSub) consoleKineticSub.textContent = scene.sub;
      if (miniReelCaption) miniReelCaption.textContent = scene.mini;

      keypadButtons.forEach((btn) => {
        const btnScene = btn.getAttribute('data-scene');
        btn.classList.toggle('is-active-mode', btnScene === String(activeConsoleScene));
      });
    }, 280);
  }

  // Keypad click interactions
  keypadButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.classList.add('is-lit');
      setTimeout(() => btn.classList.remove('is-lit'), 450);

      const sceneAttr = btn.getAttribute('data-scene');
      const actionAttr = btn.getAttribute('data-action');

      if (sceneAttr !== null) {
        triggerConsoleFlip(Number(sceneAttr));
      } else if (actionAttr === 'flip') {
        triggerConsoleFlip();
      } else if (actionAttr === 'wave') {
        triggerLogoWave();
      }
    });
  });

  // Ambient sequential amber LED key illumination (matching reference video!)
  let ledStep = 0;
  setInterval(() => {
    if (document.hidden || !keypadButtons.length) return;
    keypadButtons.forEach((b) => b.classList.remove('is-lit'));
    const idxA = ledStep % keypadButtons.length;
    const idxB = (ledStep * 5 + 3) % keypadButtons.length;
    keypadButtons[idxA].classList.add('is-lit');
    if (ledStep % 2 === 0) keypadButtons[idxB].classList.add('is-lit');
    ledStep++;
  }, 720);

  // Automatic periodic lid flip & scene transition every 8.5s
  setInterval(() => {
    if (!document.hidden && !qualificationViewIsOpen()) {
      triggerConsoleFlip();
    }
  }, 8500);

  // Subtle 3D Mouse Parallax Tilt on Console
  if (consoleStage && consoleChassis) {
    consoleStage.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 768) return;
      const rect = consoleStage.getBoundingClientRect();
      const xNorm = (e.clientX - rect.left) / rect.width - 0.5;
      const yNorm = (e.clientY - rect.top) / rect.height - 0.5;
      const rotY = -13 + xNorm * 14;
      const rotX = 6 - yNorm * 11;
      consoleChassis.style.transform = `rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) rotateZ(-1.2deg)`;
    });

    consoleStage.addEventListener('mouseleave', () => {
      consoleChassis.style.transform = '';
    });
  }

  /* ------------------------------------------------------------------------
     4. SHOWREEL VIDEO PLAYER (CONTINUOUS LOOP + CLICK TO PLAY WITH SOUND) & 3D CONSOLE OLED
     ------------------------------------------------------------------------ */
  const consoleCanvas = document.getElementById('console-canvas');
  const heroVideo = document.getElementById('hero-showreel-video');
  const modalVideo = document.getElementById('modal-showreel-video');
  const heroSoundBadge = document.getElementById('hero-video-sound-badge');
  const widescreenToggleMute = document.getElementById('widescreen-toggle-mute');
  const widescreenMuteLabel = document.getElementById('widescreen-mute-label');

  const reelChapters = [
    {
      label: 'CHAPITRE 01 : CAPSULES PUBLICITAIRES META ET TIKTOK',
      caption: 'Accroches visuelles dès les 3 premières secondes et textes animés',
      headline: 'CAPTEZ L’ATTENTION EN 3 SECONDES',
      metric: 'FORMATS 9:16 ET 1:1 PRÊTS À DIFFUSER'
    },
    {
      label: 'CHAPITRE 02 : VIDÉOS EXPLICATIVES POUR ENTREPRISES',
      caption: 'Présentez clairement votre offre en 60 secondes avec voix hors champ d’ici',
      headline: 'SIMPLIFIEZ VOTRE OFFRE DE SERVICE',
      metric: 'SCÉNARIO, VOIX QUÉBÉCOISE ET HABILLAGE SONORE'
    },
    {
      label: 'CHAPITRE 03 : ANIMATION 2D ET 3D SUR MESURE',
      caption: 'Direction artistique soignée, typographie cinétique et design sonore',
      headline: 'SIGNATURE MOTION HAUTE FINITION',
      metric: '4K 60 FPS TOUS FORMATS'
    }
  ];

  let activeWidescreenChapter = 0;
  let widescreenPlaying = true;
  let reelClock = 0;

  const chapterBtns = Array.from(document.querySelectorAll('.reel-chapter-btn'));
  const widescreenChapterLabel = document.getElementById('widescreen-chapter-label');
  const widescreenCaption = document.getElementById('widescreen-caption');
  const widescreenProgressBar = document.getElementById('widescreen-progress-bar');
  const widescreenProgressTrack = document.getElementById('widescreen-progress-track');
  const widescreenTogglePlay = document.getElementById('widescreen-toggle-play');
  const widescreenPlayLabel = document.getElementById('widescreen-play-label');

  function setWidescreenChapter(idx) {
    activeWidescreenChapter = idx % reelChapters.length;
    const ch = reelChapters[activeWidescreenChapter];
    if (widescreenChapterLabel) widescreenChapterLabel.textContent = ch.label;
    if (widescreenCaption) widescreenCaption.textContent = ch.caption;

    chapterBtns.forEach((btn, i) => {
      if (i === activeWidescreenChapter) {
        btn.classList.remove('btn-frosted');
        btn.classList.add('btn-obsidian');
      } else {
        btn.classList.remove('btn-obsidian');
        btn.classList.add('btn-frosted');
      }
    });
  }

  chapterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-reel-chapter') || 0);
      setWidescreenChapter(idx);
    });
  });

  if (widescreenTogglePlay && widescreenPlayLabel) {
    widescreenTogglePlay.addEventListener('click', () => {
      if (heroVideo) {
        if (heroVideo.paused) {
          heroVideo.play().catch(() => {});
          widescreenPlaying = true;
        } else {
          heroVideo.pause();
          widescreenPlaying = false;
        }
      } else {
        widescreenPlaying = !widescreenPlaying;
      }
      widescreenPlayLabel.textContent = widescreenPlaying ? 'PAUSE' : 'LECTURE';
    });
  }

  function syncHeroSoundUI() {
    if (!heroVideo) return;
    const isMuted = heroVideo.muted;
    if (widescreenMuteLabel) {
      widescreenMuteLabel.textContent = isMuted ? 'SON COUPÉ' : 'SON ACTIVÉ';
    }
    if (heroSoundBadge) {
      heroSoundBadge.textContent = isMuted ? 'CLIQUER POUR JOUER AVEC LE SON' : 'SON ACTIVÉ (CLIQUER POUR COUPER)';
    }
  }

  function toggleHeroVideoSound() {
    if (!heroVideo) return;
    heroVideo.muted = !heroVideo.muted;
    if (heroVideo.paused) {
      heroVideo.play().catch(() => {});
      widescreenPlaying = true;
      if (widescreenPlayLabel) widescreenPlayLabel.textContent = 'PAUSE';
    }
    syncHeroSoundUI();
  }

  if (heroVideo) {
    // Ensure continuous muted autoplay loop on load
    heroVideo.muted = true;
    heroVideo.play().catch(() => {});
    syncHeroSoundUI();

    heroVideo.addEventListener('click', toggleHeroVideoSound);
    heroVideo.addEventListener('timeupdate', () => {
      if (widescreenProgressBar && heroVideo.duration) {
        const pct = (heroVideo.currentTime / heroVideo.duration) * 100;
        widescreenProgressBar.style.width = `${pct.toFixed(1)}%`;
      }
    });
  }

  if (heroSoundBadge) {
    heroSoundBadge.addEventListener('click', toggleHeroVideoSound);
  }
  if (widescreenToggleMute) {
    widescreenToggleMute.addEventListener('click', toggleHeroVideoSound);
  }

  if (widescreenProgressTrack) {
    widescreenProgressTrack.addEventListener('click', (e) => {
      const rect = widescreenProgressTrack.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      if (heroVideo && heroVideo.duration) {
        heroVideo.currentTime = ratio * heroVideo.duration;
      }
      reelClock = ratio * 18;
      const chap = Math.min(2, Math.floor(ratio * 3));
      setWidescreenChapter(chap);
    });
  }

  // Draw OLED Console Motion Graphics
  function drawConsoleOLED(ctx, w, h, t) {
    ctx.clearRect(0, 0, w, h);

    // Subtle glowing phosphor radial center
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 10, w * 0.5, h * 0.5, w * 0.65);
    grad.addColorStop(0, 'rgba(255, 138, 55, 0.14)');
    grad.addColorStop(1, 'rgba(15, 16, 20, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Animated Vector Sine Ribbon
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 181, 71, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 24; x < w - 24; x += 6) {
      const y =
        h * 0.54 +
        Math.sin(x * 0.022 + t * 2.4 + activeConsoleScene) * 26 +
        Math.cos(x * 0.011 - t * 1.6) * 12;
      if (x === 24) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Secondary Crisp White Spline
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    for (let x = 24; x < w - 24; x += 6) {
      const y = h * 0.54 + Math.cos(x * 0.018 + t * 1.9) * 32;
      if (x === 24) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Rotating 3D Wireframe Diamond on Right Side of OLED
    const cx = w * 0.8;
    const cy = h * 0.5;
    const r = 34;
    ctx.translate(cx, cy);
    ctx.rotate(t * 0.85);
    ctx.strokeStyle = 'rgba(255, 107, 26, 0.8)';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-r / 2, -r / 2, r, r);
    ctx.rotate(Math.PI / 4);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.strokeRect(-r / 2.4, -r / 2.4, r / 1.2, r / 1.2);
    ctx.restore();
  }

  function roundedRectPath(ctx, x, y, w, h, r) {
    if (typeof ctx.roundRect === 'function') {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      return;
    }
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // Draw Widescreen 16:9 Motion Showreel Scene (shared by Hero 16:9 & Fullscreen Modal)
  function drawWidescreenReel(ctx, w, h, t, chapterIdx) {
    ctx.clearRect(0, 0, w, h);

    // Studio dark architectural backdrop
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#17181D');
    bg.addColorStop(0.55, '#101115');
    bg.addColorStop(1, '#0B0C0E');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Blueprint Studio Grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
    ctx.lineWidth = 1;
    const step = 64;
    const offset = (t * 22) % step;
    for (let x = -step + offset; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Ambient Signal Glow Orb
    const orbX = w * 0.5 + Math.cos(t * 0.9) * 140;
    const orbY = h * 0.48 + Math.sin(t * 0.7) * 60;
    const glow = ctx.createRadialGradient(orbX, orbY, 15, orbX, orbY, 300);
    glow.addColorStop(0, 'rgba(255, 107, 26, 0.24)');
    glow.addColorStop(0.5, 'rgba(255, 181, 71, 0.08)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Animated Motion Cards / Isometric Frames per Chapter
    ctx.save();
    if (chapterIdx === 0) {
      // Chapter 1: 3 Floating 9:16 Social Ad Frames
      for (let i = -1; i <= 1; i++) {
        const cardW = 156;
        const cardH = 265;
        const cx = w * 0.5 + i * 205;
        const cy = h * 0.48 + Math.sin(t * 2 + i * 1.3) * 14;

        ctx.fillStyle = i === 0 ? 'rgba(30, 31, 37, 0.95)' : 'rgba(22, 23, 28, 0.78)';
        ctx.strokeStyle = i === 0 ? 'rgba(255, 107, 26, 0.85)' : 'rgba(255, 255, 255, 0.18)';
        ctx.lineWidth = i === 0 ? 2 : 1.2;

        roundedRectPath(ctx, cx - cardW / 2, cy - cardH / 2, cardW, cardH, 18);
        ctx.fill();
        ctx.stroke();

        // Simulated kinetic bars inside ad frame
        ctx.fillStyle = i === 0 ? '#FF6B1A' : 'rgba(255, 255, 255, 0.24)';
        ctx.fillRect(cx - cardW / 2 + 18, cy - cardH / 2 + 24, 58, 8);

        ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
        const barW = 90 + Math.sin(t * 3 + i) * 18;
        ctx.fillRect(cx - cardW / 2 + 18, cy - 10, barW, 12);
        ctx.fillStyle = 'rgba(255, 181, 71, 0.85)';
        ctx.fillRect(cx - cardW / 2 + 18, cy + 12, 76, 10);
      }
    } else if (chapterIdx === 1) {
      // Chapter 2: SaaS / Service Explainer UI Window + Animated Conversion Graph
      const winW = 540;
      const winH = 290;
      const wx = (w - winW) / 2;
      const wy = (h - winH) / 2 - 10;

      ctx.fillStyle = 'rgba(24, 25, 30, 0.94)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 1.5;
      roundedRectPath(ctx, wx, wy, winW, winH, 20);
      ctx.fill();
      ctx.stroke();

      // Animated Rising Conversion Curve
      ctx.strokeStyle = '#FF6B1A';
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let i = 0; i <= 20; i++) {
        const px = wx + 45 + (i / 20) * (winW - 90);
        const progress = i / 20;
        const py =
          wy +
          winH -
          55 -
          Math.pow(progress, 1.55) * 155 +
          Math.sin(t * 3 + i * 0.5) * 7;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    } else {
      // Chapter 3: 3D Geometric Orbiting Brand Rings
      const cx = w * 0.5;
      const cy = h * 0.47;
      for (let rIdx = 0; rIdx < 3; rIdx++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * (0.45 + rIdx * 0.22) * (rIdx % 2 === 0 ? 1 : -1));
        ctx.strokeStyle = rIdx === 0 ? '#FF6B1A' : rIdx === 1 ? '#FFB547' : 'rgba(255,255,255,0.35)';
        ctx.lineWidth = 2.2;
        const size = 115 + rIdx * 48;
        roundedRectPath(ctx, -size / 2, -size / 2, size, size, 26);
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.restore();

    // Kinetic Studio Typography Watermark at Top-Left / Bottom-Left of Frame
    const chapter = reelChapters[chapterIdx];
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(chapter.headline, 54, h - 112);

    ctx.fillStyle = '#FFB547';
    ctx.font = '500 14px "JetBrains Mono", monospace';
    ctx.fillText(`AGENCE KLIP, ${chapter.metric}`, 54, h - 84);

    // Animated Audio Equalizer Bars at Bottom-Right
    for (let b = 0; b < 14; b++) {
      const barH = 10 + Math.abs(Math.sin(t * 4.2 + b * 0.65)) * 28;
      ctx.fillStyle = b % 3 === 0 ? '#FF6B1A' : 'rgba(255, 255, 255, 0.55)';
      ctx.fillRect(w - 170 + b * 8, h - 82 - barH, 4, barH);
    }
  }

  let lastFrameTime = performance.now();
  function animateStudioCanvases(now) {
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;

    if (widescreenPlaying) {
      reelClock += dt;
      // Cycle chapters automatically every 6 seconds in continuous playback
      const cyclePos = reelClock % 18;
      const autoChap = Math.floor(cyclePos / 6);
      if (autoChap !== activeWidescreenChapter) {
        setWidescreenChapter(autoChap);
      }
      if (widescreenProgressBar) {
        widescreenProgressBar.style.width = `${((cyclePos / 18) * 100).toFixed(1)}%`;
      }
    }

    // Update Console Timecode
    if (consoleTimecode) {
      const secs = Math.floor(now / 1000) % 60;
      const frames = Math.floor((now % 1000) / 16.66);
      consoleTimecode.textContent = `00:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
    }

    if (consoleCanvas) {
      const cCtx = consoleCanvas.getContext('2d');
      if (cCtx) drawConsoleOLED(cCtx, consoleCanvas.width, consoleCanvas.height, now / 1000);
    }

    requestAnimationFrame(animateStudioCanvases);
  }
  requestAnimationFrame(animateStudioCanvases);

  /* ------------------------------------------------------------------------
     5. SHOWREEL & PORTFOLIO PREVIEW VIDEO MODAL
     ------------------------------------------------------------------------ */
  const showreelModal = document.getElementById('showreel-modal');
  const closeShowreelBtn = document.getElementById('close-showreel-modal');
  const modalReelTitle = document.getElementById('modal-reel-title');
  const modalReelKicker = document.getElementById('modal-reel-kicker');
  const modalReelKpi = document.getElementById('modal-reel-kpi');

  function openShowreelModal(options = {}) {
    if (!showreelModal) return;
    if (modalReelKicker) {
      modalReelKicker.textContent = options.kicker || 'SHOWREEL OFFICIEL 2026 AGENCE KLIP';
    }
    if (modalReelTitle) {
      modalReelTitle.textContent =
        options.title || 'Bande démo Motion Design 2D et 3D et Publicités Sociales';
    }
    if (modalReelKpi) {
      modalReelKpi.textContent =
        options.kpi || 'Conçu à Québec pour maximiser vos conversions';
    }
    if (typeof options.chapter === 'number') {
      setWidescreenChapter(options.chapter);
    }
    showreelModal.classList.remove('hidden');
    showreelModal.classList.add('flex');
    if (modalVideo) {
      modalVideo.muted = false;
      modalVideo.currentTime = heroVideo ? heroVideo.currentTime : 0;
      modalVideo.play().catch(() => {});
    }
  }

  function closeShowreelModal() {
    if (!showreelModal) return;
    if (modalVideo) {
      modalVideo.pause();
    }
    showreelModal.classList.add('hidden');
    showreelModal.classList.remove('flex');
  }

  document.querySelectorAll('[data-open-showreel]').forEach((trigger) => {
    trigger.addEventListener('click', () => openShowreelModal());
  });

  if (closeShowreelBtn) {
    closeShowreelBtn.addEventListener('click', closeShowreelModal);
  }

  if (showreelModal) {
    showreelModal.addEventListener('click', (e) => {
      if (e.target === showreelModal) closeShowreelModal();
    });
  }

  document.querySelectorAll('[data-modal-to-qualif]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeShowreelModal();
      openQualificationView();
    });
  });

  /* ------------------------------------------------------------------------
     6. PORTFOLIO FILTERING & CARD CLICK PREVIEW
     ------------------------------------------------------------------------ */
  const filterBtns = Array.from(document.querySelectorAll('.portfolio-filter-btn'));
  const portfolioCards = Array.from(document.querySelectorAll('.portfolio-card'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';

      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('btn-obsidian', isActive);
        b.classList.toggle('btn-frosted', !isActive);
      });

      portfolioCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        const match = filter === 'all' || cat === filter;
        if (match) {
          card.classList.remove('is-hidden');
          card.animate(
            [
              { opacity: 0, transform: 'translateY(12px) scale(0.98)' },
              { opacity: 1, transform: 'translateY(0) scale(1)' }
            ],
            { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          );
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  portfolioCards.forEach((card) => {
    card.addEventListener('click', () => {
      const title = card.getAttribute('data-project-title');
      const client = card.getAttribute('data-project-client');
      const kpi = card.getAttribute('data-project-kpi');
      const cat = card.getAttribute('data-category');
      const chapterMap = { social: 0, explicative: 1, branding: 2 };
      openShowreelModal({
        kicker: `RÉALISATION ${client ? client.toUpperCase() : 'AGENCE KLIP'}`,
        title: title || 'Aperçu du projet',
        kpi: kpi || '',
        chapter: chapterMap[cat] ?? 0
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. PROSPECT QUALIFICATION VIEW (#soumission — FORMULAIRE DYNAMIQUE MULTI-SERVICES)
     ------------------------------------------------------------------------ */
  const landingView = document.getElementById('landing-view');
  const qualificationView = document.getElementById('qualification-view');
  const qualifForm = document.getElementById('qualification-form');
  const stepPanels = Array.from(document.querySelectorAll('.qualif-step'));
  const stepIndicator = document.getElementById('qualif-step-indicator');
  const progressBar = document.getElementById('qualif-progress-bar');
  const prevBtn = document.getElementById('qualif-prev-btn');
  const nextBtn = document.getElementById('qualif-next-btn');
  const submitBtn = document.getElementById('qualif-submit-btn');
  const navControls = document.getElementById('qualif-nav-controls');
  const errorBox = document.getElementById('qualif-error');
  const confirmationPanel = document.getElementById('qualif-confirmation');

  const packageBanner = document.getElementById('selected-package-banner');
  const packageNameEl = document.getElementById('selected-package-name');
  const clearPackageBtn = document.getElementById('clear-package-btn');
  const webUrlWrap = document.getElementById('web-existing-url-wrap');
  const webUrlInput = document.getElementById('web-existing-url');
  const budgetSubtitle = document.getElementById('budget-subtitle');
  const budgetGroupMotion = document.getElementById('budget-group-motion');
  const budgetGroupWeb = document.getElementById('budget-group-web');
  const budgetGroupBoth = document.getElementById('budget-group-both');

  const state = {
    currentStepIndex: 0,
    service: '', // 'motion' | 'web' | 'both'
    selectedPackage: '',
    // Motion design fields
    objectifs: new Set(),
    objectifPrecision: '',
    materiel: '',
    // Site web fields
    webSector: '',
    webHasSite: '',
    webExistingUrl: '',
    webGoal: '',
    webPages: '',
    webContent: '',
    // Shared fields
    delai: '',
    datePrecise: '',
    budgetMotion: '',
    budgetWeb: '',
    budgetBoth: '',
    submitted: false
  };

  function getServiceLabel(srv = state.service) {
    if (srv === 'motion') return 'Motion design';
    if (srv === 'web') return 'Site web';
    if (srv === 'both') return 'Motion design et Site web';
    return 'Non spécifié';
  }

  function getVisibleStepKeys() {
    if (state.service === 'web') {
      return ['service', 'web-info', 'web-scope', 'timeline', 'budget', 'contact'];
    }
    if (state.service === 'both') {
      return ['service', 'motion-obj', 'motion-mat', 'web-info', 'web-scope', 'timeline', 'budget', 'contact'];
    }
    return ['service', 'motion-obj', 'motion-mat', 'timeline', 'budget', 'contact'];
  }

  function getCurrentStepKey() {
    const keys = getVisibleStepKeys();
    const idx = Math.max(0, Math.min(keys.length - 1, state.currentStepIndex));
    return keys[idx];
  }

  function getActiveBudgetValue() {
    if (state.service === 'web') return state.budgetWeb;
    if (state.service === 'both') return state.budgetBoth;
    return state.budgetMotion;
  }

  function qualificationViewIsOpen() {
    return qualificationView && !qualificationView.classList.contains('hidden');
  }

  function showError(msg) {
    if (!errorBox) return;
    if (!msg) {
      errorBox.classList.add('hidden');
      errorBox.textContent = '';
    } else {
      errorBox.textContent = msg;
      errorBox.classList.remove('hidden');
    }
  }

  function updatePackageUI() {
    if (!packageBanner || !packageNameEl) return;
    const label = state.selectedPackage || (state.service === 'web' ? 'Site web' : '');
    if (label) {
      packageNameEl.textContent = label;
      packageBanner.classList.remove('hidden');
      packageBanner.classList.add('flex');
    } else {
      packageNameEl.textContent = '';
      packageBanner.classList.add('hidden');
      packageBanner.classList.remove('flex');
    }
  }

  function syncSingleGroupUI(groupKey) {
    const groupEl = document.querySelector(`[data-single-group="${groupKey}"]`);
    if (!groupEl) return;
    const val = state[groupKey];
    groupEl.querySelectorAll('[data-single-option]').forEach((card) => {
      card.classList.toggle('is-selected', card.getAttribute('data-single-option') === val);
    });
  }

  function syncWebConditionalUI() {
    if (!webUrlWrap) return;
    const showUrl = state.webHasSite === 'Oui';
    webUrlWrap.classList.toggle('hidden', !showUrl);
  }

  function syncBudgetGroupUI() {
    const srv = state.service || 'motion';
    if (budgetGroupMotion) budgetGroupMotion.classList.toggle('hidden', srv !== 'motion');
    if (budgetGroupWeb) budgetGroupWeb.classList.toggle('hidden', srv !== 'web');
    if (budgetGroupBoth) budgetGroupBoth.classList.toggle('hidden', srv !== 'both');

    if (budgetSubtitle) {
      if (srv === 'web') {
        budgetSubtitle.textContent = 'Nos sites web sur mesure débutent à 750 $ CAD (livraison entre 10 et 15 jours ouvrables).';
      } else if (srv === 'both') {
        budgetSubtitle.textContent = 'Motion design dès 900 $ CAD et site web dès 750 $ CAD (livraison web en 10 à 15 jours ouvrables).';
      } else {
        budgetSubtitle.textContent = 'Nos productions sur mesure débutent à 900 $ CAD.';
      }
    }
  }

  function applyPackagePreselection(pkgName) {
    if (!pkgName) return;
    state.selectedPackage = pkgName;

    if (pkgName.includes('360')) {
      state.service = 'both';
    } else {
      state.service = 'motion';
    }
    syncSingleGroupUI('service');
    updatePackageUI();

    if (state.objectifs.size === 0) {
      let suggested = [];
      if (pkgName.includes('Lancement')) {
        suggested = [
          'Publicité réseaux sociaux (Meta, Facebook et Instagram)',
          'Publicité TikTok, Reels et Shorts'
        ];
      } else if (pkgName.includes('Croissance')) {
        suggested = ['Vidéo explicative pour site web ou page de vente'];
      } else if (pkgName.includes('360')) {
        suggested = [
          'Vidéo explicative pour site web ou page de vente',
          'Publicité réseaux sociaux (Meta, Facebook et Instagram)'
        ];
      }
      suggested.forEach((opt) => state.objectifs.add(opt));
      syncStep1Cards();
    }
  }

  function syncStep1Cards() {
    document.querySelectorAll('[data-multi-option]').forEach((card) => {
      const val = card.getAttribute('data-multi-option');
      card.classList.toggle('is-selected', state.objectifs.has(val));
    });
  }

  if (clearPackageBtn) {
    clearPackageBtn.addEventListener('click', () => {
      state.selectedPackage = '';
      updatePackageUI();
      populateSummary();
    });
  }

  function renderStep(stepIndex) {
    const visibleKeys = getVisibleStepKeys();
    state.currentStepIndex = Math.max(0, Math.min(visibleKeys.length - 1, stepIndex));
    const currentKey = visibleKeys[state.currentStepIndex];
    showError('');

    if (state.submitted) {
      stepPanels.forEach((p) => p.classList.remove('is-active'));
      if (navControls) navControls.classList.add('hidden');
      if (confirmationPanel) confirmationPanel.classList.remove('hidden');
      if (stepIndicator) stepIndicator.textContent = 'Confirmation ✓';
      if (progressBar) progressBar.style.width = '100%';
      return;
    }

    if (confirmationPanel) confirmationPanel.classList.add('hidden');
    if (navControls) navControls.classList.remove('hidden');

    stepPanels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.getAttribute('data-step-key') === currentKey);
    });

    if (currentKey === 'web-info') syncWebConditionalUI();
    if (currentKey === 'budget') syncBudgetGroupUI();

    if (stepIndicator) {
      stepIndicator.textContent = `Étape ${state.currentStepIndex + 1} sur ${visibleKeys.length}`;
    }

    if (progressBar) {
      const pct = Math.round(((state.currentStepIndex + 1) / visibleKeys.length) * 100);
      progressBar.style.width = `${pct}%`;
    }

    if (prevBtn) {
      const isFirst = state.currentStepIndex === 0;
      prevBtn.classList.toggle('hidden', isFirst);
      prevBtn.classList.toggle('inline-flex', !isFirst);
      prevBtn.classList.toggle('sm:inline-flex', isFirst);
      prevBtn.classList.toggle('sm:invisible', isFirst);
    }

    const isFinalStep = currentKey === 'contact';
    if (nextBtn) {
      nextBtn.classList.toggle('hidden', isFinalStep);
      nextBtn.classList.toggle('inline-flex', !isFinalStep);
    }
    if (submitBtn) {
      submitBtn.classList.toggle('hidden', !isFinalStep);
      submitBtn.classList.toggle('inline-flex', isFinalStep);
    }

    if (isFinalStep) {
      populateSummary();
    }
  }

  function getMotionObjSummaryText() {
    const arr = Array.from(state.objectifs);
    const precision = (document.getElementById('objectif-precision')?.value || '').trim();
    state.objectifPrecision = precision;
    if (arr.length && precision) return `${arr.join(', ')} (${precision})`;
    if (arr.length) return arr.join(', ');
    if (precision) return precision;
    return 'Non spécifié';
  }

  function getStep3SummaryText() {
    const dateVal = (document.getElementById('date-precise')?.value || '').trim();
    state.datePrecise = dateVal;
    if (state.delai && dateVal) return `${state.delai} (Cible : ${dateVal})`;
    if (state.delai) return state.delai;
    if (dateVal) return `Date cible : ${dateVal}`;
    return 'Non spécifié';
  }

  function buildSummaryRows() {
    const rows = [['Service choisi', getServiceLabel()]];
    if (state.selectedPackage) {
      rows.push(['Forfait pressenti', state.selectedPackage]);
    }

    if (state.service === 'motion' || state.service === 'both') {
      rows.push(['Objectif vidéo et diffusion', getMotionObjSummaryText()]);
      rows.push(['Matériel existant', state.materiel || 'Non spécifié']);
    }

    if (state.service === 'web' || state.service === 'both') {
      const sector = (document.getElementById('web-sector')?.value || '').trim();
      state.webSector = sector;
      rows.push(['Secteur d’activité', sector || 'Non spécifié']);

      if (state.webHasSite === 'Oui') {
        const url = (webUrlInput?.value || '').trim();
        state.webExistingUrl = url;
        rows.push(['Site existant', url ? `Oui (${url})` : 'Oui']);
      } else if (state.webHasSite === 'Non') {
        rows.push(['Site existant', 'Non, création complète']);
      }

      rows.push(['Objectif du site web', state.webGoal || 'Non spécifié']);
      rows.push(['Nombre de pages', state.webPages || 'Non spécifié']);
      rows.push(['Contenu prêt', state.webContent || 'Non spécifié']);
    }

    rows.push(['Échéancier souhaité', getStep3SummaryText()]);
    rows.push(['Budget prévu', getActiveBudgetValue() || 'Non spécifié']);
    return rows;
  }

  function populateSummary() {
    const listEl = document.getElementById('dynamic-summary-list');
    const pkgTag = document.getElementById('summary-package-tag');
    if (pkgTag) {
      pkgTag.textContent = state.selectedPackage || getServiceLabel();
    }
    if (!listEl) return;

    listEl.innerHTML = '';
    buildSummaryRows().forEach(([label, value], idx, arr) => {
      const row = document.createElement('div');
      row.className = 'flex flex-col sm:flex-row sm:justify-between gap-1';
      const dt = document.createElement('dt');
      dt.className = 'text-white/60 shrink-0';
      dt.textContent = `${label} :`;
      const dd = document.createElement('dd');
      dd.className = idx === arr.length - 1 ? 'font-medium text-signal-amber sm:text-right' : 'font-medium text-white sm:text-right';
      dd.textContent = value;
      row.appendChild(dt);
      row.appendChild(dd);
      listEl.appendChild(row);
    });
  }

  function validateCurrentStep() {
    const currentKey = getCurrentStepKey();

    if (currentKey === 'service') {
      if (!state.service) {
        showError('Veuillez choisir le service dont vous avez besoin.');
        return false;
      }
    } else if (currentKey === 'motion-obj') {
      const precision = (document.getElementById('objectif-precision')?.value || '').trim();
      if (state.objectifs.size === 0 && !precision) {
        showError('Veuillez sélectionner au moins un objectif ou préciser votre besoin.');
        return false;
      }
    } else if (currentKey === 'motion-mat') {
      if (!state.materiel) {
        showError('Veuillez sélectionner une option concernant votre matériel existant.');
        return false;
      }
    } else if (currentKey === 'web-info') {
      const sector = (document.getElementById('web-sector')?.value || '').trim();
      state.webSector = sector;
      if (!sector) {
        showError('Veuillez indiquer votre secteur d’activité.');
        return false;
      }
      if (!state.webHasSite) {
        showError('Veuillez indiquer si vous avez déjà un site web.');
        return false;
      }
      if (state.webHasSite === 'Oui') {
        const url = (webUrlInput?.value || '').trim();
        state.webExistingUrl = url;
        if (!url) {
          showError('Veuillez entrer l’adresse (URL) de votre site web actuel.');
          return false;
        }
      }
      if (!state.webGoal) {
        showError('Veuillez sélectionner l’objectif principal du site web.');
        return false;
      }
    } else if (currentKey === 'web-scope') {
      if (!state.webPages) {
        showError('Veuillez sélectionner le nombre de pages souhaité.');
        return false;
      }
      if (!state.webContent) {
        showError('Veuillez indiquer si votre contenu est prêt.');
        return false;
      }
    } else if (currentKey === 'timeline') {
      const dateVal = (document.getElementById('date-precise')?.value || '').trim();
      if (!state.delai && !dateVal) {
        showError('Veuillez choisir un échéancier ou indiquer une date souhaitée.');
        return false;
      }
    } else if (currentKey === 'budget') {
      if (!getActiveBudgetValue()) {
        showError('Veuillez sélectionner une fourchette budgétaire prévue.');
        return false;
      }
    } else if (currentKey === 'contact') {
      const name = (document.getElementById('prospect-name')?.value || '').trim();
      const company = (document.getElementById('prospect-company')?.value || '').trim();
      const email = (document.getElementById('prospect-email')?.value || '').trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !company || !email) {
        showError('Veuillez remplir votre nom complet, le nom de votre entreprise et votre courriel.');
        return false;
      }
      if (!emailRegex.test(email)) {
        showError('Veuillez entrer une adresse courriel valide (ex. nom@entreprise.ca).');
        return false;
      }
    }

    showError('');
    return true;
  }

  // Multi-choice bindings (Motion Objective)
  document.querySelectorAll('[data-multi-option]').forEach((card) => {
    card.addEventListener('click', () => {
      const val = card.getAttribute('data-multi-option');
      if (state.objectifs.has(val)) {
        state.objectifs.delete(val);
      } else {
        state.objectifs.add(val);
      }
      syncStep1Cards();
      showError('');
    });
  });

  // Single-choice bindings across all dynamic groups
  document.querySelectorAll('[data-single-group]').forEach((groupEl) => {
    const groupKey = groupEl.getAttribute('data-single-group');
    const cards = Array.from(groupEl.querySelectorAll('[data-single-option]'));
    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const val = card.getAttribute('data-single-option');
        state[groupKey] = val;
        cards.forEach((c) => c.classList.toggle('is-selected', c === card));
        if (groupKey === 'webHasSite') syncWebConditionalUI();
        if (groupKey === 'service') {
          updatePackageUI();
          syncBudgetGroupUI();
        }
        showError('');
      });
    });
  });

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (validateCurrentStep()) {
        renderStep(state.currentStepIndex + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      renderStep(state.currentStepIndex - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (qualifForm) {
    qualifForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateCurrentStep()) return;

      const name = document.getElementById('prospect-name').value.trim();
      const company = document.getElementById('prospect-company').value.trim();
      const email = document.getElementById('prospect-email').value.trim();
      const phone = document.getElementById('prospect-phone').value.trim();

      document.getElementById('confirm-prospect-name').textContent = name.split(' ')[0];
      document.getElementById('confirm-prospect-company').textContent = company;
      document.getElementById('confirm-prospect-email').textContent = email;

      const recapEl = document.getElementById('confirm-recap-content');
      if (recapEl) {
        const rows = [
          ...buildSummaryRows(),
          ['Contact', `${name}, ${company}${phone ? ` (${phone})` : ''}`]
        ];

        recapEl.innerHTML = '';
        rows.forEach(([label, value]) => {
          const row = document.createElement('div');
          row.className = 'flex flex-col sm:flex-row sm:justify-between gap-1 py-1.5 border-b border-white/10 last:border-0';
          const dt = document.createElement('span');
          dt.className = 'text-white/55 shrink-0';
          dt.textContent = `${label} :`;
          const dd = document.createElement('strong');
          dd.className = 'font-medium text-white sm:text-right';
          dd.textContent = value;
          row.appendChild(dt);
          row.appendChild(dd);
          recapEl.appendChild(row);
        });
      }

      state.submitted = true;
      renderStep(getVisibleStepKeys().length - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Reset form for a fresh request
  const resetQualifBtn = document.getElementById('reset-qualif-btn');
  if (resetQualifBtn) {
    resetQualifBtn.addEventListener('click', () => {
      state.submitted = false;
      state.currentStepIndex = 0;
      state.service = '';
      state.selectedPackage = '';
      state.objectifs.clear();
      state.objectifPrecision = '';
      state.materiel = '';
      state.webSector = '';
      state.webHasSite = '';
      state.webExistingUrl = '';
      state.webGoal = '';
      state.webPages = '';
      state.webContent = '';
      state.delai = '';
      state.datePrecise = '';
      state.budgetMotion = '';
      state.budgetWeb = '';
      state.budgetBoth = '';
      syncStep1Cards();
      syncWebConditionalUI();
      updatePackageUI();
      document.querySelectorAll('[data-single-option]').forEach((c) => c.classList.remove('is-selected'));
      qualifForm?.reset();
      renderStep(0);
    });
  }

  /* ------------------------------------------------------------------------
     8. VIEW SWITCHING & URL HASH ROUTING (#soumission <-> Landing Page)
     ------------------------------------------------------------------------ */
  function openQualificationView(packageName = '', preselectedService = '') {
    if (!landingView || !qualificationView) return;
    if (packageName) {
      applyPackagePreselection(packageName);
    } else if (preselectedService) {
      state.service = preselectedService;
      syncSingleGroupUI('service');
      updatePackageUI();
      syncBudgetGroupUI();
    }
    landingView.classList.add('hidden');
    qualificationView.classList.remove('hidden');
    qualificationView.classList.add('flex');

    if (window.location.hash !== '#soumission') {
      history.pushState(null, '', '#soumission');
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    triggerLogoEntrance(qualificationView);
    renderStep(state.currentStepIndex);
  }

  function closeQualificationView() {
    if (!landingView || !qualificationView) return;
    qualificationView.classList.add('hidden');
    qualificationView.classList.remove('flex');
    landingView.classList.remove('hidden');

    if (window.location.hash === '#soumission') {
      history.pushState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    triggerLogoWave(brandWords[0]);
  }

  document.querySelectorAll('[data-open-qualif]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pkg = btn.getAttribute('data-open-qualif') || '';
      openQualificationView(pkg, '');
    });
  });

  document.querySelectorAll('[data-open-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const srv = btn.getAttribute('data-open-service') || 'web';
      state.selectedPackage = '';
      state.currentStepIndex = 0;
      openQualificationView('', srv);
    });
  });

  document.querySelectorAll('[data-close-qualif]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeQualificationView();
    });
  });

  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#soumission') {
      if (!qualificationViewIsOpen()) openQualificationView();
    } else if (qualificationViewIsOpen()) {
      closeQualificationView();
    }
  });

  // Escape key closes modal or returns from qualification view
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (showreelModal && !showreelModal.classList.contains('hidden')) {
        closeShowreelModal();
      }
    }
  });

  // Check initial hash on page load
  if (window.location.hash === '#soumission') {
    openQualificationView();
  }
});
