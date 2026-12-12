/* ==========================================================================
   Aiswarya Krishna — Portfolio Interactions & Real Screenshot Galleries
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Real App Screenshot Galleries (from assets/) ---------- */
  const APP_SCREENSHOTS = {
    smecim: {
      appName: 'SMECIM',
      framed: false,
      playUrl: 'https://play.google.com/store/apps/details?id=com.smecim.app',
      screens: [
        {
          src: 'assets/careex/WhatsApp%20Image%202026-12-11%20at%206.05.45%20PM.jpeg',
          title: 'Student Dashboard & Courses',
          short: 'Dashboard'
        },
        {
          src: 'assets/careex/WhatsApp%20Image%202026-12-11%20at%206.05.46%20PM%20(1).jpeg',
          title: 'Course Details & Fee Progress',
          short: 'Course Fees'
        },
        {
          src: 'assets/careex/WhatsApp%20Image%202026-12-11%20at%206.05.46%20PM%20(3).jpeg',
          title: 'Installment Schedule Timeline',
          short: 'Installments'
        },
        {
          src: 'assets/careex/WhatsApp%20Image%202026-12-11%20at%206.05.46%20PM%20(2).jpeg',
          title: 'Online Payment History & Receipts',
          short: 'Payments'
        },
        {
          src: 'assets/careex/WhatsApp%20Image%202026-09-18%20at%2011.14.56%20AM.jpeg',
          title: 'UPI Payment Amount Selection',
          short: 'UPI Sheet'
        },
        {
          src: 'assets/careex/WhatsApp%20Image%202026-12-11%20at%206.05.46%20PM.jpeg',
          title: 'Assigned Exams & Schedules',
          short: 'Exams'
        },
        {
          src: 'assets/careex/WhatsApp%20Image%202026-12-11%20at%206.05.45%20PM%20(3).jpeg',
          title: 'Course Content Library',
          short: 'Content'
        },
        {
          src: 'assets/careex/WhatsApp%20Image%202026-12-11%20at%206.05.53%20PM.jpeg',
          title: 'Admission Number Sign-In',
          short: 'Sign In'
        }
      ]
    },
    proset360: {
      appName: 'ProSet360',
      framed: false,
      playUrl: 'https://play.google.com/store/apps/details?id=com.smec.proset360',
      screens: [
        {
          src: 'assets/proset/screens/1000093937.png',
          title: 'Home Dashboard & Quick Actions',
          short: 'Dashboard'
        },
        {
          src: 'assets/proset/screens/1000093910.png',
          title: 'Real-Time Assets & Running Status',
          short: 'Assets'
        },
        {
          src: 'assets/proset/screens/1000093913.png',
          title: 'Asset Specifications & Controls',
          short: 'Asset Info'
        },
        {
          src: 'assets/proset/screens/1000093931.png',
          title: 'Asset Operation Start / Stop Control',
          short: 'Operations'
        },
        {
          src: 'assets/proset/screens/1000093916.png',
          title: 'Operation History & Audit Trail',
          short: 'Op History'
        },
        {
          src: 'assets/proset/screens/1000093928.png',
          title: 'Incident Reporting Form',
          short: 'Report Issue'
        },
        {
          src: 'assets/proset/screens/1000093925.png',
          title: 'Incident History & Follow-Up Tracking',
          short: 'Incidents'
        },
        {
          src: 'assets/proset/screens/1000093922.png',
          title: 'Asset Inspection Selection',
          short: 'Inspections'
        },
        {
          src: 'assets/proset/screens/1000093919.png',
          title: 'Real-Time Alert Notifications',
          short: 'Alerts'
        },
        {
          src: 'assets/proset/screens/1000093907.png',
          title: 'Secure Sign-In Screen',
          short: 'Sign In'
        }
      ]
    },
    erp: {
      appName: 'SMEC ERP',
      framed: false,
      playUrl: 'https://play.google.com/store/apps/details?id=com.lenovo.erp',
      screens: [
        {
          src: 'assets/careex/WhatsApp%20Image%202026-12-11%20at%206.05.44%20PM.jpeg',
          title: 'Home Overview & Quick Actions',
          short: 'Dashboard'
        },
        {
          src: 'assets/erp/WhatsApp%20Image%202026-12-11%20at%206.10.55%20PM%20(1).jpeg',
          title: 'Requests & Holidays Summary',
          short: 'Overview'
        },
        {
          src: 'assets/erp/WhatsApp%20Image%202026-12-11%20at%206.10.53%20PM%20(2).jpeg',
          title: 'Attendance Calendar & Clock-In',
          short: 'Clock-In'
        },
        {
          src: 'assets/erp/WhatsApp%20Image%202026-12-11%20at%206.10.54%20PM.jpeg',
          title: 'Daily Timesheet Details',
          short: 'Timesheet'
        },
        {
          src: 'assets/erp/WhatsApp%20Image%202026-12-11%20at%206.10.53%20PM%20(1).jpeg',
          title: 'Task Entry & Hours Logging',
          short: 'New Task'
        },
        {
          src: 'assets/erp/WhatsApp%20Image%202026-12-11%20at%206.10.54%20PM%20(1).jpeg',
          title: 'Allocated Material Requests',
          short: 'Materials'
        },
        {
          src: 'assets/erp/WhatsApp%20Image%202026-12-11%20at%206.10.54%20PM%20(2).jpeg',
          title: 'Material, Tool & Purchase Form',
          short: 'New Request'
        },
        {
          src: 'assets/erp/WhatsApp%20Image%202026-12-11%20at%206.10.55%20PM.jpeg',
          title: 'Apply Leave Workflow',
          short: 'Apply Leave'
        }
      ]
    },
    cxgate: {
      appName: 'CX-Gate',
      framed: false,
      playUrl: null,
      screens: [
        {
          src: 'assets/cxgate/WhatsApp%20Image%202026-12-12%20at%202.28.26%20PM%20(3).jpeg',
          title: 'Company Workflow Hub Dashboard',
          short: 'Dashboard'
        },
        {
          src: 'assets/cxgate/WhatsApp%20Image%202026-12-12%20at%202.28.24%20PM%20(1).jpeg',
          title: 'Shipment Workflow & Approval Tracking',
          short: 'Shipments'
        },
        {
          src: 'assets/cxgate/WhatsApp%20Image%202026-12-12%20at%202.28.26%20PM%20(1).jpeg',
          title: 'End-to-End Document Flow Pipeline',
          short: 'Doc Flow'
        },
        {
          src: 'assets/cxgate/WhatsApp%20Image%202026-12-12%20at%202.28.25%20PM.jpeg',
          title: 'Shipment Documents & Multi-Party Status',
          short: 'Documents'
        },
        {
          src: 'assets/cxgate/WhatsApp%20Image%202026-12-12%20at%202.28.27%20PM.jpeg',
          title: 'Bill of Lading & Customs Verification',
          short: 'Customs'
        },
        {
          src: 'assets/cxgate/WhatsApp%20Image%202026-12-12%20at%202.28.25%20PM%20(2).jpeg',
          title: 'Interactive A4 Commercial Invoice Editor',
          short: 'Invoice'
        },
        {
          src: 'assets/cxgate/WhatsApp%20Image%202026-12-12%20at%202.28.25%20PM%20(1).jpeg',
          title: 'Dynamic Document Form & Autofill Keys',
          short: 'Doc Form'
        },
        {
          src: 'assets/cxgate/WhatsApp%20Image%202026-12-12%20at%202.28.26%20PM.jpeg',
          title: 'HSN Finder & GST / Duty Rate Lookup',
          short: 'HSN Finder'
        },
        {
          src: 'assets/cxgate/WhatsApp%20Image%202026-12-12%20at%202.28.27%20PM%20(1).jpeg',
          title: 'HSN Master — Chapters Management',
          short: 'HSN Master'
        },
        {
          src: 'assets/cxgate/WhatsApp%20Image%202026-12-12%20at%202.28.27%20PM%20(2).jpeg',
          title: 'HSN Master — Subheadings & Tariffs',
          short: 'Subheadings'
        }
      ]
    }
  };

  /* ---------- Fallback Card Preview for Apps Without Local Screenshots ---------- */
  const APP_PREVIEWS = {
    erp: {
      badge: 'Google Play · Live',
      name: 'SMEC ERP',
      pkg: 'com.lenovo.erp',
      monogram: 'ER',
      color: 'slate',
      desc: 'All-in-one enterprise resource management app streamlining attendance, leave approvals, timesheets, tasks, and assets.',
      url: 'https://play.google.com/store/apps/details?id=com.lenovo.erp',
      cards: [
        { label: 'Workforce & Leave', value: 'Clock-In / Out & Approvals', meta: 'Employee profiles & attendance' },
        { label: 'Daily Productivity', value: 'Timesheets & Tasks', meta: 'Pending & completed tracking' },
        { label: 'Release', value: 'Google Play Production', meta: 'Secure login & optimized UI' }
      ]
    }
  };

  /* ---------- Detailed Project Specs for Modal ---------- */
  const PROJECT_DETAILS = {
    smecim: {
      badge: 'Live on Google Play · SMEC Technologies',
      title: 'SMECIM — Campus Student Services App',
      pkg: 'com.smecim.app',
      galleryKey: 'smecim',
      overview: 'SMECIM is the official student companion application for SMEC Institute of Management campus services. Built for reliability across student workflows, it brings together admission-number sign-in, course-wise installment tracking, secure UPI fee payments, camera-proctored online exams, and published exam results.',
      features: [
        'Admission-number authentication workflow with unified student profile and campus dashboard.',
        'Course-wise installment progress tracking and secure UPI checkout supporting Google Pay, PhonePe, Paytm, BHIM, and UPI QR scanning.',
        'In-app examination module with live camera monitoring for remote invigilation and structured paper submission.',
        'Published results history with post-release answer review and encrypted data transit.'
      ],
      tags: ['Flutter', 'Dart', 'Android', 'RESTful APIs', 'UPI Payments', 'Camera Proctoring', 'Google Play Console'],
      playUrl: 'https://play.google.com/store/apps/details?id=com.smecim.app'
    },
    proset360: {
      badge: 'Live on Google Play · SMEC Technologies',
      title: 'ProSet360 — Asset & Facility Operations Platform',
      pkg: 'com.smec.proset360',
      galleryKey: 'proset360',
      overview: 'ProSet360 empowers operations managers to monitor industrial assets in real time, start/stop operations with audit trails, report incidents with follow-up alerts, and run compliance inspections from mobile devices.',
      features: [
        'Real-time asset status synchronization with make/model specifications, visual identification, and live running indicators.',
        'One-tap start and stop operational controls backed by complete operator assignment and audit history.',
        'End-to-end incident reporting with detailed descriptions, follow-up tracking, and instant alert notifications.',
        'Customizable asset inspection workflows with searchable asset selection and scheduled compliance checklists.'
      ],
      tags: ['Flutter', 'Dart', 'Real-Time Sync', 'REST APIs', 'Notifications', 'Clean Architecture', 'Play Store'],
      playUrl: 'https://play.google.com/store/apps/details?id=com.smec.proset360'
    },
    erp: {
      badge: 'Live on Google Play · SMEC Technologies',
      title: 'SMEC ERP — Enterprise Resource Management',
      pkg: 'com.lenovo.erp',
      galleryKey: 'erp',
      overview: 'SMEC ERP is an all-in-one enterprise management mobile application designed to streamline daily company operations across attendance clock-in, leave workflows, timesheets, daily tasks, and material/tool/purchase requests.',
      features: [
        'Executive overview dashboard summarizing leaves, holidays, material requests, purchase requests, and quick actions (Leave, Task, Calendar, Material, Travel, Bill).',
        'Attendance calendar with biometric-confirmed clock-in/clock-out and daily timesheet entries.',
        'Structured task logging (task type, sub-task, start/end time, hours, completion) and half-day/full-day leave applications.',
        'Material, tool, and purchase requisition forms with job number, vessel/customer, vendor, and allocation status tracking.'
      ],
      tags: ['Flutter', 'Dart', 'Android', 'ERP Workflows', 'Material Requests', 'Timesheets & Leave', 'Google Play Console'],
      playUrl: 'https://play.google.com/store/apps/details?id=com.lenovo.erp'
    },
    servnet: {
      badge: 'In Progress · Mobile Application',
      title: 'SERVNET — Mobile Application (In Progress)',
      pkg: 'Flutter · Pre-Release Development',
      galleryKey: null,
      overview: 'SERVNET is one of two new cross-platform mobile applications currently under active development, expanding my portfolio to 5 mobile apps alongside 3 live releases on Google Play.',
      features: [
        'Engineered in Flutter & Dart using clean, modular architecture for long-term scalability.',
        'Integrated with RESTful APIs, structured authentication workflows, and asynchronous data handling.',
        'Undergoing active feature development, UI refinement, and QA testing ahead of Google Play release.'
      ],
      tags: ['Flutter', 'Dart', 'Android', 'RESTful APIs', 'Clean Architecture', 'In Progress'],
      playUrl: null
    },
    cxgate: {
      badge: 'Google Play · Export & Customs Platform',
      title: 'CX-Gate — Export, Shipping & Customs Workflow App',
      pkg: 'Google Play Release · Flutter & Dart',
      galleryKey: 'cxgate',
      overview: 'CX-Gate is a company workflow platform connecting exporters, shipping companies, and customs authorities in one workspace — streamlining shipment tracking, A4 commercial document editing, multi-stage approvals, and HSN tariff lookup.',
      features: [
        'Role-based Company Workflow Hub coordinating Exporter, Shipping Company, and Customs Authority stages.',
        'End-to-end Shipment Workflow & Document Flow pipeline tracking Commercial Invoice, Packing List, Bill of Lading, and Bill of Entry approvals.',
        'Interactive tap-to-edit A4 document templates with dynamic autofill form keys and live preview.',
        'Built-in HSN Finder and HSN Master module for Chapters, Headings, Subheadings, and GST/customs duty lookup.'
      ],
      tags: ['Flutter', 'Dart', 'Android', 'Customs Workflow', 'Document Editor', 'HSN Master', 'Google Play'],
      playUrl: null
    },
    kioskweb: {
      badge: 'TV Display · Kiosk Web Application',
      title: 'KIOSK WEB — Client TV Screen Display App',
      pkg: 'Large-Screen TV Display for Company Clients',
      galleryKey: null,
      overview: 'KIOSK WEB is a dedicated TV screen display application built for company clients, delivering clean large-format presentation, real-time data updates, and uninterrupted display reliability for client offices, lobbies, and operational screens.',
      features: [
        'Large-screen TV-optimized typography, contrast, and layout crafted for effortless readability across a room.',
        'Real-time backend API synchronization keeping client information and visual content automatically up to date.',
        'Engineered for stable, continuous unattended kiosk playback on company client TV displays.'
      ],
      tags: ['TV Display UI', 'Kiosk Web', 'HTML5 / CSS3', 'REST APIs', 'Client Signage'],
      playUrl: null
    },
    iot: {
      badge: 'R&D Engineering · SMEC Automation',
      title: 'ESP8266 IoT Mobile Device Controller',
      pkg: 'Embedded Hardware + Flutter Integration',
      galleryKey: null,
      overview: 'Engineered mobile applications in the SMEC Technologies R&D Department that pair directly with ESP8266 embedded Wi-Fi modules to provide reliable remote monitoring and hardware control from smartphones.',
      features: [
        'Direct Wi-Fi communication layer between Flutter mobile interfaces and ESP8266 microcontrollers.',
        'Real-time telemetry exchange, device state synchronization, and responsive remote command execution.',
        'Asynchronous error handling, reconnection resilience, and clean diagnostic UI for field operators.'
      ],
      tags: ['Flutter', 'Dart', 'ESP8266', 'Wi-Fi Communication', 'Real-Time Telemetry', 'Remote Control'],
      playUrl: null
    },
    ecommerce: {
      badge: 'Freelance · Full-Stack Web & Mobile',
      title: 'E-Commerce & Custom Client Web Platforms',
      pkg: 'Mobile, Python & MySQL Solutions',
      galleryKey: null,
      overview: 'Delivered collaborative freelance e-commerce applications and custom websites for businesses and final-year engineering projects, spanning frontend interfaces, mobile workflows, API integration, and relational database design.',
      features: [
        'E-commerce product catalogs, user workflows, responsive interfaces, and REST API integrations.',
        'Custom web applications engineered using Python, Django/Flask, MySQL, HTML5, CSS3, and Bootstrap.',
        'Full delivery ownership across requirement analysis, debugging, testing, and deadline-driven client collaboration.'
      ],
      tags: ['Python', 'Django', 'Flask', 'MySQL', 'HTML5', 'CSS3', 'Bootstrap', 'Mobile & APIs'],
      playUrl: null
    }
  };

  /* ---------- Theme Toggle ---------- */
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('ak-theme', next);
    });
  }

  /* ---------- Header Scroll State & Mobile Menu ---------- */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Active Navigation Scroll Spy ---------- */
  const navLinks = Array.from(document.querySelectorAll('.nav-desktop .nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ---------- Full-Screen Screenshot Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxApp = document.getElementById('lightbox-app');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let lightboxState = { key: null, index: 0 };
  let lightboxLastFocus = null;

  function renderLightbox() {
    const gallery = APP_SCREENSHOTS[lightboxState.key];
    if (!gallery) return;
    const total = gallery.screens.length;
    const idx = ((lightboxState.index % total) + total) % total;
    lightboxState.index = idx;
    const screen = gallery.screens[idx];

    lightboxApp.textContent = gallery.appName;
    lightboxTitle.textContent = screen.title;
    lightboxCounter.textContent = `${idx + 1} / ${total}`;
    lightboxImg.src = screen.src;
    lightboxImg.alt = `${gallery.appName} — ${screen.title}`;
  }

  function openLightbox(appKey, index) {
    if (!APP_SCREENSHOTS[appKey] || !lightbox) return;
    lightboxLastFocus = document.activeElement;
    lightboxState = { key: appKey, index: Number(index) || 0 };
    renderLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    const modalEl = document.getElementById('project-modal');
    if (!modalEl || modalEl.hidden) {
      document.body.style.overflow = '';
    }
    if (lightboxLastFocus && typeof lightboxLastFocus.focus === 'function') {
      lightboxLastFocus.focus();
    }
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
      lightboxState.index -= 1;
      renderLightbox();
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
      lightboxState.index += 1;
      renderLightbox();
    });
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.querySelectorAll('.shot-thumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(btn.dataset.galleryApp, btn.dataset.galleryIndex);
    });
  });

  /* ---------- Interactive Hero Phone Preview (Real Screenshots) ---------- */
  const showcaseTabs = Array.from(document.querySelectorAll('.showcase-tab'));
  const phoneFrame = document.getElementById('phone-frame');
  const phoneScreen = document.getElementById('phone-screen');
  const appKeys = ['smecim', 'proset360', 'erp', 'cxgate'];
  const shotIndexByApp = { smecim: 0, proset360: 0, erp: 0, cxgate: 0 };
  let activeAppKey = 'smecim';
  let activeAppIndex = 0;
  let cycleTimer = null;

  function stopAutoCycle() {
    if (cycleTimer) {
      clearInterval(cycleTimer);
      cycleTimer = null;
    }
  }

  function renderPhonePreview(key) {
    if (!phoneScreen || !phoneFrame) return;
    activeAppKey = key;

    showcaseTabs.forEach((tab) => {
      const isSelected = tab.dataset.app === key;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });

    const gallery = APP_SCREENSHOTS[key];
    if (gallery) {
      const total = gallery.screens.length;
      const idx = ((shotIndexByApp[key] || 0) % total + total) % total;
      shotIndexByApp[key] = idx;
      const current = gallery.screens[idx];

      phoneFrame.classList.add('has-screenshot');
      phoneFrame.classList.toggle('is-device-framed', Boolean(gallery.framed));

      phoneScreen.innerHTML = `
        <div class="phone-shot-stage ${gallery.framed ? 'is-framed-shot' : 'is-raw-shot'}" id="hero-shot-stage" title="Click to enlarge screenshot">
          <img src="${current.src}" alt="${gallery.appName} — ${current.title}" class="phone-shot-img" />
        </div>
        <div class="phone-shot-bar">
          <div class="phone-shot-meta">
            <strong>${gallery.appName}</strong>
            <span>${current.title}</span>
          </div>
          <div class="phone-shot-nav">
            <button type="button" class="shot-nav-btn" data-shot-dir="-1" aria-label="Previous screenshot">&lsaquo;</button>
            <span class="shot-counter">${idx + 1} / ${total}</span>
            <button type="button" class="shot-nav-btn" data-shot-dir="1" aria-label="Next screenshot">&rsaquo;</button>
          </div>
        </div>
        ${gallery.playUrl
          ? `<a href="${gallery.playUrl}" target="_blank" rel="noopener noreferrer" class="phone-play-cta"><span>Open on Google Play &nearr;</span></a>`
          : `<button type="button" class="phone-play-cta" id="hero-open-details"><span>View App Details &amp; Screens &rarr;</span></button>`
        }
      `;

      const detailsBtn = document.getElementById('hero-open-details');
      if (detailsBtn) {
        detailsBtn.addEventListener('click', () => {
          stopAutoCycle();
          openProjectModal(key);
        });
      }

      const stage = document.getElementById('hero-shot-stage');
      if (stage) {
        stage.addEventListener('click', () => {
          stopAutoCycle();
          openLightbox(key, idx);
        });
      }

      phoneScreen.querySelectorAll('.shot-nav-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          stopAutoCycle();
          const dir = Number(btn.dataset.shotDir) || 1;
          shotIndexByApp[key] = (shotIndexByApp[key] || 0) + dir;
          renderPhonePreview(key);
        });
      });
    } else if (APP_PREVIEWS[key]) {
      const app = APP_PREVIEWS[key];
      phoneFrame.classList.remove('has-screenshot', 'is-device-framed');

      const cardsHtml = app.cards
        .map(
          (c) => `
          <div class="mini-ui-card">
            <span class="mini-label">${c.label}</span>
            <strong>${c.value}</strong>
            <span class="mini-meta">${c.meta}</span>
          </div>`
        )
        .join('');

      phoneScreen.innerHTML = `
        <div class="app-preview-header">
          <div>
            <span class="app-preview-badge">${app.badge}</span>
            <h2 class="app-preview-name">${app.name}</h2>
            <p class="app-preview-pkg">${app.pkg}</p>
          </div>
          <div class="app-preview-icon" data-theme-color="${app.color}">${app.monogram}</div>
        </div>
        <p class="app-preview-desc">${app.desc}</p>
        <div class="app-preview-cards">${cardsHtml}</div>
        <a href="${app.url}" target="_blank" rel="noopener noreferrer" class="phone-play-cta">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M3.609 1.814 13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893 2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198 2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658 16.8 8.99l-2.302 2.302-8.634-8.634z"/>
          </svg>
          <span>Open on Google Play</span>
        </a>
      `;
    }

    // Restart subtle swap animation
    phoneScreen.style.animation = 'none';
    void phoneScreen.offsetWidth;
    phoneScreen.style.animation = '';
  }

  showcaseTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      stopAutoCycle();
      activeAppIndex = idx;
      renderPhonePreview(tab.dataset.app);
    });
  });

  // Initial hero phone render with event listeners attached
  renderPhonePreview('smecim');

  // Gentle auto-cycle across screens until user interacts
  cycleTimer = setInterval(() => {
    const gallery = APP_SCREENSHOTS[activeAppKey];
    if (gallery && (shotIndexByApp[activeAppKey] || 0) < Math.min(2, gallery.screens.length - 1)) {
      shotIndexByApp[activeAppKey] = (shotIndexByApp[activeAppKey] || 0) + 1;
      renderPhonePreview(activeAppKey);
    } else {
      activeAppIndex = (activeAppIndex + 1) % appKeys.length;
      const nextKey = appKeys[activeAppIndex];
      if (shotIndexByApp[nextKey] !== undefined) shotIndexByApp[nextKey] = 0;
      renderPhonePreview(nextKey);
    }
  }, 5500);

  /* ---------- Project Category Filter ---------- */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) card.classList.add('is-visible');
      });
    });
  });

  /* ---------- Project Details Modal ---------- */
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalBadge = document.getElementById('modal-badge');
  const modalTitle = document.getElementById('modal-title');
  const modalPkg = document.getElementById('modal-pkg');
  const modalOverview = document.getElementById('modal-overview');
  const modalGallerySection = document.getElementById('modal-gallery-section');
  const modalGallery = document.getElementById('modal-gallery');
  const modalFeatures = document.getElementById('modal-features');
  const modalTags = document.getElementById('modal-tags');
  const modalFoot = document.getElementById('modal-foot');
  let lastFocusedEl = null;

  function openProjectModal(projectId) {
    const data = PROJECT_DETAILS[projectId];
    if (!data || !modal) return;

    lastFocusedEl = document.activeElement;
    modalBadge.textContent = data.badge;
    modalBadge.className = 'status-tag' + ((data.playUrl || data.badge.includes('Google Play')) ? ' status-live' : data.badge.includes('In Progress') ? ' status-progress' : '');
    modalTitle.textContent = data.title;
    modalPkg.textContent = data.pkg;
    modalOverview.textContent = data.overview;
    modalFeatures.innerHTML = data.features.map((item) => `<li>${item}</li>`).join('');
    modalTags.innerHTML = data.tags.map((t) => `<span class="tag">${t}</span>`).join('');

    const gallery = data.galleryKey ? APP_SCREENSHOTS[data.galleryKey] : null;
    if (gallery && modalGallerySection && modalGallery) {
      modalGallerySection.hidden = false;
      modalGallery.innerHTML = gallery.screens
        .map(
          (screen, idx) => `
          <button type="button" class="modal-shot-btn ${gallery.framed ? 'is-framed-shot' : ''}" data-modal-shot="${idx}" aria-label="Enlarge ${screen.title}">
            <img src="${screen.src}" alt="${gallery.appName} — ${screen.title}" loading="lazy" />
            <span>${screen.short}</span>
          </button>`
        )
        .join('');

      modalGallery.querySelectorAll('.modal-shot-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          openLightbox(data.galleryKey, Number(btn.dataset.modalShot));
        });
      });
    } else if (modalGallerySection && modalGallery) {
      modalGallerySection.hidden = true;
      modalGallery.innerHTML = '';
    }

    modalFoot.innerHTML = data.playUrl
      ? `<button type="button" class="btn btn-sm btn-outline" id="modal-dismiss-btn">Close</button>
         <a href="${data.playUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">View on Google Play &nearr;</a>`
      : `<button type="button" class="btn btn-sm btn-primary" id="modal-dismiss-btn">Close</button>`;

    const dismissBtn = document.getElementById('modal-dismiss-btn');
    if (dismissBtn) dismissBtn.addEventListener('click', closeProjectModal);

    modal.hidden = false;
    const modalCard = modal.querySelector('.modal-card');
    if (modalCard) modalCard.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('.inspect-project-btn').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.projectId));
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (lightbox && !lightbox.hidden) {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        lightboxState.index -= 1;
        renderLightbox();
      } else if (e.key === 'ArrowRight') {
        lightboxState.index += 1;
        renderLightbox();
      }
      return;
    }
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeProjectModal();
    }
  });

  /* ---------- Copy to Clipboard + Toast ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimeout = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  document.querySelectorAll('.copy-trigger').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied ${value}`);
      } catch (_) {
        const temp = document.createElement('textarea');
        temp.value = value;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast(`Copied ${value}`);
      }
    });
  });

  /* ---------- Scroll Reveal Observer ---------- */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '80px 0px 80px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Footer Year ---------- */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
