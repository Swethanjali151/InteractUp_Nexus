/* ==========================================================================
   InteractUp Nexus — Main Application Controller (Animated Kinetic Edition)
   ========================================================================== */

import { PERSONAS, CAMPUS_HUBS, EVENTS, COMMITTEES, FAQS, STORY_SLIDES, VOICES } from './data.js';
import { NexusStage } from './nexus3d.js';
import { SpeakerBooth } from './speakerBooth.js';

class InteractUpApp {
  constructor() {
    this.currentPersona = 'students';
    this.activeHubId = 'delhi';
    this.activeFilter = 'all';
    this.activeStoryIdx = 0;
    this.storyTimer = null;

    this.stage = new NexusStage('nexus-canvas');
    this.booth = new SpeakerBooth((msg, type) => this.showToast(msg, type));

    this.initPreloader();
    this.initCursorAndTilt();
    this.initNavigation();
    this.initPersonaSwitcher();
    this.initStorySlides();
    this.initCampusExplorer();
    this.initSyndicateMatchmaker();
    this.initPartnerConfigurator();
    this.initEventsHub();
    this.initVoicesCarousel();
    this.initCommitteesAndFaq();
    this.initCommandPalette();
    this.initModals();
    this.initGsapAndReveals();
  }

  /* ------------------------------------------------------------------------
     Preloader Curtain
     ------------------------------------------------------------------------ */
  initPreloader() {
    const loader = document.getElementById('preloader');
    if (!loader) return;
    setTimeout(() => loader.classList.add('is-done'), 650);
  }

  /* ------------------------------------------------------------------------
     Ambient Cursor Spotlight & 3D Perspective Card Tilt
     ------------------------------------------------------------------------ */
  initCursorAndTilt() {
    const glow = document.getElementById('cursor-glow');
    if (glow) {
      window.addEventListener('pointermove', (e) => {
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      });
    }

    document.querySelectorAll('[data-tilt]').forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = 'true';
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - y) * 7;
        const ry = (x - 0.5) * 7;
        card.style.setProperty('--mx', `${x * 100}%`);
        card.style.setProperty('--my', `${y * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     Toast Notification System
     ------------------------------------------------------------------------ */
  showToast(message, type = 'info') {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast';
    const badge = type === 'success' ? '✓' : '✦';
    el.innerHTML = `<span style="color: var(--accent-emerald); font-weight:700;">${badge}</span><span>${message}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 250);
    }, 3600);
  }

  /* ------------------------------------------------------------------------
     Navbar, Scroll Progress, Slide Rail Scroll-Spy & Mobile Menu
     ------------------------------------------------------------------------ */
  initNavigation() {
    const nav = document.getElementById('navbar');
    const progress = document.getElementById('scroll-progress');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const railDots = document.querySelectorAll('.slide-rail__dot');
    const navAnchors = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('[data-section-id]');

    railDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const target = document.querySelector(dot.dataset.rail);
        target?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (nav) nav.classList.toggle('is-scrolled', scrollY > 36);
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
      }

      let currentId = '#top';
      sections.forEach((sec) => {
        if (scrollY + 260 >= sec.offsetTop) {
          currentId = sec.dataset.sectionId;
        }
      });

      railDots.forEach((d) => d.classList.toggle('is-active', d.dataset.rail === currentId));
      navAnchors.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === currentId));
    });

    mobileBtn?.addEventListener('click', () => nav?.classList.toggle('is-mobile-open'));
    navAnchors.forEach((link) => {
      link.addEventListener('click', () => nav?.classList.remove('is-mobile-open'));
    });
  }

  /* ------------------------------------------------------------------------
     Multi-Audience Persona Switcher
     ------------------------------------------------------------------------ */
  initPersonaSwitcher() {
    document.querySelectorAll('[data-persona-btn]').forEach((btn) => {
      btn.addEventListener('click', () => this.applyPersona(btn.dataset.personaBtn));
    });
    this.applyPersona('students', false);
  }

  applyPersona(personaKey, notifyUser = true) {
    const p = PERSONAS[personaKey];
    if (!p) return;
    this.currentPersona = personaKey;
    document.body.setAttribute('data-persona', personaKey);

    document.querySelectorAll('[data-persona-btn]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.personaBtn === personaKey);
    });

    const eyebrow = document.getElementById('hero-eyebrow');
    const title = document.getElementById('hero-title');
    const sub = document.getElementById('hero-subtitle');
    const primaryCta = document.getElementById('hero-cta-primary');
    const secondaryCta = document.getElementById('hero-cta-secondary');
    const telTitle = document.getElementById('telemetry-title');
    const telCopy = document.getElementById('telemetry-copy');
    const telList = document.getElementById('telemetry-checklist');

    if (eyebrow) eyebrow.textContent = p.eyebrow;
    if (title) title.innerHTML = p.heroTitle;
    if (sub) sub.textContent = p.heroSub;
    if (primaryCta) {
      primaryCta.textContent = p.primaryCta.label;
      primaryCta.setAttribute('href', p.primaryCta.href);
    }
    if (secondaryCta) {
      secondaryCta.textContent = p.secondaryCta.label;
      secondaryCta.setAttribute('href', p.secondaryCta.href);
    }
    if (telTitle) telTitle.textContent = p.telemetryTitle;
    if (telCopy) telCopy.textContent = p.telemetryCopy;
    if (telList) {
      telList.innerHTML = p.checklist
        .map((item) => `<div class="telemetry__item"><span>${item.label}</span><span>${item.status}</span></div>`)
        .join('');
    }

    this.stage?.setAccent(p.threeColor);
    if (notifyUser) this.showToast(`Experience tailored for: ${p.label}`, 'info');
  }

  /* ------------------------------------------------------------------------
     Animated Story Slides Deck
     ------------------------------------------------------------------------ */
  initStorySlides() {
    const tabsWrap = document.getElementById('story-tabs');
    if (tabsWrap) {
      tabsWrap.innerHTML = STORY_SLIDES.map(
        (s, idx) => `
        <button class="story-tab ${idx === 0 ? 'is-active' : ''}" data-story-idx="${idx}" type="button">
          <span class="story-tab__num">${s.num}</span>
          <span>${s.tab.split('. ')[1]}</span>
        </button>`
      ).join('');

      tabsWrap.querySelectorAll('[data-story-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.renderStorySlide(Number(btn.dataset.storyIdx));
          this.resetStoryAutoPlay();
        });
      });
    }

    document.getElementById('story-prev')?.addEventListener('click', () => {
      const next = (this.activeStoryIdx - 1 + STORY_SLIDES.length) % STORY_SLIDES.length;
      this.renderStorySlide(next);
      this.resetStoryAutoPlay();
    });

    document.getElementById('story-next')?.addEventListener('click', () => {
      const next = (this.activeStoryIdx + 1) % STORY_SLIDES.length;
      this.renderStorySlide(next);
      this.resetStoryAutoPlay();
    });

    const deck = document.getElementById('story-deck');
    deck?.addEventListener('mouseenter', () => clearInterval(this.storyTimer));
    deck?.addEventListener('mouseleave', () => this.resetStoryAutoPlay());

    this.renderStorySlide(0);
    this.resetStoryAutoPlay();
  }

  resetStoryAutoPlay() {
    clearInterval(this.storyTimer);
    this.storyTimer = setInterval(() => {
      this.renderStorySlide((this.activeStoryIdx + 1) % STORY_SLIDES.length);
    }, 5500);
  }

  renderStorySlide(idx) {
    this.activeStoryIdx = idx;
    const s = STORY_SLIDES[idx];
    const stage = document.getElementById('story-stage');
    const progress = document.getElementById('story-progress-fill');

    document.querySelectorAll('[data-story-idx]').forEach((b) => {
      b.classList.toggle('is-active', Number(b.dataset.storyIdx) === idx);
    });

    if (progress) {
      progress.style.width = `${((idx + 1) / STORY_SLIDES.length) * 100}%`;
    }

    if (stage) {
      const bars = Array.from({ length: 14 }, (_, i) => {
        const h = 30 + ((i * 23 + idx * 19) % 68);
        return `<div class="story-visual__bar" style="height:${h}%; animation-delay:${(i * 0.08).toFixed(2)}s"></div>`;
      }).join('');

      stage.innerHTML = `
        <div class="story-slide-copy">
          <span class="mono" style="font-size:0.75rem; color:var(--accent-amber); letter-spacing:0.12em;">${s.tag}</span>
          <h3>${s.title}</h3>
          <p>${s.copy}</p>
          <div class="story-highlights">
            ${s.metrics
              .map(
                (m) => `
              <div class="story-highlight">
                <strong>${m.label}</strong>
                <span style="font-size:0.9rem; font-weight:600;">${m.val}</span>
              </div>`
              )
              .join('')}
          </div>
          <a href="#speaker-booth" class="btn btn--primary btn--sm">Experience It Live →</a>
        </div>
        <div class="story-visual">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="mono" style="font-size:0.72rem; color:var(--accent-emerald);">${s.visualBadge}</span>
            <span class="mono" style="font-size:0.78rem; color:#94a3b8;">SLIDE ${s.num} / 04</span>
          </div>
          <div class="story-visual__bars">${bars}</div>
          <div>
            <div style="font-family:var(--font-display); font-size:1.25rem; font-weight:700; margin-bottom:4px;">${s.visualTitle}</div>
            <div style="font-size:0.86rem; color:#94a3b8;">${s.visualSub}</div>
          </div>
        </div>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     Pan-India Campus Network & Immersion Explorer
     ------------------------------------------------------------------------ */
  initCampusExplorer() {
    const pillsWrap = document.getElementById('hub-pills');
    const nodesGroup = document.getElementById('india-hub-nodes');

    if (pillsWrap) {
      pillsWrap.innerHTML = CAMPUS_HUBS.map(
        (h) => `<button class="hub-pill ${h.id === this.activeHubId ? 'is-active' : ''}" data-hub="${h.id}">${h.city}</button>`
      ).join('');
    }

    if (nodesGroup) {
      nodesGroup.innerHTML = CAMPUS_HUBS.map(
        (h) => `
        <g class="hub-node ${h.id === this.activeHubId ? 'is-active' : ''}" data-hub="${h.id}" transform="translate(${h.x}, ${h.y})">
          <circle r="15" fill="rgba(59, 130, 246, 0.22)">
            <animate attributeName="r" values="10;19;10" dur="2.5s" repeatCount="indefinite"/>
          </circle>
          <circle class="hub-core" r="6.5" fill="#3b82f6" stroke="#ffffff" stroke-width="2"/>
          <text x="12" y="4" fill="#e2e8f0" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="600">${h.city.split('/')[0].trim()}</text>
        </g>`
      ).join('');
    }

    document.querySelectorAll('[data-hub]').forEach((el) => {
      el.addEventListener('click', () => this.selectHub(el.dataset.hub));
    });

    document.getElementById('generate-mou-btn')?.addEventListener('click', () => {
      const hub = CAMPUS_HUBS.find((h) => h.id === this.activeHubId) || CAMPUS_HUBS[0];
      this.openApplyModal(`Campus Chapter Charter (${hub.city})`);
    });

    this.selectHub(this.activeHubId);
  }

  selectHub(hubId) {
    this.activeHubId = hubId;
    const hub = CAMPUS_HUBS.find((h) => h.id === hubId) || CAMPUS_HUBS[0];

    document.querySelectorAll('[data-hub]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.hub === hubId);
    });

    const cityEl = document.getElementById('hub-city');
    const badgeEl = document.getElementById('hub-badge');
    const summaryEl = document.getElementById('hub-summary');
    const statsEl = document.getElementById('hub-stats');
    const collegesEl = document.getElementById('hub-colleges');
    const itineraryEl = document.getElementById('hub-itinerary');

    if (cityEl) cityEl.textContent = hub.city;
    if (badgeEl) badgeEl.textContent = hub.badge;
    if (summaryEl) summaryEl.textContent = hub.summary;
    if (statsEl) statsEl.textContent = `${hub.chapters} Chapters • ${hub.members} Active Youth`;
    if (collegesEl) collegesEl.textContent = `Key Network: ${hub.colleges}`;
    if (itineraryEl) {
      itineraryEl.innerHTML = hub.itinerary
        .map(
          (step) => `
          <div class="itinerary-step">
            <span class="itinerary-step__day">${step.day}</span>
            <span style="font-size:0.9rem; color:#1e293b;">${step.detail}</span>
          </div>`
        )
        .join('');
    }
  }

  /* ------------------------------------------------------------------------
     Blueprint Syndicate — Co-Founder & MVP Matchmaker
     ------------------------------------------------------------------------ */
  initSyndicateMatchmaker() {
    const roleEl = document.getElementById('syn-role');
    const sectorEl = document.getElementById('syn-sector');
    const stageEl = document.getElementById('syn-stage');
    const outputEl = document.getElementById('syn-output');

    const updateMatch = () => {
      if (!roleEl || !sectorEl || !stageEl || !outputEl) return;
      const role = roleEl.value;
      const sector = sectorEl.value;
      const stage = stageEl.value;

      const complement = {
        builder: 'Growth Strategist + UI/UX Storyteller',
        strategist: 'Full-Stack AI Builder + Product Designer',
        growth: 'Technical Architect + Operations Lead',
        designer: 'Backend Engineer + GTM Strategist'
      }[role];

      const sprintPlan = {
        idea: 'Week 1: 15-user discovery interviews & 1-page Blueprint -> Week 2: Interactive Prototype & Elevate Pitch.',
        mvp: 'Week 1: Live Campus Beta with 50 InteractUp testers -> Week 2: Retention Audit & Seed Demo Day.',
        scaling: 'Week 1: FLIVE Consulting GTM Stress-Test -> Week 2: 45-Campus Distribution Pilot.'
      }[stage];

      outputEl.innerHTML = `
        <div class="mono" style="font-size:0.72rem; color:#a5b4fc; margin-bottom:6px;">MATCHED SYNDICATE POD • ${sector.toUpperCase()}</div>
        <div style="font-weight:700; font-size:1.05rem; margin-bottom:6px;">Recommended Co-Builders: ${complement}</div>
        <p style="font-size:0.86rem; color:#cbd5e1; margin:0;">${sprintPlan}</p>
      `;
    };

    [roleEl, sectorEl, stageEl].forEach((el) => el?.addEventListener('change', updateMatch));
    document.getElementById('syn-join-btn')?.addEventListener('click', () => {
      this.openApplyModal(`Blueprint Syndicate (${sectorEl?.value || 'Venture'} Pod)`);
    });
    updateMatch();
  }

  /* ------------------------------------------------------------------------
     Corporate Partner ROI & Challenge Configurator
     ------------------------------------------------------------------------ */
  initPartnerConfigurator() {
    const typeEl = document.getElementById('partner-type');
    const campusesEl = document.getElementById('partner-campuses');
    const campusLabel = document.getElementById('partner-campus-count');
    const discEl = document.getElementById('partner-discipline');

    const reachEl = document.getElementById('roi-reach');
    const subsEl = document.getElementById('roi-subs');
    const ppiEl = document.getElementById('roi-ppi');

    const recalc = () => {
      if (!typeEl || !campusesEl) return;
      const campuses = Number(campusesEl.value);
      if (campusLabel) campusLabel.textContent = `${campuses} Campuses`;

      const mult = {
        hackathon: { reach: 190, subs: 18, ppi: 1.4 },
        case: { reach: 150, subs: 24, ppi: 1.2 },
        audit: { reach: 220, subs: 30, ppi: 0.9 },
        immersion: { reach: 110, subs: 14, ppi: 1.8 }
      }[typeEl.value] || { reach: 160, subs: 18, ppi: 1.2 };

      const reach = Math.round(campuses * mult.reach);
      const subs = Math.round(campuses * mult.subs);
      const ppi = Math.max(8, Math.round(campuses * mult.ppi));

      if (reachEl) reachEl.textContent = `${(reach / 1000).toFixed(1)}K+`;
      if (subsEl) subsEl.textContent = `${subs}+`;
      if (ppiEl) ppiEl.textContent = `${ppi}`;
    };

    [typeEl, campusesEl, discEl].forEach((el) => el?.addEventListener('input', recalc));
    document.getElementById('partner-brief-btn')?.addEventListener('click', () => {
      const campuses = campusesEl?.value || 25;
      const typeName = typeEl?.options[typeEl.selectedIndex]?.text || 'National Challenge';
      const brief = `InteractUp Partner Brief: ${typeName} across ${campuses} Indian campuses (${discEl?.value || 'All Disciplines'}) — Est. Reach ${reachEl?.textContent}, ${ppiEl?.textContent} vetted PPI candidates.`;
      navigator.clipboard?.writeText(brief).catch(() => {});
      this.showToast('Partner Proposal Brief copied to clipboard!', 'success');
      this.openApplyModal(`Corporate Partnership: ${typeName}`);
    });
    recalc();
  }

  /* ------------------------------------------------------------------------
     Events & Competitions Hub + Community Voices Carousel
     ------------------------------------------------------------------------ */
  initEventsHub() {
    document.querySelectorAll('[data-event-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-event-filter]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        this.activeFilter = btn.dataset.eventFilter;
        this.renderEvents();
      });
    });
    this.renderEvents();
  }

  renderEvents() {
    const grid = document.getElementById('events-grid');
    if (!grid) return;

    const list =
      this.activeFilter === 'all'
        ? EVENTS
        : EVENTS.filter((ev) => ev.category === this.activeFilter);

    grid.innerHTML = list
      .map(
        (ev) => `
      <article class="event-card" data-tilt>
        <div>
          <div class="event-card__top">
            <span class="status-badge ${ev.statusClass}">${ev.status}</span>
            <span class="mono" style="font-size:0.75rem; color:#475569;">${ev.team}</span>
          </div>
          <h3>${ev.title}</h3>
          <p>${ev.desc}</p>
        </div>
        <div>
          <div class="event-meta">
            <span>🏆 ${ev.prize}</span>
            <span>🎯 ${ev.audience}</span>
          </div>
          <div style="display:flex; gap:10px;">
            <button class="btn btn--dark btn--sm" data-apply-event="${ev.id}">Register / Apply</button>
            <button class="btn btn--outline-dark btn--sm" data-inspect-event="${ev.id}">Rounds</button>
          </div>
        </div>
      </article>`
      )
      .join('');

    if (window.gsap) {
      window.gsap.fromTo(
        grid.querySelectorAll('.event-card'),
        { opacity: 0, y: 20, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.06, ease: 'power3.out' }
      );
    }

    grid.querySelectorAll('[data-apply-event]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ev = EVENTS.find((e) => e.id === btn.dataset.applyEvent);
        this.openApplyModal(ev ? ev.title : 'InteractUp Program');
      });
    });

    grid.querySelectorAll('[data-inspect-event]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ev = EVENTS.find((e) => e.id === btn.dataset.inspectEvent);
        if (ev) this.openRoundsModal(ev);
      });
    });

    this.initCursorAndTilt();
  }

  initVoicesCarousel() {
    const track = document.getElementById('voices-track');
    if (!track) return;
    const doubled = [...VOICES, ...VOICES];
    track.innerHTML = doubled
      .map(
        (v) => `
        <article class="voice-card">
          <p>${v.quote}</p>
          <div class="voice-card__author">${v.author}</div>
          <div class="voice-card__role">${v.role}</div>
        </article>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     National Core Committees & FAQ Accordion
     ------------------------------------------------------------------------ */
  initCommitteesAndFaq() {
    const comGrid = document.getElementById('committees-grid');
    if (comGrid) {
      comGrid.innerHTML = COMMITTEES.map(
        (c) => `
        <div class="committee-card reveal" data-tilt>
          <span class="mono" style="font-size:0.72rem; color:var(--accent-amber);">${c.code}</span>
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
        </div>`
      ).join('');
    }

    const faqList = document.getElementById('faq-list');
    if (faqList) {
      faqList.innerHTML = FAQS.map(
        (item, idx) => `
        <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
          <button class="faq-trigger" aria-expanded="${idx === 0}">
            <span>${item.q}</span>
            <span class="mono">+</span>
          </button>
          <div class="faq-body"><p>${item.a}</p></div>
        </div>`
      ).join('');

      faqList.querySelectorAll('.faq-trigger').forEach((trig) => {
        trig.addEventListener('click', () => {
          const parent = trig.closest('.faq-item');
          const wasOpen = parent.classList.contains('is-open');
          faqList.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('is-open'));
          if (!wasOpen) parent.classList.add('is-open');
        });
      });
    }

    this.initCursorAndTilt();
  }

  /* ------------------------------------------------------------------------
     Command Palette (Ctrl/Cmd + K)
     ------------------------------------------------------------------------ */
  initCommandPalette() {
    const backdrop = document.getElementById('cmd-backdrop');
    const input = document.getElementById('cmd-input');
    const results = document.getElementById('cmd-results');
    const trigger = document.getElementById('cmd-trigger');

    const actions = [
      { label: 'Switch View: Students & Youth', cat: 'PERSONA', run: () => this.applyPersona('students') },
      { label: 'Switch View: Colleges & Institutions', cat: 'PERSONA', run: () => this.applyPersona('colleges') },
      { label: 'Switch View: Companies & Brands', cat: 'PERSONA', run: () => this.applyPersona('companies') },
      { label: 'Switch View: Founders & Communities', cat: 'PERSONA', run: () => this.applyPersona('founders') },
      { label: 'View Animated Story Slides', cat: 'JOURNEY', run: () => (location.hash = '#story-slides') },
      { label: 'Launch 30-Second Speaker Booth', cat: 'TOOL', run: () => (location.hash = '#speaker-booth') },
      { label: 'Explore New Delhi University Immersion', cat: 'MAP', run: () => { this.selectHub('delhi'); location.hash = '#campus-map'; } },
      { label: 'Configure Corporate Partner ROI', cat: 'LAB', run: () => (location.hash = '#labs') },
      { label: 'Match Co-Founders in Blueprint Syndicate', cat: 'LAB', run: () => (location.hash = '#labs') },
      { label: 'Browse Hackathons & Case Challenges', cat: 'EVENTS', run: () => (location.hash = '#events') },
      { label: 'Apply to National Core Committees', cat: 'LEADERSHIP', run: () => this.openApplyModal('National Core Committees') }
    ];

    const renderList = (query = '') => {
      if (!results) return;
      const filtered = actions.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()));
      results.innerHTML = filtered
        .map(
          (a, i) => `
          <button class="cmd-item" data-cmd-idx="${i}">
            <span>${a.label}</span>
            <span class="cmd-cat">${a.cat}</span>
          </button>`
        )
        .join('');

      results.querySelectorAll('.cmd-item').forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          filtered[idx].run();
          closeCmd();
        });
      });
    };

    const openCmd = () => {
      backdrop?.classList.add('is-open');
      renderList('');
      setTimeout(() => input?.focus(), 50);
    };
    const closeCmd = () => backdrop?.classList.remove('is-open');

    trigger?.addEventListener('click', openCmd);
    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) closeCmd();
    });
    input?.addEventListener('input', (e) => renderList(e.target.value));

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openCmd();
      }
      if (e.key === 'Escape') {
        closeCmd();
        document.getElementById('apply-backdrop')?.classList.remove('is-open');
      }
    });
  }

  /* ------------------------------------------------------------------------
     Application & Event Rounds Modals
     ------------------------------------------------------------------------ */
  initModals() {
    const backdrop = document.getElementById('apply-backdrop');
    const closeBtn = document.getElementById('apply-close');
    const form = document.getElementById('apply-form');

    closeBtn?.addEventListener('click', () => backdrop?.classList.remove('is-open'));
    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.remove('is-open');
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('apply-name')?.value || 'Innovator';
      const target = document.getElementById('apply-target-name')?.textContent || 'InteractUp';
      backdrop?.classList.remove('is-open');
      form.reset();
      this.showToast(`Confirmed! ${name}, your request for "${target}" is logged with InteractUp Nexus.`, 'success');
    });

    document.querySelectorAll('[data-open-apply]').forEach((btn) => {
      btn.addEventListener('click', () => this.openApplyModal(btn.dataset.openApply));
    });
  }

  openApplyModal(targetLabel) {
    const backdrop = document.getElementById('apply-backdrop');
    const titleEl = document.getElementById('apply-target-name');
    const bodyForm = document.getElementById('apply-form');
    const roundsBox = document.getElementById('rounds-preview-box');

    if (titleEl) titleEl.textContent = targetLabel;
    if (bodyForm) bodyForm.style.display = 'block';
    if (roundsBox) roundsBox.style.display = 'none';
    backdrop?.classList.add('is-open');
  }

  openRoundsModal(ev) {
    const backdrop = document.getElementById('apply-backdrop');
    const titleEl = document.getElementById('apply-target-name');
    const bodyForm = document.getElementById('apply-form');
    const roundsBox = document.getElementById('rounds-preview-box');

    if (titleEl) titleEl.textContent = ev.title;
    if (bodyForm) bodyForm.style.display = 'none';
    if (roundsBox) {
      roundsBox.style.display = 'block';
      roundsBox.innerHTML = `
        <p style="color:#94a3b8; margin-bottom:16px;">${ev.desc}</p>
        <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:20px;">
          ${ev.rounds
            .map((r, i) => `<div class="telemetry__item"><span>0${i + 1}. ${r}</span><span>VERIFIED</span></div>`)
            .join('')}
        </div>
        <button class="btn btn--primary" id="switch-to-apply-btn" style="width:100%;">Proceed to Register</button>
      `;
      document.getElementById('switch-to-apply-btn')?.addEventListener('click', () => {
        this.openApplyModal(ev.title);
      });
    }
    backdrop?.classList.add('is-open');
  }

  /* ------------------------------------------------------------------------
     GSAP ScrollTrigger Choreography + Native Fallback Reveals
     ------------------------------------------------------------------------ */
  initGsapAndReveals() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (window.gsap && window.ScrollTrigger && !reduced) {
      const gsap = window.gsap;
      gsap.registerPlugin(ScrollTrigger);

      // Hero choreographed entrance
      gsap.from('.hero__content > div > *', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        delay: 0.45,
        ease: 'power3.out'
      });

      // Scroll-triggered section slide choreography
      document.querySelectorAll('.reveal').forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true
          },
          y: 42,
          opacity: 0,
          scale: 0.97,
          duration: 0.8,
          ease: 'power3.out'
        });
      });
    }

    // Native IntersectionObserver for counters + non-GSAP fallback
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if (entry.target.dataset.countTo && !entry.target.dataset.counted) {
              this.animateCounter(entry.target);
            }
          }
        });
      },
      { threshold: 0.14 }
    );

    document.querySelectorAll('.reveal, [data-count-to]').forEach((el) => observer.observe(el));
  }

  animateCounter(el) {
    el.dataset.counted = 'true';
    const target = Number(el.dataset.countTo);
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    const dur = 1200;

    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(target * eased);
      el.textContent = `${val.toLocaleString('en-IN')}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new InteractUpApp();
});
