/* ==========================================================================
   Seif & Romysa Wedding Invitation — Interactive Logic
   ========================================================================== */

(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. Bilingual Copy Dictionary (EN Default + AR Toggle)
  // --------------------------------------------------------------------------
  const I18N = {
    en: {
      pageTitle: 'Seif & Romysa | January 7, 2027',
      langToggle: 'عربي',
      musicOn: 'Music On',
      musicOff: 'Music',
      autoScrollOn: 'Scrolling',
      autoScrollOff: 'Auto Scroll',
      monogramDate: '07 · 01 · 2027',
      doorTap: 'Tap to open',
      doorHop1: 'Almost!',
      doorHop2: 'One more tap!',
      coupleNames: 'Seif & Romysa',
      heroDate: 'January 7, 2027',
      scrollHint: 'Scroll to dance with us',
      danceCaption: 'Salsa with scroll',
      salsaMoves: [
        'Salsa · Basic Hold',
        'Salsa · Open Break',
        'Salsa · Under-Arm Spin',
        'Salsa · Cross-Body Lead',
        'Salsa · Shine & Sway',
        'Salsa · Open Break',
        'Salsa · Double Spin',
        'Salsa · Close Hold',
        'Salsa · Finale Dip'
      ],
      welcomeTitle: 'Welcome to our wedding',
      welcomeBody:
        "We can't wait to celebrate this magical day with you, surrounded by those we love.",
      countdownTitle: 'Countdown',
      cdDays: 'Days',
      cdHours: 'Hours',
      cdMinutes: 'Minutes',
      formalFamilies: 'Together with their families',
      groomName: 'Seif',
      andWord: 'and',
      brideName: 'Romysa',
      formalInvite: 'invite you to celebrate their marriage',
      fullDate: 'Thursday, 7 January 2027',
      memoriesHeading: 'Moments Along the Way',
      memCap1: 'Under the Lights',
      memCap2: 'Meant to Be',
      memCap3: 'Our Engagement',
      memCap4: 'Sweet Celebration',
      memCap5: 'At Ski Hall',
      memCap6: 'Little Adventures',
      venueEyebrow: 'Where we celebrate',
      venueHeading: 'Wedding Celebration',
      venueName: '100 Photo',
      venueAddress: 'In front of Qaroun Club',
      venueTime: 'Thursday, 7 January 2027 · 7:00 PM',
      btnMaps: 'Open in Maps',
      mapsGoogle: 'Google Maps',
      mapsApple: 'Apple Maps',
      btnCalendar: 'Add to Calendar',
      calGoogle: 'Google Calendar',
      calApple: 'Apple / Outlook (.ics)',
      dressTitle: 'Dress Code',
      dressTier: 'Formal Attire',
      dressDetails: 'Suits & Evening Dresses',
      footerClosing: "Can't wait to celebrate with you!"
    },
    ar: {
      pageTitle: 'سيف و روميساء | 7 يناير 2027',
      langToggle: 'EN',
      musicOn: 'الموسيقى تعمل',
      musicOff: 'الموسيقى',
      autoScrollOn: 'جاري التمرير',
      autoScrollOff: 'تمرير تلقائي',
      monogramDate: '07 · 01 · 2027',
      doorTap: 'اضغط لفتح الدعوة',
      doorHop1: 'قربت!',
      doorHop2: 'كمان ضغطة!',
      coupleNames: 'سيف و روميساء',
      heroDate: '7 يناير 2027',
      scrollHint: 'انزل لتكمل الرقصة معنا',
      danceCaption: 'رقصة السالسا مع حركتك',
      salsaMoves: [
        'سالسا · البداية',
        'سالسا · انطلاقة مرحة',
        'سالسا · لفة ساحرة',
        'سالسا · خطوة جانبية',
        'سالسا · إيقاع وتمايل',
        'سالسا · انطلاقة تانية',
        'سالسا · لفة مزدوجة',
        'سالسا · خطوة قريبة',
        'سالسا · ختام رومانسي'
      ],
      welcomeTitle: 'أهلاً بكم في حفل زفافنا',
      welcomeBody:
        'ننتظر بشوق الاحتفال بهذا اليوم الساحر معكم، وسط من نحب.',
      countdownTitle: 'العد التنازلي',
      cdDays: 'أيام',
      cdHours: 'ساعات',
      cdMinutes: 'دقائق',
      formalFamilies: 'مع عائلتيهما',
      groomName: 'سيف',
      andWord: 'و',
      brideName: 'روميساء',
      formalInvite: 'يتشرفان بدعوتكم للاحتفال بزفافهما',
      fullDate: 'الخميس، 7 يناير 2027',
      memoriesHeading: 'ذكرياتنا معاً',
      memCap1: 'تحت الأضواء',
      memCap2: 'أجمل صدفة',
      memCap3: 'خطوبتنا',
      memCap4: 'احتفال دافئ',
      memCap5: 'في مدينة الثلج',
      memCap6: 'مشاويرنا اللطيفة',
      venueEyebrow: 'مكان الاحتفال',
      venueHeading: 'حفل الزفاف',
      venueName: 'قاعة 100 Photo',
      venueAddress: 'أمام نادي قارون',
      venueTime: 'الخميس، 7 يناير 2027 · الساعة 7:00 مساءً',
      btnMaps: 'فتح على الخريطة',
      mapsGoogle: 'خرائط جوجل',
      mapsApple: 'خرائط أبل',
      btnCalendar: 'إضافة إلى التقويم',
      calGoogle: 'تقويم جوجل',
      calApple: 'أبل / أوتلوك (.ics)',
      dressTitle: 'كود اللبس',
      dressTier: 'إطلالة رسمية أنيقة',
      dressDetails: 'بدلة وفستان',
      footerClosing: 'في انتظاركم لمشاركتنا فرحتنا!'
    }
  };

  let currentLang = 'en';
  let doorStage = 0; // 0 = initial, 1 = hopped away, 2 = back at center, 3 = opened
  let isMusicPlaying = false;

  // Elements
  const body = document.body;
  const doorsOverlay = document.getElementById('doors-overlay');
  const doorOpenBtn = document.getElementById('door-open-btn');
  const doorOpenLabel = document.getElementById('door-open-label');
  const doorBtnStage = document.getElementById('door-btn-stage');
  const invitationMain = document.getElementById('invitation-main');
  const danceCompanion = document.getElementById('dance-companion');
  const langToggleBtn = document.getElementById('lang-toggle-btn');
  const langBtnLabel = document.getElementById('lang-btn-label');
  const bgMusic = document.getElementById('bg-music');
  const doorSfx = document.getElementById('door-sfx');
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const musicBtnLabel = document.getElementById('music-btn-label');
  const autoScrollToggleBtn = document.getElementById('autoscroll-toggle-btn');
  const autoScrollBtnLabel = document.getElementById('autoscroll-btn-label');
  let userPausedMusic = false;
  let isAutoScrolling = false;
  let autoScrollY = 0;
  let lastFrameTime = 0;
  let autoScrollStartTimer = null;

  // --------------------------------------------------------------------------
  // 2. Language Switcher
  // --------------------------------------------------------------------------
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.pageTitle;
    langBtnLabel.textContent = dict.langToggle;
    if (musicToggleBtn) {
      musicToggleBtn.setAttribute('aria-label', lang === 'ar' ? 'تشغيل أو إيقاف الموسيقى' : 'Toggle background music');
    }
    if (langToggleBtn) {
      langToggleBtn.setAttribute('aria-label', lang === 'ar' ? 'تغيير اللغة إلى الإنجليزية' : 'Switch language');
    }
    if (danceCompanion) {
      danceCompanion.setAttribute('aria-label', lang === 'ar' ? 'رقصة العريس والعروسة' : 'Dancing Bride and Groom animation');
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    updateDoorButtonText();
    updateMusicUI();
    updateAutoScrollUI();
  }

  function updateDoorButtonText() {
    const dict = I18N[currentLang];
    if (doorStage === 0) doorOpenLabel.textContent = dict.doorTap;
    else if (doorStage === 1) doorOpenLabel.textContent = dict.doorHop1;
    else if (doorStage === 2) doorOpenLabel.textContent = dict.doorHop2;
  }

  langToggleBtn.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'ar' : 'en');
  });

  // --------------------------------------------------------------------------
  // 3. Background Music Control
  // --------------------------------------------------------------------------
  function updateMusicUI() {
    const dict = I18N[currentLang];
    musicToggleBtn.classList.toggle('is-playing', isMusicPlaying);
    musicToggleBtn.setAttribute('aria-pressed', String(isMusicPlaying));
    musicBtnLabel.textContent = isMusicPlaying ? dict.musicOn : dict.musicOff;
  }

  function rampVolume(audioEl, fromVol, toVol, durationMs, onDone) {
    if (!audioEl) return;
    const startTime = performance.now();
    audioEl.volume = fromVol;
    function tick(now) {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = t * t * (3 - 2 * t);
      audioEl.volume = Math.max(0, Math.min(1, fromVol + (toVol - fromVol) * eased));
      if (t < 1) {
        requestAnimationFrame(tick);
      } else if (onDone) {
        onDone();
      }
    }
    requestAnimationFrame(tick);
  }

  function playDoorSequenceAudio() {
    // Play heavy wooden door creak sound effect and fade it smoothly out as doors finish opening (at ~2.4s)
    if (doorSfx) {
      doorSfx.currentTime = 0;
      doorSfx.volume = 0.82;
      doorSfx.play().catch(() => {});

      setTimeout(() => {
        rampVolume(doorSfx, doorSfx.volume, 0, 850, () => {
          doorSfx.pause();
          doorSfx.currentTime = 0;
        });
      }, 1550);
    }

    // Capture user gesture immediately for bgMusic, keeping volume at 0 until doors near open, then cross-fade in
    if (bgMusic && !userPausedMusic) {
      bgMusic.volume = 0;
      const playPromise = bgMusic.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            isMusicPlaying = true;
            updateMusicUI();
            setTimeout(() => {
              if (isMusicPlaying && !userPausedMusic) {
                rampVolume(bgMusic, 0, 0.55, 1300);
              }
            }, 1450);
          })
          .catch(() => {
            isMusicPlaying = false;
            updateMusicUI();
          });
      }
    }
  }

  musicToggleBtn.addEventListener('click', () => {
    if (isMusicPlaying) {
      userPausedMusic = true;
      bgMusic.pause();
      isMusicPlaying = false;
      updateMusicUI();
    } else {
      userPausedMusic = false;
      bgMusic.volume = 0.55;
      bgMusic
        .play()
        .then(() => {
          isMusicPlaying = true;
          updateMusicUI();
        })
        .catch(() => {});
    }
  });

  // --------------------------------------------------------------------------
  // 3b. Gentle Automatic Scroll-Down Tour
  // --------------------------------------------------------------------------
  function updateAutoScrollUI() {
    if (!autoScrollToggleBtn || !autoScrollBtnLabel) return;
    const dict = I18N[currentLang];
    autoScrollToggleBtn.classList.toggle('is-auto-scrolling', isAutoScrolling);
    autoScrollToggleBtn.setAttribute('aria-pressed', String(isAutoScrolling));
    autoScrollBtnLabel.textContent = isAutoScrolling ? dict.autoScrollOn : dict.autoScrollOff;
  }

  function startAutoScroll() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    if (window.scrollY >= maxScroll - 2) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      autoScrollY = 0;
    } else {
      autoScrollY = window.scrollY;
    }
    isAutoScrolling = true;
    lastFrameTime = 0;
    updateAutoScrollUI();
  }

  function stopAutoScroll() {
    if (autoScrollStartTimer) {
      clearTimeout(autoScrollStartTimer);
      autoScrollStartTimer = null;
    }
    if (!isAutoScrolling) return;
    isAutoScrolling = false;
    updateAutoScrollUI();
  }

  if (autoScrollToggleBtn) {
    autoScrollToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isAutoScrolling) {
        stopAutoScroll();
      } else {
        startAutoScroll();
      }
    });
  }

  // Pause automatically the instant the guest manually scrolls, drags, or presses scroll keys
  window.addEventListener('wheel', stopAutoScroll, { passive: true });
  window.addEventListener('touchstart', stopAutoScroll, { passive: true });
  window.addEventListener('keydown', (e) => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Space', 'Home', 'End'].includes(e.code)) {
      stopAutoScroll();
    }
  });

  // --------------------------------------------------------------------------
  // 4. Playful 3-Click Door Opening Sequence + Button Tap Sound Effects
  // --------------------------------------------------------------------------
  let audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx) {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioContextCtor) {
        audioCtx = new AudioContextCtor();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(ctx, { freq, endFreq, type = 'sine', startOffset = 0, duration = 0.16, peak = 0.18 }) {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playButtonSfx(stage) {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;

      if (stage === 1) {
        // 1st click ("Tap to open" -> "Almost!"): playful bouncy upward hop pop
        playTone(ctx, { freq: 340, endFreq: 690, type: 'sine', duration: 0.14, peak: 0.18 });
        playTone(ctx, { freq: 680, endFreq: 1020, type: 'triangle', startOffset: 0.04, duration: 0.12, peak: 0.08 });
      } else if (stage === 2) {
        // 2nd click ("Almost!" -> "One more tap!"): cheerful double-note sparkle chime
        playTone(ctx, { freq: 523.25, endFreq: 523.25, type: 'triangle', duration: 0.18, peak: 0.16 }); // C5
        playTone(ctx, { freq: 659.25, endFreq: 659.25, type: 'sine', startOffset: 0.075, duration: 0.24, peak: 0.16 }); // E5
        playTone(ctx, { freq: 1046.5, endFreq: 1046.5, type: 'sine', startOffset: 0.075, duration: 0.22, peak: 0.06 }); // C6 shimmer
      } else if (stage === 3) {
        // 3rd click ("One more tap!" -> Doors open): joyful warm chime chord into door creak
        playTone(ctx, { freq: 587.33, endFreq: 587.33, type: 'sine', startOffset: 0.0, duration: 0.35, peak: 0.12 }); // D5
        playTone(ctx, { freq: 783.99, endFreq: 783.99, type: 'triangle', startOffset: 0.06, duration: 0.4, peak: 0.12 }); // G5
        playTone(ctx, { freq: 987.77, endFreq: 987.77, type: 'sine', startOffset: 0.12, duration: 0.48, peak: 0.13 }); // B5
        playTone(ctx, { freq: 1174.66, endFreq: 1174.66, type: 'sine', startOffset: 0.18, duration: 0.55, peak: 0.1 }); // D6
      }
    } catch (_) {
      // Ignore if browser blocks Web Audio
    }
  }

  function spawnSparkles(container) {
    for (let i = 0; i < 8; i += 1) {
      const dot = document.createElement('span');
      dot.className = 'sparkle-pop';
      const angle = (Math.PI * 2 * i) / 8;
      const dist = 28 + Math.random() * 24;
      dot.style.setProperty('--sx', `${Math.cos(angle) * dist}px`);
      dot.style.setProperty('--sy', `${Math.sin(angle) * dist}px`);
      container.appendChild(dot);
      setTimeout(() => dot.remove(), 700);
    }
  }

  function computeSafeHopOffset() {
    const isNarrow = window.innerWidth < 540;
    const hopX = isNarrow ? 72 : 148;
    const hopY = isNarrow ? 26 : -14;
    const dirX = currentLang === 'ar' ? -1 : 1;
    doorOpenBtn.style.setProperty('--hop-x', `${dirX * hopX}px`);
    doorOpenBtn.style.setProperty('--hop-y', `${hopY}px`);
  }

  doorOpenBtn.addEventListener('click', () => {
    if (doorStage === 0) {
      doorStage = 1;
      playButtonSfx(1);
      computeSafeHopOffset();
      doorOpenBtn.classList.add('is-hop-1');
      updateDoorButtonText();
      spawnSparkles(doorBtnStage);
    } else if (doorStage === 1) {
      doorStage = 2;
      playButtonSfx(2);
      doorOpenBtn.classList.remove('is-hop-1');
      doorOpenBtn.classList.add('is-hop-2');
      updateDoorButtonText();
      spawnSparkles(doorBtnStage);
    } else if (doorStage === 2) {
      doorStage = 3;
      playButtonSfx(3);
      doorOpenBtn.classList.remove('is-hop-2');
      doorsOverlay.classList.add('is-opening');
      body.classList.remove('locked');
      invitationMain.classList.add('is-visible');
      if (danceCompanion) danceCompanion.classList.add('is-visible');
      playDoorSequenceAudio();

      setTimeout(() => {
        doorsOverlay.classList.add('is-opened');
        revealInViewSections();
        if (autoScrollToggleBtn) {
          autoScrollToggleBtn.hidden = false;
        }
        autoScrollStartTimer = setTimeout(() => {
          startAutoScroll();
        }, 1200);
      }, 2400);
    }
  });

  // --------------------------------------------------------------------------
  // 5. Live Countdown (Thursday, 7 January 2027 · 7:00 PM Cairo UTC+2)
  // --------------------------------------------------------------------------
  const targetTimestamp = new Date('2027-01-07T19:00:00+02:00').getTime();
  const cdDaysEls = document.querySelectorAll('.js-cd-days');
  const cdHoursEls = document.querySelectorAll('.js-cd-hours');
  const cdMinutesEls = document.querySelectorAll('.js-cd-minutes');

  function updateCountdown() {
    const now = Date.now();
    const diff = Math.max(0, targetTimestamp - now);
    const days = String(Math.floor(diff / (1000 * 60 * 60 * 24)));
    const hours = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0');
    const minutes = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0');

    cdDaysEls.forEach((el) => { el.textContent = days; });
    cdHoursEls.forEach((el) => { el.textContent = hours; });
    cdMinutesEls.forEach((el) => { el.textContent = minutes; });
  }

  updateCountdown();
  setInterval(updateCountdown, 15000);

  // --------------------------------------------------------------------------
  // 6. Scroll-Driven Frameless Illustrated Salsa Choreography (Hero Villa -> Footer)
  // --------------------------------------------------------------------------
  const heroVillaWrap = document.getElementById('hero-villa-wrap');
  const footerEstateWrap = document.getElementById('footer-estate-wrap');
  const salsaFramesEl = document.getElementById('salsa-frames');
  const salsaPoses = Array.from(document.querySelectorAll('.salsa-pose'));
  const garlandDivider = document.getElementById('scroll-garland');
  const sparkles = [
    document.getElementById('sp-1'),
    document.getElementById('sp-2'),
    document.getElementById('sp-3'),
    document.getElementById('sp-4')
  ];

  // 9-beat Salsa choreography using the 6 illustrated gouache poses
  // [poseIndex, mirrorX (1 or -1)]
  const SALSA_SEQUENCE = [
    [0, 1],  // Closed Hold (standing in Hero Villa)
    [1, 1],  // Open Break
    [2, 1],  // Under-Arm Twirl
    [3, 1],  // Cross-Body Promenade
    [4, 1],  // Salsa Shine & Hip Sway
    [1, -1], // Mirrored Open Break
    [2, -1], // Double Spin (mirrored)
    [0, 1],  // Close Hold return
    [5, 1]   // Finale Dip at Footer Estate
  ];

  let targetProgress = 0;
  let currentProgress = 0;
  let lastPoseKey = '';

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp01((x - edge0) / (edge1 - edge0));
    return t * t * (3 - 2 * t);
  }

  function renderDance(p) {
    // 1. Seamless path: starts in center of Hero Villa (p=0), sweeps gracefully down the page, lands in Footer Estate (p=1)
    if (danceCompanion) {
      const viewW = document.documentElement.clientWidth || window.innerWidth;
      const viewH = window.innerHeight;
      const isMobile = viewW <= 768;
      const compW = danceCompanion.offsetWidth || (isMobile ? 112 : 240);
      const compH = danceCompanion.offsetHeight || (isMobile ? 120 : 256);
      const padX = isMobile ? 10 : 18;
      const minX = padX;
      const maxX = Math.max(minX, viewW - compW - padX);
      const centerX = (minX + maxX) * 0.5;
      const baseTop = Math.max(74, viewH - compH - (isMobile ? 8 : 22));
      const liftRange = isMobile
        ? Math.min(18, Math.max(8, viewH * 0.02))
        : Math.min(165, Math.max(55, viewH * 0.21));

      // Anchor 1: Center of the Hero Villa courtyard
      let villaX = centerX;
      let villaY = viewH * 0.45;
      let villaScale = isMobile ? 0.88 : 0.78;
      if (heroVillaWrap) {
        const vr = heroVillaWrap.getBoundingClientRect();
        if (vr.width > 0 && vr.height > 0) {
          villaX = vr.left + vr.width * 0.5 - compW * 0.5;
          villaY = vr.top + vr.height * 0.56 - compH * 0.5;
          villaScale = Math.max(0.62, Math.min(0.95, (vr.width * 0.34) / compW));
        }
      }

      // Main mid-page Salsa dance coordinates
      const danceWave = Math.cos(clamp01((p - 0.1) / 0.78) * Math.PI * 2.2);
      const laneWeight = !isMobile && viewW >= 1024
        ? 0.5 + 0.5 * Math.tanh(danceWave * 3.8)
        : 0.5 + 0.5 * danceWave;
      let danceX = lerp(minX, maxX, laneWeight);
      const floatUp = Math.sin(p * Math.PI * 2.5) * 0.5 + 0.5;
      let danceY = baseTop - floatUp * liftRange;
      let danceScale = 1;

      // Departure from Hero Villa (p: 0 -> 0.14)
      if (p < 0.14) {
        const departT = smoothstep(0.0, 0.14, p);
        danceX = lerp(villaX, danceX, departT);
        danceY = lerp(villaY, danceY, departT);
        danceScale = lerp(villaScale, 1, departT);
      } else if (p > 0.86) {
        // Arrival at Footer Estate center (p: 0.86 -> 1.0)
        const arriveT = smoothstep(0.86, 1.0, p);
        let footerX = centerX;
        let footerY = baseTop - 24;
        if (footerEstateWrap) {
          const fr = footerEstateWrap.getBoundingClientRect();
          if (fr.width > 0 && fr.height > 0) {
            footerX = fr.left + fr.width * 0.5 - compW * 0.5;
            footerY = Math.min(viewH - compH - 12, fr.top + fr.height * 0.48 - compH * 0.5);
          }
        }
        danceX = lerp(danceX, footerX, arriveT);
        danceY = lerp(danceY, footerY, arriveT);
        danceScale = lerp(1, isMobile ? 0.92 : 0.88, arriveT);
      }

      danceCompanion.style.transform = `translate3d(${danceX.toFixed(1)}px, ${danceY.toFixed(1)}px, 0) scale(${danceScale.toFixed(3)})`;
    }

    // 2. Silky-smooth Salsa pose progression & calm fluid rhythm
    const totalBeats = SALSA_SEQUENCE.length - 1;
    const danceProgress = clamp01((p - 0.04) / 0.96);
    const activeBeat = Math.min(totalBeats, Math.round(danceProgress * totalBeats));
    const [activePose, activeFlip] = SALSA_SEQUENCE[activeBeat];
    const poseKey = `${activePose}:${activeFlip}`;

    // Gentle, flowing Salsa sway & step lift (quiet at p=0 inside villa, calm sinusoidal flow while scrolling)
    const motionEnvelope = smoothstep(0.0, 0.08, p) * (1 - smoothstep(0.95, 1.0, p) * 0.65);
    const beatPulse = p * Math.PI * 8;
    const bounceY = -Math.abs(Math.sin(beatPulse)) * 7 * motionEnvelope;
    const hipTilt = Math.sin(beatPulse * 0.5) * 3.2 * motionEnvelope;
    const swayScale = 1 + Math.abs(Math.sin(beatPulse)) * 0.018 * motionEnvelope;

    if (salsaFramesEl) {
      salsaFramesEl.style.transform = `translate3d(0, ${bounceY.toFixed(2)}px, 0) rotate(${hipTilt.toFixed(2)}deg) scale(${swayScale.toFixed(3)})`;
    }

    if (poseKey !== lastPoseKey) {
      lastPoseKey = poseKey;
      salsaPoses.forEach((img, idx) => {
        const isCurrent = idx === activePose;
        img.classList.toggle('is-active', isCurrent);
        if (isCurrent) {
          img.style.transform = `scaleX(${activeFlip})`;
        }
      });
    }

    // Subtle petal drift
    sparkles.forEach((sp, idx) => {
      if (!sp) return;
      const sx = Math.sin(p * Math.PI * 4 + idx * 1.5) * 11 * motionEnvelope;
      const sy = Math.cos(p * Math.PI * 3.5 + idx * 1.2) * 9 * motionEnvelope;
      sp.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
    });

    if (garlandDivider) {
      const tilt = Math.sin(p * Math.PI * 2.5) * 2;
      garlandDivider.style.transform = `rotate(${tilt.toFixed(2)}deg)`;
    }
  }

  function updateScrollTarget() {
    const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetProgress = clamp01(window.scrollY / scrollable);
    revealInViewSections();
  }

  function animateLoop(now) {
    if (isAutoScrolling) {
      if (!lastFrameTime) lastFrameTime = now;
      const dt = Math.min(0.05, Math.max(0, (now - lastFrameTime) / 1000));
      lastFrameTime = now;

      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const speedPxPerSec = window.innerWidth <= 768 ? 82 : 105;
      autoScrollY = Math.min(maxScroll, autoScrollY + speedPxPerSec * dt);

      try {
        window.scrollTo({ top: autoScrollY, behavior: 'instant' });
      } catch (_) {
        window.scrollTo(0, autoScrollY);
      }

      if (autoScrollY >= maxScroll - 1) {
        stopAutoScroll();
      }
    }

    currentProgress += (targetProgress - currentProgress) * 0.065;
    if (Math.abs(targetProgress - currentProgress) < 0.0002) {
      currentProgress = targetProgress;
    }
    renderDance(currentProgress);
    requestAnimationFrame(animateLoop);
  }

  window.addEventListener('scroll', updateScrollTarget, { passive: true });
  window.addEventListener('resize', updateScrollTarget, { passive: true });
  renderDance(0);
  requestAnimationFrame(animateLoop);

  // --------------------------------------------------------------------------
  // 7. Scroll Reveal Observer
  // --------------------------------------------------------------------------
  const revealEls = document.querySelectorAll('.reveal');

  function revealInViewSections() {
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-in');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealInViewSections();
  }

  // --------------------------------------------------------------------------
  // 8. Maps & Calendar Dropdowns + .ics Download
  // --------------------------------------------------------------------------
  const mapsDropdown = document.getElementById('maps-dropdown');
  const calendarDropdown = document.getElementById('calendar-dropdown');
  const gcalLink = document.getElementById('gcal-link');
  const icsBtn = document.getElementById('ics-download-btn');

  // Set Google Calendar URL (7 Jan 2027, 19:00–23:00 Africa/Cairo)
  const gcalParams = new URLSearchParams({
    action: 'TEMPLATE',
    text: "Seif & Romysa's Wedding",
    dates: '20270107T190000/20270107T230000',
    ctz: 'Africa/Cairo',
    location: '100 Photo, In front of Qaroun Club',
    details: 'Join us to celebrate the marriage of Seif & Romysa! Formal Attire (Suits & Evening Dresses).'
  });
  gcalLink.href = `https://calendar.google.com/calendar/render?${gcalParams.toString()}`;

  icsBtn.addEventListener('click', () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Seif and Romysa Wedding//EN',
      'BEGIN:VEVENT',
      'UID:seif-romysa-20270107@wedding',
      'DTSTAMP:20261216T000000Z',
      'DTSTART;TZID=Africa/Cairo:20270107T190000',
      'DTEND;TZID=Africa/Cairo:20270107T230000',
      "SUMMARY:Seif & Romysa's Wedding",
      'LOCATION:100 Photo\\, In front of Qaroun Club',
      'DESCRIPTION:Join us to celebrate the marriage of Seif & Romysa! Dress Code: Formal Attire (Suits & Evening Dresses). Map: https://maps.app.goo.gl/jWfPXGm7iRj3QA6d8',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'seif-romysa-wedding.ics';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    closeDropdowns();
  });

  function closeDropdowns() {
    [mapsDropdown, calendarDropdown].forEach((wrap) => {
      if (!wrap) return;
      wrap.classList.remove('is-open');
      const btn = wrap.querySelector('button');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  [mapsDropdown, calendarDropdown].forEach((wrap) => {
    if (!wrap) return;
    const btn = wrap.querySelector('button');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      stopAutoScroll();
      const willOpen = !wrap.classList.contains('is-open');
      closeDropdowns();
      if (willOpen) {
        wrap.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', closeDropdowns);

  // --------------------------------------------------------------------------
  // 9. Polaroid Memory Lightbox Viewer (Tap to Enlarge on Phone & Desktop)
  // --------------------------------------------------------------------------
  const lightbox = document.getElementById('photo-lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCaption = document.getElementById('lb-caption');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  const memoryCards = Array.from(document.querySelectorAll('.polaroid-card'));
  let activeMemoryIndex = 0;

  function showMemoryAt(idx) {
    stopAutoScroll();
    if (!memoryCards.length || !lightbox || !lbImg || !lbCaption) return;
    activeMemoryIndex = (idx + memoryCards.length) % memoryCards.length;
    const card = memoryCards[activeMemoryIndex];
    const img = card.querySelector('img');
    const cap = card.querySelector('.polaroid-caption');
    if (img) {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
    }
    lbCaption.textContent = cap ? cap.textContent : '';
    lightbox.hidden = false;
  }

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
  }

  memoryCards.forEach((card, idx) => {
    card.addEventListener('click', () => showMemoryAt(idx));
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => showMemoryAt(activeMemoryIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => showMemoryAt(activeMemoryIndex + 1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') showMemoryAt(activeMemoryIndex + (currentLang === 'ar' ? 1 : -1));
    else if (e.key === 'ArrowRight') showMemoryAt(activeMemoryIndex + (currentLang === 'ar' ? -1 : 1));
  });

  // Initialize English copy
  applyLanguage('en');
})();
