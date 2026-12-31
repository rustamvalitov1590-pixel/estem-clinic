/* ==========================================================================
   Estem Dental Clinic - Interactive Script (v3.6 Bilingual RU/KZ + CRO/PPC)
   Adaptive Header, Live Astana Open Status, Procedure Tabs, Draggable BA,
   Quiz, Kinescope Facades, Lazy Map, Accessible Dialogs, Analytics & amoCRM
   ========================================================================== */
(() => {
  'use strict';

  const ANALYTICS_YM_ID = 104660935;
  const LEAD_ENDPOINT = '/amocrm/send_lead.php';
  const IS_KK = (document.documentElement.lang || '').toLowerCase().startsWith('kk');

  const T = IS_KK
    ? {
        openNow: 'Қазір ашық',
        openSub: 'бүгін 20:00-ге дейін · демалыссыз',
        closedNow: 'Өтінімдер 24/7 қабылданады',
        closedSub: 'емхана 10:00-де ашылады',
        doctorsCollapse: 'Дәрігерлер тізімін жинау ↑',
        doctorsExpand: 'Барлық 8 дәрігерді көрсету ↓',
        baCases: [
          {
            before: '/img/hero/case1-before.webp',
            after: '/img/hero/case1-after.webp',
            title: 'E-max керамикалық винирлері · Тіс арасындағы саңылауларды жабу',
            desc: 'Алдыңғы тістердің эстетикасы мен эмальдің табиғи мөлдірлігін артық егеусіз 2 қабылдауда қалпына келтіру.',
          },
          {
            before: '/img/hero/case2-before.webp',
            after: '/img/hero/case2-after.webp',
            title: 'Күлкіні кешенді өзгерту · Bleach әсері',
            desc: '25 жылға дейін қызмет ететін жұқа керамикалық винирлермен тіс пішіні мен түсін үйлестіру.',
          },
        ],
        casePrefix: 'Нәтиже: ',
        videoFallback: 'Estem пациентінің бейнепікірі',
        mapTitle: 'Жол картасы: Estem тіс емханасы, Астана, Р. Қошқарбаев даңғ., 2',
        defaultService: 'Тегін кеңес',
        phoneError: 'Нөмірді +7 (7XX) XXX-XX-XX форматында толық енгізіңіз',
        quizPickOption: 'Жауап нұсқасын таңдаңыз',
        sending: 'Жіберілуде...',
        defaultLeadName: 'Сайттан өтінім',
        defaultFormSource: 'Басты бет (KZ)',
        langLabel: 'Қазақша (KZ)',
        submitSuccess: 'Рақмет! Өтініміңіз қабылданды. Estem координаторы 10 минут ішінде хабарласады.',
        submitError: 'Өтінімді жіберу мүмкін болмады. +7 778 638 06 64 нөміріне қоңырау шалыңыз немесе WhatsApp-қа жазыңыз.',
      }
    : {
        openNow: 'Сейчас открыто',
        openSub: 'сегодня до 20:00 · без выходных',
        closedNow: 'Принимаем заявки 24/7',
        closedSub: 'клиника откроется в 10:00',
        doctorsCollapse: 'Свернуть список врачей ↑',
        doctorsExpand: 'Показать всех 8 врачей ↓',
        baCases: [
          {
            before: '/img/hero/case1-before.webp',
            after: '/img/hero/case1-after.webp',
            title: 'Керамические виниры E-max · Закрытие промежутков',
            desc: 'Полное восстановление эстетики передней группы зубов и естественной прозрачности эмали за 2 визита без боли и лишней обточки.',
          },
          {
            before: '/img/hero/case2-before.webp',
            after: '/img/hero/case2-after.webp',
            title: 'Комплексное преображение улыбки · Bleach-эффект',
            desc: 'Коррекция формы, цвета и выравнивание линии улыбки тонкими цельнокерамическими винирами со сроком службы до 25 лет.',
          },
        ],
        casePrefix: 'Кейс: ',
        videoFallback: 'Видеоотзыв пациента Estem Clinic',
        mapTitle: 'Карта проезда: Estem Dental Clinic, Астана, пр. Ракымжан Кошкарбаев, 2',
        defaultService: 'Бесплатная консультация',
        phoneError: 'Введите номер полностью в формате +7 (7XX) XXX-XX-XX',
        quizPickOption: 'Выберите вариант ответа',
        sending: 'Отправляем...',
        defaultLeadName: 'Заявка с сайта',
        defaultFormSource: 'Главная страница (RU)',
        langLabel: 'Русский (RU)',
        submitSuccess: 'Спасибо! Заявка принята. Координатор Estem свяжется с вами в течение 10 минут.',
        submitError: 'Не удалось отправить заявку. Позвоните нам: +7 778 638 06 64 или напишите в WhatsApp.',
      };

  /* ---------- 1. UTM & Ad Click ID Persistence (Google / Yandex / Meta / 2GIS) ---------- */
  const TRACK_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'yclid', 'fbclid'];
  try {
    const params = new URLSearchParams(window.location.search);
    const found = {};
    let hasAny = false;
    TRACK_KEYS.forEach((k) => { const v = params.get(k); if (v) { found[k] = v; hasAny = true; } });
    if (hasAny) localStorage.setItem('estem_utm', JSON.stringify(found));
  } catch (_) {}
  function getUTMs() {
    try { return JSON.parse(localStorage.getItem('estem_utm') || '{}'); } catch (_) { return {}; }
  }

  /* ---------- 2. Unified Analytics (GTM dataLayer + Yandex Metrika) ---------- */
  function trackEvent(eventName, details = {}) {
    const payload = { event: eventName, lang: IS_KK ? 'kk' : 'ru', ...details };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    if (typeof window.ym === 'function') {
      try { window.ym(ANALYTICS_YM_ID, 'reachGoal', eventName, payload); } catch (_) {}
    }
  }
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (href.startsWith('tel:')) trackEvent('phone_click', { phone: href.replace('tel:', '') });
    else if (href.includes('wa.me/')) trackEvent('whatsapp_click', { location: link.dataset.track || 'site' });
  });

  /* ---------- 3. Live Astana Open Status (10:00 - 20:00 daily) ---------- */
  const statusTextEl = document.getElementById('liveStatusText');
  const statusSubEl = document.getElementById('liveStatusSub');
  const statusDotEl = document.getElementById('liveStatusDot');
  if (statusTextEl && statusSubEl) {
    try {
      const now = new Date();
      const astanaHour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Almaty', hour: '2-digit', hour12: false }).format(now));
      const isOpen = astanaHour >= 10 && astanaHour < 20;
      statusTextEl.textContent = isOpen ? T.openNow : T.closedNow;
      statusSubEl.textContent = isOpen ? T.openSub : T.closedSub;
      if (statusDotEl) statusDotEl.style.background = isOpen ? '#4ADE80' : '#A9D2D3';
    } catch (_) {}
  }

  /* ---------- 4. Adaptive Transparent -> Solid Cream Header + Scroll Parallax ---------- */
  const header = document.getElementById('siteHeader');
  const heroImg = document.querySelector('.hero-backdrop img');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function syncHeaderScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 48);
    if (heroImg && !reduceMotion && window.innerWidth > 900 && y < 1000) {
      heroImg.style.transform = `translate3d(0, ${Math.round(y * 0.14)}px, 0) scale(1.04)`;
    }
  }
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });
  syncHeaderScroll();

  /* ---------- 4b. Smooth Scroll-Triggered Reveal Choreography (Millident Style) ---------- */
  const revealNodes = Array.from(document.querySelectorAll('[data-reveal]'));
  if (revealNodes.length && !reduceMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal-ready');
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    );
    revealNodes.forEach((el) => revealObs.observe(el));
    // Safety fallback so nothing can stay invisible if observer misses a tall element
    setTimeout(() => {
      revealNodes.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.15) el.classList.add('is-revealed');
      });
    }, 850);
  }

  /* ---------- 4c. Floating Back-to-Top & Contact Speed-Dial Dock ---------- */
  const fabTopBtn = document.querySelector('.fab-top');
  const fabToggleBtn = document.getElementById('fabToggleBtn');
  const fabMenu = document.getElementById('fabMenu');
  const fabWrap = document.getElementById('fabContactWrap');

  function setFabOpen(open) {
    if (!fabToggleBtn || !fabMenu) return;
    fabToggleBtn.setAttribute('aria-expanded', String(open));
    fabMenu.hidden = !open;
    if (fabTopBtn) fabTopBtn.style.opacity = open ? '0' : '';
    if (fabTopBtn) fabTopBtn.style.pointerEvents = open ? 'none' : '';
  }

  function syncFabTopVisibility() {
    if (!fabTopBtn) return;
    const show = window.scrollY > 380 && (!fabMenu || fabMenu.hidden);
    fabTopBtn.classList.toggle('is-visible', show);
  }
  if (fabTopBtn) {
    syncFabTopVisibility();
    window.addEventListener('scroll', syncFabTopVisibility, { passive: true });
  }

  document.querySelectorAll('[data-scroll-top]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  if (fabToggleBtn && fabMenu) {
    fabToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = fabMenu.hidden;
      setFabOpen(willOpen);
      if (willOpen) trackEvent('fab_contact_open', {});
    });
    fabMenu.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => setFabOpen(false));
    });
    document.addEventListener('click', (e) => {
      if (!fabMenu.hidden && fabWrap && !fabWrap.contains(e.target)) setFabOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !fabMenu.hidden) {
        setFabOpen(false);
        fabToggleBtn.focus();
      }
    });
  }

  /* ---------- 5. Accessible Live Announcer ---------- */
  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.setAttribute('aria-atomic', 'true');
  announcer.className = 'visually-hidden';
  document.body.appendChild(announcer);
  function announce(msg) {
    announcer.textContent = '';
    setTimeout(() => { announcer.textContent = msg; }, 50);
  }

  /* ---------- 6. Services Mega-Menu (Click + Keyboard + Hover, Zero Conflict) ---------- */
  const megaTrigger = document.getElementById('servicesMenuBtn');
  const megaMenu = document.getElementById('servicesMegaMenu');
  let megaCloseTimer = null;
  let megaHoverOpenedAt = 0;

  function setMegaOpen(open) {
    if (!megaTrigger || !megaMenu) return;
    megaTrigger.setAttribute('aria-expanded', String(open));
    megaMenu.hidden = !open;
    header?.classList.toggle('is-menu-open', open);
  }

  if (megaTrigger && megaMenu) {
    megaTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = megaTrigger.getAttribute('aria-expanded') === 'true';
      if (isOpen && Date.now() - megaHoverOpenedAt < 400) return;
      setMegaOpen(!isOpen);
    });
    const isFine = window.matchMedia('(hover: hover) and (pointer: fine)');
    megaTrigger.addEventListener('mouseenter', () => {
      if (!isFine.matches) return;
      clearTimeout(megaCloseTimer);
      if (megaMenu.hidden) megaHoverOpenedAt = Date.now();
      setMegaOpen(true);
    });
    megaTrigger.addEventListener('mouseleave', () => {
      if (!isFine.matches) return;
      megaCloseTimer = setTimeout(() => setMegaOpen(false), 180);
    });
    megaMenu.addEventListener('mouseenter', () => clearTimeout(megaCloseTimer));
    megaMenu.addEventListener('mouseleave', () => {
      if (!isFine.matches) return;
      megaCloseTimer = setTimeout(() => setMegaOpen(false), 180);
    });
    document.addEventListener('click', (e) => {
      if (!megaMenu.hidden && !megaMenu.contains(e.target) && !megaTrigger.contains(e.target)) setMegaOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !megaMenu.hidden) { setMegaOpen(false); megaTrigger.focus(); }
    });
  }

  /* ---------- 7. Mobile Drawer (Animated Luxury Editorial Sheet + inert) ---------- */
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const mainEl = document.getElementById('main-content');
  const footerEl = document.getElementById('siteFooter');
  let drawerCloseTimer = null;

  function setDrawerOpen(open) {
    if (!mobileDrawer || !burgerBtn) return;
    clearTimeout(drawerCloseTimer);
    burgerBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (mainEl) mainEl.inert = open;
    if (footerEl) footerEl.inert = open;
    if (open) {
      mobileDrawer.hidden = false;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => mobileDrawer.classList.add('is-open'));
      });
      drawerCloseBtn?.focus();
    } else {
      mobileDrawer.classList.remove('is-open');
      if (reduceMotion) {
        mobileDrawer.hidden = true;
      } else {
        drawerCloseTimer = setTimeout(() => { mobileDrawer.hidden = true; }, 320);
      }
      burgerBtn.focus();
    }
  }
  burgerBtn?.addEventListener('click', () => setDrawerOpen(true));
  drawerCloseBtn?.addEventListener('click', () => setDrawerOpen(false));
  mobileDrawer?.addEventListener('click', (e) => { if (e.target.closest('a[href^="#"]')) setDrawerOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mobileDrawer && !mobileDrawer.hidden) setDrawerOpen(false); });

  /* ---------- 8. Interactive Procedure & Price Tabs ---------- */
  const procTabs = Array.from(document.querySelectorAll('.proc-tab'));
  const procPanels = Array.from(document.querySelectorAll('.proc-panel'));

  function selectProcTab(tab, shouldScroll = false) {
    const targetId = tab.getAttribute('aria-controls');
    procTabs.forEach((t) => {
      const active = t === tab;
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
    });
    procPanels.forEach((p) => { p.hidden = p.id !== targetId; });
    if (shouldScroll && window.innerWidth <= 1080) {
      tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
    trackEvent('procedure_tab_select', { tab_id: tab.id, label: tab.textContent.trim() });
  }

  procTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectProcTab(tab, true));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { const next = procTabs[(idx + 1) % procTabs.length]; selectProcTab(next); next.focus(); }
      if (e.key === 'ArrowLeft') { const prev = procTabs[(idx - 1 + procTabs.length) % procTabs.length]; selectProcTab(prev); prev.focus(); }
    });
  });

  document.querySelectorAll('[data-jump-tab]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetTab = document.getElementById(link.dataset.jumpTab);
      if (targetTab) selectProcTab(targetTab);
      setMegaOpen(false);
      if (mobileDrawer && !mobileDrawer.hidden) setDrawerOpen(false);
    });
  });

  // Expand / collapse all 8 real doctors on desktop; always show all 8 in mobile horizontal swipe rail
  const extraDoctorCards = Array.from(document.querySelectorAll('.doctor-card--extra'));
  const toggleAllDoctorsBtn = document.getElementById('toggleAllDoctorsBtn');
  const mobileMq = window.matchMedia('(max-width: 640px)');
  let allDoctorsVisible = false;

  function syncDoctorsVisibility() {
    const show = mobileMq.matches || allDoctorsVisible;
    extraDoctorCards.forEach((card) => { card.hidden = !show; });
    if (toggleAllDoctorsBtn) {
      toggleAllDoctorsBtn.setAttribute('aria-expanded', String(allDoctorsVisible));
      toggleAllDoctorsBtn.textContent = allDoctorsVisible ? T.doctorsCollapse : T.doctorsExpand;
    }
  }

  function setAllDoctorsVisible(show) {
    allDoctorsVisible = show;
    syncDoctorsVisibility();
  }

  syncDoctorsVisibility();
  mobileMq.addEventListener?.('change', syncDoctorsVisibility);

  toggleAllDoctorsBtn?.addEventListener('click', () => setAllDoctorsVisible(!allDoctorsVisible));
  document.querySelectorAll('[data-show-all-doctors]').forEach((link) => {
    link.addEventListener('click', () => {
      setAllDoctorsVisible(true);
      if (mobileDrawer && !mobileDrawer.hidden) setDrawerOpen(false);
    });
  });

  // Specialty filters on /doctors/ and /kz/doctors/
  const docFilterBtns = Array.from(document.querySelectorAll('.doctor-filter-btn'));
  const docFilterCards = Array.from(document.querySelectorAll('.doctors-full-grid .doctor-card'));
  if (docFilterBtns.length && docFilterCards.length) {
    docFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const spec = btn.dataset.docFilter || 'all';
        docFilterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        docFilterCards.forEach((card) => {
          const specs = (card.dataset.spec || '').split(',');
          card.hidden = !(spec === 'all' || specs.includes(spec));
        });
        if (window.innerWidth <= 1080) {
          btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      });
    });
  }

  /* ---------- 9. Interactive Draggable Before/After Spotlight ---------- */
  const baViewport = document.getElementById('baViewport');
  const baRange = document.getElementById('baRange');
  const baBefore = document.getElementById('baBefore');
  const baAfter = document.getElementById('baAfter');
  const baTitle = document.getElementById('baTitle');
  const baDesc = document.getElementById('baDesc');
  const baTabs = Array.from(document.querySelectorAll('.ba-tab'));

  function setBaPos(val) {
    if (!baViewport || !baRange) return;
    const clamped = Math.max(8, Math.min(92, Number(val)));
    baViewport.style.setProperty('--ba-pos', `${clamped}%`);
    baRange.value = String(Math.round(clamped));
  }
  baRange?.addEventListener('input', () => setBaPos(baRange.value));

  baTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const item = T.baCases[Number(tab.dataset.baCase || 0)];
      if (!item || !baBefore || !baAfter) return;
      baBefore.src = item.before;
      baAfter.src = item.after;
      if (baTitle) baTitle.textContent = item.title;
      if (baDesc) baDesc.textContent = item.desc;
      baTabs.forEach((t) => t.setAttribute('aria-pressed', String(t === tab)));
      setBaPos(50);
    });
  });

  /* ---------- 10. Horizontal Track Controls ---------- */
  document.querySelectorAll('[data-scroll-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const track = document.getElementById(btn.dataset.scrollTrack);
      track?.scrollBy({ left: Number(btn.dataset.dir || 1) * 360, behavior: 'smooth' });
    });
  });

  /* ---------- 11. Works Filter + Lightbox <dialog> ---------- */
  const filterBtns = Array.from(document.querySelectorAll('.filter-pill'));
  const workCards = Array.from(document.querySelectorAll('.work-card'));
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      workCards.forEach((card) => { card.hidden = !(cat === 'all' || card.dataset.category === cat); });
      if (window.innerWidth <= 1080) {
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });
  });

  const lightboxDialog = document.getElementById('lightboxDialog');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxBookBtn = document.getElementById('lightboxBookBtn');
  let activeLightboxIdx = 0;

  function renderLightbox(idx) {
    const visible = workCards.filter((c) => !c.hidden);
    if (!visible.length) return;
    activeLightboxIdx = (idx + visible.length) % visible.length;
    const card = visible[activeLightboxIdx];
    const img = card.querySelector('img');
    if (lightboxImg && img) { lightboxImg.src = img.src; lightboxImg.alt = img.alt; }
    const title = card.dataset.title || '';
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxDesc) lightboxDesc.textContent = card.dataset.desc || '';
    if (lightboxCounter) lightboxCounter.textContent = `${activeLightboxIdx + 1} / ${visible.length}`;
    if (lightboxBookBtn) lightboxBookBtn.dataset.context = `${T.casePrefix}${title}`;
  }

  workCards.forEach((card) => {
    card.querySelector('.work-media-btn')?.addEventListener('click', () => {
      const visible = workCards.filter((c) => !c.hidden);
      renderLightbox(Math.max(0, visible.indexOf(card)));
      lightboxDialog?.showModal();
      trackEvent('works_lightbox_open', { case_title: card.dataset.title || '' });
    });
  });
  document.getElementById('lightboxPrev')?.addEventListener('click', () => renderLightbox(activeLightboxIdx - 1));
  document.getElementById('lightboxNext')?.addEventListener('click', () => renderLightbox(activeLightboxIdx + 1));
  lightboxDialog?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') renderLightbox(activeLightboxIdx - 1);
    if (e.key === 'ArrowRight') renderLightbox(activeLightboxIdx + 1);
  });

  /* ---------- 12. Click-to-Play Kinescope Video Dialog ---------- */
  const videoDialog = document.getElementById('videoDialog');
  const videoContainer = document.getElementById('videoPlayerContainer');
  const videoDialogTitle = document.getElementById('videoDialogTitle');
  document.querySelectorAll('.video-facade, [data-open-video]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const embedUrl = btn.dataset.embed || btn.dataset.openVideo;
      const title = btn.dataset.videoTitle || T.videoFallback;
      if (!embedUrl || !videoDialog || !videoContainer) return;
      if (videoDialogTitle) videoDialogTitle.textContent = title;
      videoContainer.innerHTML = '';
      const iframe = document.createElement('iframe');
      iframe.src = embedUrl;
      iframe.title = title;
      iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
      iframe.allowFullscreen = true;
      videoContainer.appendChild(iframe);
      videoDialog.showModal();
      trackEvent('video_review_open', { title });
    });
  });
  videoDialog?.addEventListener('close', () => { if (videoContainer) videoContainer.innerHTML = ''; });

  /* ---------- 13. Lazy Map Facade ---------- */
  document.getElementById('loadMapBtn')?.addEventListener('click', () => {
    const mapBox = document.getElementById('mapBox');
    if (!mapBox) return;
    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.openstreetmap.org/export/embed.html?bbox=71.4545%2C51.1245%2C71.4685%2C51.1320&layer=mapnik&marker=51.128252%2C71.461367';
    iframe.title = T.mapTitle;
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    mapBox.innerHTML = '';
    mapBox.appendChild(iframe);
    trackEvent('map_open', { provider: 'osm' });
  });

  /* ---------- 14. Native <dialog> Close + Booking Context ---------- */
  document.querySelectorAll('dialog.estem-dialog').forEach((dlg) => {
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.querySelectorAll('[data-close-dialog]').forEach((b) => b.addEventListener('click', () => dlg.close()));
  });

  const bookingDialog = document.getElementById('appointmentDialog');
  const bookingContextTag = document.getElementById('bookingContextTag');
  const bookingServiceInput = document.getElementById('bookingService');
  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!bookingDialog) return;
      if (lightboxDialog?.open) lightboxDialog.close();
      if (mobileDrawer && !mobileDrawer.hidden) setDrawerOpen(false);
      const ctx = btn.dataset.context || '';
      if (bookingContextTag && bookingServiceInput) {
        bookingContextTag.hidden = !ctx;
        bookingContextTag.textContent = ctx;
        bookingServiceInput.value = ctx || T.defaultService;
      }
      const st = bookingDialog.querySelector('.form-status');
      if (st) st.hidden = true;
      bookingDialog.showModal();
      trackEvent('booking_modal_open', { context: ctx || T.defaultService });
    });
  });

  /* ---------- 15. Phone Mask & Accessible Validation ---------- */
  function formatKzPhone(raw) {
    let digits = raw.replace(/\D/g, '');
    if (digits.startsWith('8') && digits.length >= 11) digits = '7' + digits.slice(1);
    if (digits.startsWith('7')) digits = digits.slice(1);
    digits = digits.slice(0, 10);
    if (!digits.length) return '';
    let out = '+7';
    if (digits.length > 0) out += ' (' + digits.slice(0, 3);
    if (digits.length >= 3) out += ') ' + digits.slice(3, 6);
    if (digits.length >= 6) out += '-' + digits.slice(6, 8);
    if (digits.length >= 8) out += '-' + digits.slice(8, 10);
    return out;
  }
  function isPhoneValid(val) { const d = val.replace(/\D/g, ''); return d.length === 11 && d.startsWith('7'); }

  document.querySelectorAll('input[type="tel"]').forEach((input) => {
    input.addEventListener('input', () => {
      input.value = formatKzPhone(input.value);
      if (isPhoneValid(input.value)) {
        input.setCustomValidity('');
        input.classList.remove('is-invalid');
        input.setAttribute('aria-invalid', 'false');
      }
    });
    input.addEventListener('blur', () => {
      if (!input.value.trim()) return;
      const ok = isPhoneValid(input.value);
      input.setCustomValidity(ok ? '' : T.phoneError);
      input.classList.toggle('is-invalid', !ok);
      input.setAttribute('aria-invalid', String(!ok));
    });
  });

  /* ---------- 16. Interactive 5-Step Quiz ---------- */
  const quizSteps = Array.from(document.querySelectorAll('.quiz-step'));
  const quizProgress = document.getElementById('quizProgress');
  const quizStepNum = document.getElementById('quizStepNum');
  const quizPrevBtn = document.getElementById('quizPrevBtn');
  const quizNextBtn = document.getElementById('quizNextBtn');
  const quizSubmitBtn = document.getElementById('quizSubmitBtn');
  let quizCurrent = 0;

  function renderQuizStep(idx, moveFocus = false) {
    if (!quizSteps.length) return;
    quizCurrent = Math.max(0, Math.min(idx, quizSteps.length - 1));
    quizSteps.forEach((step, i) => { step.hidden = i !== quizCurrent; });
    if (quizProgress) {
      quizProgress.value = quizCurrent + 1;
      quizProgress.setAttribute('aria-valuenow', String(quizCurrent + 1));
    }
    if (quizStepNum) quizStepNum.textContent = String(quizCurrent + 1);
    if (quizPrevBtn) quizPrevBtn.hidden = quizCurrent === 0;
    const isLast = quizCurrent === quizSteps.length - 1;
    if (quizNextBtn) quizNextBtn.hidden = isLast;
    if (quizSubmitBtn) quizSubmitBtn.hidden = !isLast;
    if (moveFocus) quizSteps[quizCurrent].querySelector('legend')?.focus();
    if (quizCurrent > 0) trackEvent('quiz_step_progress', { step: quizCurrent + 1 });
  }

  quizSteps.forEach((step, idx) => {
    if (idx < quizSteps.length - 1) {
      step.querySelectorAll('input[type="radio"]').forEach((r) => {
        r.addEventListener('change', () => setTimeout(() => renderQuizStep(idx + 1, true), 200));
      });
    }
  });
  quizPrevBtn?.addEventListener('click', () => renderQuizStep(quizCurrent - 1, true));
  quizNextBtn?.addEventListener('click', () => {
    const active = quizSteps[quizCurrent];
    if (!active.querySelector('input[type="radio"]:checked')) {
      announce(T.quizPickOption);
      active.querySelector('input[type="radio"]')?.focus();
      return;
    }
    renderQuizStep(quizCurrent + 1, true);
  });

  /* ---------- 17. Unified Lead Submission ---------- */
  document.querySelectorAll('.lead-form').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const hp = form.querySelector('input[name="website_url"]');
      if (hp && hp.value.trim()) return;
      const tel = form.querySelector('input[type="tel"]');
      if (tel && !isPhoneValid(tel.value)) {
        tel.setCustomValidity(T.phoneError);
        tel.classList.add('is-invalid');
        tel.setAttribute('aria-invalid', 'true');
        tel.focus();
        return;
      }
      const consent = form.querySelector('input[type="checkbox"][required]');
      if (consent && !consent.checked) {
        consent.classList.add('is-invalid');
        consent.setAttribute('aria-invalid', 'true');
        consent.focus();
        return;
      }
      const submitBtn = form.querySelector('button[type="submit"]');
      const statusBox = form.querySelector('.form-status');
      const orig = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = T.sending; }

      const fd = new FormData(form);
      const payload = {
        name: (fd.get('name') || '').toString().trim() || T.defaultLeadName,
        phone: (fd.get('phone') || '').toString().trim(),
        source: form.dataset.source || T.defaultFormSource,
        service: (fd.get('service') || T.defaultService).toString().trim(),
        quiz_answers: [fd.get('q1'), fd.get('q2'), fd.get('q3'), fd.get('q4')].filter(Boolean).join(' | '),
        lang: T.langLabel,
        page_url: window.location.href,
        ...getUTMs(),
      };

      try {
        if (window.location.hostname.endsWith('estem.kz')) {
          const res = await fetch(LEAD_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error('HTTP ' + res.status);
        } else {
          await new Promise((r) => setTimeout(r, 320));
        }
        trackEvent('lead_submit', { form_source: payload.source, service: payload.service });
        if (statusBox) {
          statusBox.className = 'form-status form-status--success';
          statusBox.textContent = T.submitSuccess;
          statusBox.hidden = false;
        }
        form.reset();
      } catch (_) {
        if (statusBox) {
          statusBox.className = 'form-status form-status--error';
          statusBox.textContent = T.submitError;
          statusBox.hidden = false;
        }
      } finally {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = orig; }
      }
    });
  });

  /* ---------- 18. Cookie Notice (revealed after leaving Hero so CTAs stay 100% clear) ---------- */
  const cookieBar = document.getElementById('cookieBar');
  try {
    if (cookieBar && !localStorage.getItem('estem_cookie_ok')) {
      const revealCookieOnScroll = () => {
        if (window.scrollY > 140 && !localStorage.getItem('estem_cookie_ok')) {
          cookieBar.hidden = false;
          window.removeEventListener('scroll', revealCookieOnScroll);
        }
      };
      window.addEventListener('scroll', revealCookieOnScroll, { passive: true });
    }
    document.getElementById('cookieAcceptBtn')?.addEventListener('click', () => {
      localStorage.setItem('estem_cookie_ok', '1');
      cookieBar.hidden = true;
    });
  } catch (_) {}
})();
