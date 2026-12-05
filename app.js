/* ==========================================================================
   RESTORE BRITAIN — NATIONAL WEBSITE REDESIGN CONCEPT (UNLISTED PREVIEW)
   Verbatim national content, 10 full objective detail pages, direct PDF
   policy papers, broadcast-grade animated emblems, and interactive shell.
   ========================================================================== */

(function () {
  'use strict';

  const HERO_SLIDES = [
    {
      image: 'assets/sliders/slider-1.jpg',
      focal: 'center 38%',
      tag: 'RESTORE BRITAIN',
      title: 'Join Us',
      primaryTab: 'join',
      primaryLabel: 'Join Us',
      secondaryTab: 'objectives',
      secondaryLabel: 'Our Objectives'
    },
    {
      image: 'assets/sliders/slider-3.jpg',
      focal: 'center 26%',
      tag: 'RESTORE BRITAIN',
      title: 'Contact Us',
      primaryTab: 'contact',
      primaryLabel: 'Contact Us',
      secondaryTab: 'join',
      secondaryLabel: 'Join Us'
    },
    {
      image: 'assets/sliders/slider-2.jpg',
      focal: 'center 42%',
      tag: 'RESTORE BRITAIN',
      title: 'Our Objectives',
      primaryTab: 'objectives',
      primaryLabel: 'Our Objectives',
      secondaryTab: 'papers',
      secondaryLabel: 'Policy Papers'
    }
  ];

  const OBJECTIVES = [
    {
      num: '01',
      slug: 'immigration_border_control',
      iconKey: 'deport',
      title: 'Reverse Mass Immigration.',
      image: 'assets/objectives/deport.png',
      url: 'https://www.restorebritain.org.uk/immigration_border_control'
    },
    {
      num: '02',
      slug: 'economy_taxation',
      iconKey: 'economy',
      title: "Reward the Nation's Grafters.",
      image: 'assets/objectives/economy.png',
      url: 'https://www.restorebritain.org.uk/economy_taxation'
    },
    {
      num: '03',
      slug: 'foreign_policy',
      iconKey: 'foreign',
      title: 'Put British Interests First.',
      image: 'assets/objectives/foreign.png',
      url: 'https://www.restorebritain.org.uk/foreign_policy'
    },
    {
      num: '04',
      slug: 'environment_infrastructure',
      iconKey: 'infrastructure',
      title: 'Rebuild Britain’s Industry, Infrastructure, and Energy Security.',
      image: 'assets/objectives/infrastructure.png',
      url: 'https://www.restorebritain.org.uk/environment_infrastructure'
    },
    {
      num: '05',
      slug: 'cultural_identity_social_issues',
      iconKey: 'burqa',
      title: 'Restore Britain’s Social and Cultural Foundations.',
      image: 'assets/objectives/burqa.png',
      url: 'https://www.restorebritain.org.uk/cultural_identity_social_issues'
    },
    {
      num: '06',
      slug: 'law_order_criminal_justice',
      iconKey: 'legal',
      title: 'Make Britain Safe Again.',
      image: 'assets/objectives/legal.png',
      url: 'https://www.restorebritain.org.uk/law_order_criminal_justice'
    },
    {
      num: '07',
      slug: 'healthcare',
      iconKey: 'nhs',
      title: 'Restore the National Health Service.',
      image: 'assets/objectives/nhs.png',
      url: 'https://www.restorebritain.org.uk/healthcare'
    },
    {
      num: '08',
      slug: 'restore_civil_liberties',
      iconKey: 'civil-liberties',
      title: 'Restore Civil Liberties.',
      image: 'assets/objectives/civil-liberties.png',
      url: 'https://www.restorebritain.org.uk/restore_civil_liberties'
    },
    {
      num: '09',
      slug: 'education',
      iconKey: 'education',
      title: 'Restore a Pro-British Education System.',
      image: 'assets/objectives/education.png',
      url: 'https://www.restorebritain.org.uk/education'
    },
    {
      num: '10',
      slug: 'election_integrity',
      iconKey: 'elections',
      title: 'Safeguard Election Integrity.',
      image: 'assets/objectives/elections.png',
      url: 'https://www.restorebritain.org.uk/election_integrity'
    }
  ];

  const POLICY_PAPERS = [
    {
      title: 'A Roadmap for Restoring Public Trust',
      date: 'Nov 09, 2026',
      year: '2026',
      image: 'assets/papers/paper-01-public-trust.jpg',
      url: 'https://assets.nationbuilder.com/restorebritain/pages/1552/attachments/original/1794233483/Pandemic_Accountability_Paper.pdf?1794233483'
    },
    {
      title: 'A Home Fit for Heroes',
      date: 'Oct 30, 2026',
      year: '2026',
      image: 'assets/papers/paper-02-veterans.jpg',
      url: "https://assets.nationbuilder.com/restorebritain/pages/1519/attachments/original/1793352130/PUTTING_BRITAIN'S_VETERANS_FIRST.pdf?1793352130"
    },
    {
      title: 'Regulating e-bikes for commercial use',
      date: 'Oct 20, 2026',
      year: '2026',
      image: 'assets/papers/paper-03-ebikes.jpg',
      url: 'https://assets.nationbuilder.com/restorebritain/pages/1486/attachments/original/1792479211/Regulating_e-bikes_for_commercial_use.pdf?1792479211'
    },
    {
      title: 'The New Illegal Arrivals Detention Estate',
      date: 'Oct 12, 2026',
      year: '2026',
      image: 'assets/papers/paper-04-detention.jpg',
      url: 'https://assets.nationbuilder.com/restorebritain/pages/1453/attachments/original/1791795528/The_New_Illegal_Arrivals_Detention_Estate.pdf?1791795528'
    },
    {
      title: 'Abolish Student Loan Interest',
      date: 'Sep 25, 2026',
      year: '2026',
      image: 'assets/papers/paper-05-student-loans.jpg',
      url: 'https://assets.nationbuilder.com/restorebritain/pages/1420/attachments/original/1790325288/Restore_Britain_-_Abolish_Student_Loan_Interest.pdf?1790325288'
    },
    {
      title: "Restoring Britain's Maritime Domain",
      date: 'Sep 24, 2026',
      year: '2026',
      image: 'assets/papers/paper-06-maritime.jpg',
      url: "https://assets.nationbuilder.com/restorebritain/pages/1387/attachments/original/1790251032/RESTORING_BRITAIN'S_MARITIME_DOMAIN_.pdf?1790251032"
    },
    {
      title: 'The Return of Caveat Emptor',
      date: 'Sep 10, 2026',
      year: '2026',
      image: 'assets/papers/paper-07-caveat-emptor.jpg',
      url: 'https://assets.nationbuilder.com/restorebritain/pages/1354/attachments/original/1789037757/The_Return_of_Caveat_Emptor.pdf?1789037757'
    },
    {
      title: "Restore Britain's Philosophy of National Belonging",
      date: 'Sep 02, 2026',
      year: '2026',
      image: 'assets/papers/paper-08-belonging.jpg',
      url: "https://assets.nationbuilder.com/restorebritain/pages/1321/attachments/original/1788336472/Restore_Britain's_Philosophy_of_National_Belonging.pdf?1788336472"
    },
    {
      title: 'The Wealth of Our Nation',
      date: 'Aug 03, 2026',
      year: '2026',
      image: 'assets/papers/paper-09-wealth.jpg',
      url: 'https://assets.nationbuilder.com/restorebritain/pages/1255/attachments/original/1785930638/The_Wealth_of_Our_Nation__Restore_Britain%E2%80%99s_Economic_Philosophy.pdf?1785930638'
    },
    {
      title: 'Policy on School Fines',
      date: 'Jul 24, 2026',
      year: '2026',
      image: 'assets/papers/paper-10-school-fines.jpg',
      url: 'https://assets.nationbuilder.com/restorebritain/pages/828/attachments/original/1784877215/Holidays_during_school_term_time.pdf?1784877215'
    },
    {
      title: 'Policing Policy Paper',
      date: 'Jul 01, 2026',
      year: '2026',
      image: 'assets/papers/paper-11-policing.jpg',
      url: 'https://assets.nationbuilder.com/restorebritain/pages/1156/attachments/original/1782826162/Restoring_British_Policing_%282%29.pdf?1782826162'
    },
    {
      title: 'Energy Policy Paper',
      date: 'May 20, 2026',
      year: '2026',
      image: 'assets/papers/paper-12-energy.jpg',
      url: 'https://assets.nationbuilder.com/restorebritain/pages/1090/attachments/original/1779270985/Restore_Britain_Energy_Security_Outlook.pdf?1779270985'
    },
    {
      title: 'Abolish Inheritance Tax',
      date: 'Mar 17, 2026',
      year: '2026',
      image: 'assets/papers/paper-13-iht.jpg',
      url: 'https://assets.nationbuilder.com/restorebritain/pages/793/attachments/original/1785774119/Abolish_Inheritance_Tax.pdf?1785774119'
    },
    {
      title: 'Retaking the English Castle',
      date: 'Feb 25, 2026',
      year: '2026',
      image: 'assets/papers/paper-14-english-castle.jpg',
      url: 'https://assets.nationbuilder.com/restorebritain/pages/760/attachments/original/1772009708/Retaking_the_English_Castle.pdf?1772009708'
    },
    {
      title: 'Restoring the British Pub',
      date: 'Jan 07, 2026',
      year: '2026',
      image: 'assets/papers/paper-15-british-pub.jpg',
      url: 'https://assets.nationbuilder.com/restorebritain/pages/695/attachments/original/1767788952/Restoring_the_British_Pub.pdf?1767788952'
    },
    {
      title: 'Mass Deportations',
      date: 'Oct 09, 2025',
      year: '2025',
      image: 'assets/papers/paper-16-mass-deportations.jpg',
      url: 'https://assets.nationbuilder.com/restorebritain/pages/630/attachments/original/1760000259/Mass_Deportations__Legitimacy__Legality__and_Logistics.pdf?1760000259'
    }
  ];

  let activeTab = 'home';
  let activeObjectiveSlug = null;
  let slideIdx = 0;
  let slidePaused = false;
  let slideTimer = null;
  let paperYearFilter = 'All';
  let paperQuery = '';
  let activeBranchRegion = 'All';
  let selectedDonation = 50;
  let tocScrollObserver = null;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function resolveAsset(path) {
    if (window.EMBEDDED_ASSETS && window.EMBEDDED_ASSETS[path]) {
      return window.EMBEDDED_ASSETS[path];
    }
    return path;
  }

  function getObjectiveSvg(iconKey) {
    if (window.OBJECTIVE_SVGS && window.OBJECTIVE_SVGS[iconKey]) {
      return window.OBJECTIVE_SVGS[iconKey];
    }
    return '';
  }

  function titleCaseConstituency(key) {
    const small = new Set(['and', 'of', 'the', 'in', 'on', 'upon', 'under', 'with', 'by', 'le', 'de']);
    return key
      .split(/\s+/)
      .map((w, i) => (i > 0 && small.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
      .join(' ');
  }

  /* ---------- Navigation & Hash Routing ---------- */
  function closeAllMenus() {
    document.getElementById('main-nav')?.classList.remove('is-open');
    document.querySelectorAll('.nav-item').forEach((item) => {
      item.classList.remove('is-dropdown-open');
      if (item.matches(':hover') || item.contains(document.activeElement)) {
        item.classList.add('dropdown-suppress');
        const clearSuppress = () => {
          item.classList.remove('dropdown-suppress');
          item.removeEventListener('mouseleave', clearSuppress);
        };
        item.addEventListener('mouseleave', clearSuppress);
      }
    });
    if (document.activeElement && document.activeElement.closest && document.activeElement.closest('.nav-item')) {
      document.activeElement.blur();
    }
  }

  function updateNavHighlights(tabId) {
    document.querySelectorAll('[data-tab]').forEach((el) => {
      const target = el.dataset.tab;
      const isObjContext = tabId === 'objectives' || tabId === 'objective-detail';
      const isMatch =
        target === tabId ||
        (target === 'objectives' && tabId === 'objective-detail') ||
        (target === 'policies-group' && (isObjContext || tabId === 'papers')) ||
        (target === 'investigations-group' && (tabId === 'whistleblowing' || tabId === 'foi'));
      el.classList.toggle('is-active', isMatch);
      if (isMatch && el.classList.contains('mobile-pill-tab')) {
        el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
  }

  function switchTab(tabId, pushHash = true) {
    const valid = ['home', 'objectives', 'papers', 'whistleblowing', 'foi', 'branches', 'contact', 'donate', 'join'];
    if (!valid.includes(tabId)) tabId = 'home';
    activeTab = tabId;
    activeObjectiveSlug = null;

    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('is-active', p.id === 'panel-' + tabId);
    });

    updateNavHighlights(tabId);
    closeAllMenus();

    if (pushHash) {
      try {
        history.pushState(null, '', '#' + tabId);
      } catch (_) {}
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    updateScrollProgress();
  }

  function openObjectiveDetail(slug, pushHash = true) {
    const obj = OBJECTIVES.find((o) => o.slug === slug);
    if (!obj) {
      switchTab('objectives', pushHash);
      return;
    }

    activeTab = 'objective-detail';
    activeObjectiveSlug = slug;

    renderObjectiveDetail(obj);

    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('is-active', p.id === 'panel-objective-detail');
    });

    updateNavHighlights('objective-detail');
    closeAllMenus();

    if (pushHash) {
      try {
        history.pushState(null, '', '#objective/' + slug);
      } catch (_) {}
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    updateScrollProgress();
  }

  function routeFromHash() {
    const rawHash = window.location.hash.replace(/^#/, '');
    if (!rawHash) {
      switchTab('home', false);
      return;
    }
    if (rawHash.startsWith('objective/')) {
      const slug = rawHash.slice('objective/'.length);
      openObjectiveDetail(slug, false);
      return;
    }
    switchTab(rawHash, false);
  }

  /* ---------- Hero Carousel ---------- */
  function renderHero() {
    const slidesEl = document.getElementById('hero-slides');
    const thumbsEl = document.getElementById('gallery-thumbs');
    if (!slidesEl || !thumbsEl) return;

    slidesEl.innerHTML = HERO_SLIDES.map(
      (s, i) => `
      <div class="hero-slide ${i === slideIdx ? 'is-active' : ''}" data-idx="${i}">
        <img src="${esc(resolveAsset(s.image))}" alt="${esc(s.title)}" style="object-position:${esc(s.focal)};" />
      </div>`
    ).join('');

    thumbsEl.innerHTML = HERO_SLIDES.map(
      (s, i) => `
      <button type="button" class="gallery-thumb ${i === slideIdx ? 'is-active' : ''}" data-slide="${i}" aria-label="${esc(s.title)}">
        <img src="${esc(resolveAsset(s.image))}" alt="" />
        <span>${esc(s.title)}</span>
        <i class="gallery-thumb__bar" aria-hidden="true"></i>
      </button>`
    ).join('');

    thumbsEl.querySelectorAll('.gallery-thumb').forEach((btn) => {
      btn.addEventListener('click', () => goToSlide(Number(btn.dataset.slide)));
    });

    updateHeroCopy();
    startSlideTimer();
  }

  function updateHeroCopy() {
    const cur = HERO_SLIDES[slideIdx];
    if (!cur) return;

    const tag = document.getElementById('hero-slide-tag');
    const title = document.getElementById('hero-headline');
    const ctaPrimary = document.getElementById('hero-cta-primary');
    const ctaSecondary = document.getElementById('hero-cta-secondary');
    const counter = document.getElementById('gallery-counter');
    const heroCopy = document.querySelector('.hero-copy');

    if (tag) tag.textContent = cur.tag;
    if (title) title.textContent = cur.title;
    if (ctaPrimary) {
      ctaPrimary.textContent = cur.primaryLabel;
      ctaPrimary.dataset.jumpTab = cur.primaryTab;
    }
    if (ctaSecondary) {
      ctaSecondary.textContent = cur.secondaryLabel;
      ctaSecondary.dataset.jumpTab = cur.secondaryTab;
    }
    if (counter) {
      counter.textContent = `0${slideIdx + 1} / 0${HERO_SLIDES.length}`;
    }

    if (heroCopy) {
      heroCopy.classList.remove('is-transitioning');
      void heroCopy.offsetWidth;
      heroCopy.classList.add('is-transitioning');
    }

    document.querySelectorAll('.hero-slide').forEach((el, i) => el.classList.toggle('is-active', i === slideIdx));
    document.querySelectorAll('.gallery-thumb').forEach((el, i) => {
      el.classList.remove('is-active');
      if (i === slideIdx) {
        void el.offsetWidth;
        el.classList.add('is-active');
      }
      el.classList.toggle('is-paused', slidePaused);
    });
  }

  function goToSlide(idx) {
    slideIdx = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
    updateHeroCopy();
    if (!slidePaused) startSlideTimer();
  }

  function startSlideTimer() {
    clearInterval(slideTimer);
    if (slidePaused) return;
    slideTimer = setInterval(() => goToSlide(slideIdx + 1), 6000);
  }

  /* ---------- Our Objectives (Broadcast-Quality Animated SVG Cards) ---------- */
  function renderObjectives() {
    const grid = document.getElementById('objectives-grid');
    if (!grid) return;

    const contentMap = window.OBJECTIVES_CONTENT || {};

    grid.innerHTML = OBJECTIVES.map((obj) => {
      const detail = contentMap[obj.slug];
      const count = detail && detail.sections ? detail.sections.length : 0;
      const countLabel = count === 1 ? '1 Core Pillar' : `${count} Policy Pillars`;
      const svgMarkup = getObjectiveSvg(obj.iconKey);

      return `
      <a class="objective-card" href="#objective/${esc(obj.slug)}" data-objective-slug="${esc(obj.slug)}">
        <div class="objective-card__media">
          <div class="objective-stage__grid" aria-hidden="true"></div>
          <div class="objective-stage__corners" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
          <span class="objective-card__num">${esc(obj.num)}</span>
          ${count ? `<span class="objective-card__pill">${esc(countLabel)}</span>` : ''}
          <div class="objective-stage__svg">
            ${svgMarkup || `<img src="${esc(resolveAsset(obj.image))}" alt="${esc(obj.title)}" loading="lazy" />`}
          </div>
        </div>
        <div class="objective-card__body">
          <h2 class="objective-card__title">${esc(obj.title)}</h2>
          <div class="objective-card__footer">
            <span class="objective-card__cta">Read Objective <span class="cta-arrow" aria-hidden="true">&rarr;</span></span>
          </div>
        </div>
      </a>`;
    }).join('');

    grid.querySelectorAll('[data-objective-slug]').forEach((card) => {
      card.addEventListener('click', (e) => {
        e.preventDefault();
        openObjectiveDetail(card.dataset.objectiveSlug, true);
      });
    });
  }

  /* ---------- Objective Detail View (10 Full Verbatim Pages) ---------- */
  function renderObjectiveDetail(obj) {
    const root = document.getElementById('objective-detail-root');
    if (!root) return;

    if (tocScrollObserver) {
      tocScrollObserver.disconnect();
      tocScrollObserver = null;
    }

    const contentMap = window.OBJECTIVES_CONTENT || {};
    const detail = contentMap[obj.slug] || { sections: [] };
    const sections = detail.sections || [];
    const idx = OBJECTIVES.findIndex((o) => o.slug === obj.slug);
    const prevObj = idx > 0 ? OBJECTIVES[idx - 1] : null;
    const nextObj = idx < OBJECTIVES.length - 1 ? OBJECTIVES[idx + 1] : null;
    const svgMarkup = getObjectiveSvg(obj.iconKey);
    const pillarLabel = sections.length === 1 ? '1 Core Commitment' : `${sections.length} Policy Commitments`;

    const tocHtml = sections
      .map(
        (sec, i) => `
        <button type="button" class="obj-toc__item ${i === 0 ? 'is-active' : ''}" data-pillar-target="pillar-${i}">
          <span class="obj-toc__num">${String(i + 1).padStart(2, '0')}</span>
          <span class="obj-toc__text">${esc(sec.heading)}</span>
        </button>`
      )
      .join('');

    const pillarsHtml = sections
      .map(
        (sec, i) => `
        <article id="pillar-${i}" class="commitment-card">
          <div class="commitment-card__head">
            <span class="commitment-card__num">${String(i + 1).padStart(2, '0')}</span>
            <h2 class="commitment-card__title">${sec.headingHtml}</h2>
          </div>
          <div class="commitment-card__body">
            ${sec.paragraphs.map((p) => `<p>${p}</p>`).join('')}
          </div>
        </article>`
      )
      .join('');

    root.innerHTML = `
      <div class="page-banner page-banner--objective navy-textured union-backdrop">
        <div class="container obj-hero">
          <div class="obj-hero__copy">
            <div class="breadcrumb">
              <button type="button" data-detail-jump="home">Home</button>
              <span>/</span>
              <button type="button" data-detail-jump="objectives">Our Objectives</button>
              <span>/</span>
              <span>Objective ${esc(obj.num)}</span>
            </div>
            <div class="obj-hero__meta">
              <span class="rb-ribbon rb-ribbon--red" style="font-size:0.7rem;padding:0.28rem 0.72rem;">OBJECTIVE ${esc(obj.num)} OF 10</span>
              <span class="obj-hero__count">${esc(pillarLabel)}</span>
            </div>
            <h1 class="page-banner__title">${esc(obj.title)}</h1>
            <div class="obj-hero__actions">
              <button class="btn btn--outline-white btn--sm" type="button" data-detail-jump="objectives">&larr; All 10 Objectives</button>
              <button class="btn btn--crimson btn--sm" type="button" data-detail-jump="join">Join Us &rarr;</button>
            </div>
          </div>

          <div class="obj-hero__emblem is-animating" id="obj-hero-emblem" title="Hover or click to replay emblem animation">
            <div class="objective-stage__grid" aria-hidden="true"></div>
            <div class="objective-stage__corners" aria-hidden="true">
              <span></span><span></span><span></span><span></span>
            </div>
            <div class="objective-stage__svg">${svgMarkup}</div>
          </div>
        </div>
      </div>

      <div class="section section--alabaster">
        <div class="container">
          <div class="obj-detail-layout ${sections.length <= 1 ? 'obj-detail-layout--single' : ''}">
            ${
              sections.length > 1
                ? `
              <aside class="obj-toc-wrap" aria-label="Policy Commitments Index">
                <div class="obj-toc-card">
                  <div class="eyebrow" style="margin-bottom:0.55rem;">ON THIS PAGE</div>
                  <div class="obj-toc-list">${tocHtml}</div>
                </div>
              </aside>`
                : ''
            }

            <div class="obj-commitments-col">
              ${pillarsHtml}

              <div class="obj-pager">
                ${
                  prevObj
                    ? `<button type="button" class="obj-pager__btn obj-pager__btn--prev" data-nav-objective="${esc(prevObj.slug)}">
                        <span class="obj-pager__dir">&larr; Previous · Objective ${esc(prevObj.num)}</span>
                        <span class="obj-pager__name">${esc(prevObj.title)}</span>
                      </button>`
                    : `<button type="button" class="obj-pager__btn obj-pager__btn--prev" data-detail-jump="objectives">
                        <span class="obj-pager__dir">&larr; Overview</span>
                        <span class="obj-pager__name">All 10 National Objectives</span>
                      </button>`
                }
                ${
                  nextObj
                    ? `<button type="button" class="obj-pager__btn obj-pager__btn--next" data-nav-objective="${esc(nextObj.slug)}">
                        <span class="obj-pager__dir">Next · Objective ${esc(nextObj.num)} &rarr;</span>
                        <span class="obj-pager__name">${esc(nextObj.title)}</span>
                      </button>`
                    : `<button type="button" class="obj-pager__btn obj-pager__btn--next" data-detail-jump="papers">
                        <span class="obj-pager__dir">Continue Reading &rarr;</span>
                        <span class="obj-pager__name">Explore All 16 Policy Papers</span>
                      </button>`
                }
              </div>

              <div class="guide-banner navy-textured union-backdrop" style="margin-top:0.5rem;">
                <div>
                  <div class="eyebrow eyebrow--light">RESTORE BRITAIN</div>
                  <h2 class="section-title section-title--light" style="font-size:1.45rem;margin-bottom:0.3rem;">Together, we will Restore Britain.</h2>
                  <p class="section-lead section-lead--light" style="font-size:0.94rem;">Join the party or explore our published policy papers in full.</p>
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
                  <button class="btn btn--crimson btn--sm" type="button" data-detail-jump="join">Join Us &rarr;</button>
                  <button class="btn btn--white btn--sm" type="button" data-detail-jump="papers">Policy Papers</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Wire detail navigation buttons
    root.querySelectorAll('[data-detail-jump]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.detailJump, true));
    });
    root.querySelectorAll('[data-nav-objective]').forEach((btn) => {
      btn.addEventListener('click', () => openObjectiveDetail(btn.dataset.navObjective, true));
    });

    // Click to replay hero emblem animation
    const heroEmblem = document.getElementById('obj-hero-emblem');
    if (heroEmblem) {
      heroEmblem.addEventListener('click', () => {
        heroEmblem.classList.remove('is-animating');
        void heroEmblem.offsetWidth;
        heroEmblem.classList.add('is-animating');
      });
    }

    // Smooth jump & scrollspy for sidebar TOC
    const tocBtns = Array.from(root.querySelectorAll('[data-pillar-target]'));
    tocBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.pillarTarget);
        if (target) {
          const y = target.getBoundingClientRect().top + window.scrollY - 96;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      });
    });

    if ('IntersectionObserver' in window && tocBtns.length > 1) {
      const cards = sections.map((_, i) => document.getElementById('pillar-' + i)).filter(Boolean);
      tocScrollObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              tocBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.pillarTarget === id));
            }
          });
        },
        { rootMargin: '-18% 0px -65% 0px', threshold: 0.01 }
      );
      cards.forEach((c) => tocScrollObserver.observe(c));
    }
  }

  /* ---------- Policy Papers (Direct PDF Downloads, Zero Interim Page) ---------- */
  function renderPapers() {
    const grid = document.getElementById('papers-grid');
    const countEl = document.getElementById('papers-count');
    if (!grid) return;

    const q = paperQuery.trim().toLowerCase();
    const filtered = POLICY_PAPERS.filter((p) => {
      const yearOk = paperYearFilter === 'All' || p.year === paperYearFilter;
      const queryOk = !q || p.title.toLowerCase().includes(q) || p.date.toLowerCase().includes(q);
      return yearOk && queryOk;
    });

    if (countEl) {
      countEl.textContent = `${filtered.length} of ${POLICY_PAPERS.length} Papers`;
    }

    if (!filtered.length) {
      grid.innerHTML = '<div class="card-panel" style="grid-column:1/-1;text-align:center;">No policy papers match your search.</div>';
      return;
    }

    grid.innerHTML = filtered
      .map(
        (p) => `
      <a class="paper-card" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open PDF: ${esc(p.title)}">
        <div class="paper-card__cover">
          <img src="${esc(resolveAsset(p.image))}" alt="${esc(p.title)}" loading="lazy" />
          <span class="paper-card__pdf-badge" aria-hidden="true">PDF</span>
          <span class="paper-card__sheen" aria-hidden="true"></span>
        </div>
        <div class="paper-card__body">
          <div>
            <div class="paper-card__date">${esc(p.date)}</div>
            <h2 class="paper-card__title">${esc(p.title)}</h2>
          </div>
          <div class="paper-card__meta">
            <span>Restore Britain</span>
            <span class="paper-card__cta">Open PDF &nearr;</span>
          </div>
        </div>
      </a>`
      )
      .join('');
  }

  /* ---------- Local Branches Directory & Postcode Lookup ---------- */
  function getBranchEntries() {
    const raw = window.BRANCH_LISTINGS || {};
    return Object.entries(raw).map(([key, val]) => ({
      key,
      name: titleCaseConstituency(key),
      region: val.region || 'United Kingdom',
      constituencyEmail: val.constituencyEmail || null,
      regionEmail: val.regionEmail || val.email || null
    }));
  }

  function normalizeLookup(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[’']/g, '')
      .replace(/&/g, ' and ')
      .replace(/-/g, ' ')
      .replace(/[.,]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function renderBranchCardMarkup(entry) {
    return `
      <div class="branch-result-card">
        <div>
          <div class="eyebrow eyebrow--light" style="margin-bottom:0.35rem;">CONSTITUENCY · ${esc(entry.region)}</div>
          <h3 style="margin:0 0 0.45rem;font-family:var(--font-display);font-size:1.35rem;font-weight:900;">${esc(entry.name)}</h3>
          ${
            entry.constituencyEmail
              ? `<p style="margin:0;color:rgba(255,255,255,0.85);font-size:0.92rem;">Your constituency has a local branch. You can contact the local team directly.</p>`
              : `<p style="margin:0;color:rgba(255,255,255,0.82);font-size:0.92rem;">We're in the process of setting up a local branch for your constituency.${entry.regionEmail ? ' Contact your regional team below.' : ''}</p>`
          }
        </div>
        <div style="display:flex;flex-direction:column;gap:0.5rem;min-width:240px;">
          ${
            entry.constituencyEmail
              ? `<a href="mailto:${esc(entry.constituencyEmail)}" class="btn btn--crimson btn--sm">Email ${esc(entry.constituencyEmail)}</a>`
              : ''
          }
          ${
            entry.regionEmail
              ? `<a href="mailto:${esc(entry.regionEmail)}" class="btn btn--outline-white btn--sm">Regional: ${esc(entry.regionEmail)}</a>`
              : ''
          }
        </div>
      </div>`;
  }

  function renderBranchesDirectory() {
    const entries = getBranchEntries();
    const activeCount = entries.filter((e) => e.constituencyEmail).length;
    const regions = ['All', ...Array.from(new Set(entries.map((e) => e.region))).sort()];

    const statTotal = document.getElementById('branch-stat-total');
    const statActive = document.getElementById('branch-stat-active');
    const statRegions = document.getElementById('branch-stat-regions');
    if (statTotal) statTotal.textContent = entries.length.toLocaleString();
    if (statActive) statActive.textContent = activeCount.toLocaleString();
    if (statRegions) statRegions.textContent = String(regions.length - 1);

    const regionBar = document.getElementById('branch-region-bar');
    if (regionBar) {
      regionBar.innerHTML = regions
        .map(
          (r) =>
            `<button type="button" class="filter-pill ${r === activeBranchRegion ? 'is-active' : ''}" data-region="${esc(r)}">${esc(r)}</button>`
        )
        .join('');
      regionBar.querySelectorAll('[data-region]').forEach((b) => {
        b.addEventListener('click', () => {
          activeBranchRegion = b.dataset.region;
          renderBranchesDirectory();
        });
      });
    }

    const dirGrid = document.getElementById('branch-directory-grid');
    if (!dirGrid) return;

    const filtered = entries.filter((e) => {
      const regionOk = activeBranchRegion === 'All' || e.region === activeBranchRegion;
      return regionOk && e.constituencyEmail;
    });

    const shown = filtered.slice(0, 36);
    dirGrid.innerHTML =
      shown
        .map(
          (e) => `
        <div class="branch-dir-card">
          <span class="branch-dir-card__region">${esc(e.region)}</span>
          <h4 class="branch-dir-card__name">${esc(e.name)}</h4>
          <a class="branch-dir-card__email" href="mailto:${esc(e.constituencyEmail)}">${esc(e.constituencyEmail)}</a>
        </div>`
        )
        .join('') +
      (filtered.length > shown.length
        ? `<div class="branch-dir-card" style="justify-content:center;align-items:center;text-align:center;background:var(--alabaster);">
            <strong style="color:var(--navy-900);font-family:var(--font-display);">+${filtered.length - shown.length} more active branches</strong>
            <span style="font-size:0.8rem;color:var(--slate-500);">Use the postcode or constituency search above to find yours.</span>
          </div>`
        : '');
  }

  async function handleBranchSearch(e) {
    e.preventDefault();
    const input = document.getElementById('branch-postcode-input');
    const box = document.getElementById('branch-result-box');
    if (!input || !box) return;

    const raw = input.value.trim();
    if (!raw) return;

    const entries = getBranchEntries();
    const norm = normalizeLookup(raw);

    const nameMatches = entries.filter((item) => normalizeLookup(item.key).includes(norm));
    if (nameMatches.length > 0 && !/^[a-z]{1,2}\d/i.test(raw)) {
      box.innerHTML = nameMatches.slice(0, 4).map(renderBranchCardMarkup).join('<div style="height:0.75rem;"></div>');
      return;
    }

    box.innerHTML = '<div class="card-panel" style="padding:1rem 1.25rem;">Looking up postcode…</div>';
    try {
      const cleaned = raw.replace(/\s+/g, '').toUpperCase();
      const res = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(cleaned)}`);
      const data = await res.json();
      if (res.ok && data?.result?.parliamentary_constituency) {
        const constName = data.result.parliamentary_constituency;
        const found = entries.find((item) => normalizeLookup(item.key) === normalizeLookup(constName));
        if (found) {
          box.innerHTML = renderBranchCardMarkup(found);
          return;
        }
        box.innerHTML = renderBranchCardMarkup({
          name: constName,
          region: data.result.region || 'United Kingdom',
          constituencyEmail: null,
          regionEmail: 'info@restorebritain.org.uk'
        });
        return;
      }
    } catch (_) {}

    if (nameMatches.length > 0) {
      box.innerHTML = nameMatches.slice(0, 4).map(renderBranchCardMarkup).join('<div style="height:0.75rem;"></div>');
      return;
    }

    box.innerHTML = `<div class="card-panel card-panel--warning" style="padding:1rem 1.25rem;">Could not match "<strong>${esc(raw)}</strong>". Enter a valid UK postcode (when online) or type your constituency name (e.g. <em>Southend</em>, <em>Great Yarmouth</em>, <em>Canterbury</em>) for instant offline search.</div>`;
  }

  /* ---------- Donate Controls ---------- */
  function updateDonateSummary() {
    const el = document.getElementById('donate-summary-amount');
    if (!el) return;
    if (selectedDonation && selectedDonation >= 0.01) {
      el.textContent = `£${Number(selectedDonation).toLocaleString('en-GB', { minimumFractionDigits: selectedDonation % 1 ? 2 : 0 })}`;
    } else {
      el.textContent = '£Please select an amount';
    }
  }

  /* ---------- Scroll Progress & Sticky Header Polish ---------- */
  let scrollRafPending = false;
  function updateScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    const header = document.querySelector('.site-header');
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (bar) bar.style.width = pct.toFixed(2) + '%';
    if (header) header.classList.toggle('is-scrolled', scrollTop > 18);
  }

  function onScroll() {
    if (!scrollRafPending) {
      scrollRafPending = true;
      window.requestAnimationFrame(() => {
        updateScrollProgress();
        scrollRafPending = false;
      });
    }
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    document.getElementById('brand-home-btn')?.addEventListener('click', () => switchTab('home'));

    document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.jumpTab));
    });

    document.querySelectorAll('.mobile-pill-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
      document.getElementById('main-nav')?.classList.toggle('is-open');
    });

    window.addEventListener('hashchange', routeFromHash);
    window.addEventListener('scroll', onScroll, { passive: true });

    // Hero controls
    document.getElementById('gallery-prev')?.addEventListener('click', () => goToSlide(slideIdx - 1));
    document.getElementById('gallery-next')?.addEventListener('click', () => goToSlide(slideIdx + 1));
    document.getElementById('gallery-toggle')?.addEventListener('click', (e) => {
      slidePaused = !slidePaused;
      e.currentTarget.textContent = slidePaused ? '▶' : '❚❚';
      e.currentTarget.setAttribute('aria-label', slidePaused ? 'Play slideshow' : 'Pause slideshow');
      document.querySelectorAll('.gallery-thumb').forEach((el) => el.classList.toggle('is-paused', slidePaused));
      if (slidePaused) clearInterval(slideTimer);
      else startSlideTimer();
    });

    // Touch swipe on hero
    const heroEl = document.querySelector('.hero-splash');
    if (heroEl) {
      let sx = 0;
      let sy = 0;
      heroEl.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) {
          sx = e.touches[0].clientX;
          sy = e.touches[0].clientY;
        }
      }, { passive: true });
      heroEl.addEventListener('touchend', (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
          goToSlide(dx < 0 ? slideIdx + 1 : slideIdx - 1);
        }
      }, { passive: true });
    }

    // Policy papers search & filter
    document.getElementById('papers-search-input')?.addEventListener('input', (e) => {
      paperQuery = e.target.value;
      renderPapers();
    });
    document.querySelectorAll('[data-paper-year]').forEach((btn) => {
      btn.addEventListener('click', () => {
        paperYearFilter = btn.dataset.paperYear;
        document.querySelectorAll('[data-paper-year]').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderPapers();
      });
    });

    // Branches search
    document.getElementById('branch-search-form')?.addEventListener('submit', handleBranchSearch);

    // Donate amount selector
    document.querySelectorAll('.amount-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedDonation = Number(btn.dataset.amount);
        document.querySelectorAll('.amount-btn').forEach((b) => b.classList.toggle('is-selected', b === btn));
        const customInput = document.getElementById('donate-other-amount');
        if (customInput) customInput.value = '';
        updateDonateSummary();
      });
    });

    document.getElementById('donate-other-amount')?.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      if (!isNaN(val) && val >= 0.01) {
        selectedDonation = val;
        document.querySelectorAll('.amount-btn').forEach((b) => b.classList.remove('is-selected'));
      } else {
        selectedDonation = 0;
      }
      updateDonateSummary();
    });

    document.querySelectorAll('.pay-methods').forEach((group) => {
      group.querySelectorAll('.pay-method-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          group.querySelectorAll('.pay-method-btn').forEach((b) => b.classList.toggle('is-selected', b === btn));
        });
      });
    });

    // Launch Speech click-to-play facade
    document.getElementById('launch-video-trigger')?.addEventListener('click', () => {
      const wrap = document.getElementById('launch-video-embed');
      const vid = wrap?.dataset.videoId || '8UoSagw9ALA';
      if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
        wrap.innerHTML = `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(vid)}?rel=0&autoplay=1" title="Rupert Lowe - Restore Britain Launch Speech" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      } else {
        window.open(`https://www.youtube.com/watch?v=${encodeURIComponent(vid)}`, '_blank', 'noopener,noreferrer');
      }
    });

    // Local preview form confirmations
    ['home-contact-form', 'contact-page-form', 'donate-form', 'join-form'].forEach((fid) => {
      document.getElementById(fid)?.addEventListener('submit', (e) => {
        e.preventDefault();
        const fb = e.currentTarget.querySelector('.form-feedback');
        if (fb) {
          fb.style.display = 'block';
          fb.textContent = 'Local redesign preview: form validated cleanly. In production this connects directly to NationBuilder / Stripe.';
        }
      });
    });
  }

  function boot() {
    document.querySelectorAll('img[data-asset]').forEach((img) => {
      img.src = resolveAsset(img.dataset.asset);
    });

    renderHero();
    renderObjectives();
    renderPapers();
    renderBranchesDirectory();
    updateDonateSummary();
    bindEvents();
    routeFromHash();
    updateScrollProgress();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
