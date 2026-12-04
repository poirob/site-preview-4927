/* ==========================================================================
   RESTORE BRITAIN — NATIONAL WEBSITE REDESIGN CONCEPT (LOCAL ONLY)
   Verbatim content & exact structure powered by a clean interactive shell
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
      title: 'Reverse Mass Immigration.',
      image: 'assets/objectives/deport.png',
      url: 'https://www.restorebritain.org.uk/immigration_border_control'
    },
    {
      num: '02',
      title: "Reward the Nation's Grafters.",
      image: 'assets/objectives/economy.png',
      url: 'https://www.restorebritain.org.uk/economy_taxation'
    },
    {
      num: '03',
      title: 'Put British Interests First.',
      image: 'assets/objectives/foreign.png',
      url: 'https://www.restorebritain.org.uk/foreign_policy'
    },
    {
      num: '04',
      title: 'Rebuild Britain’s Industry, Infrastructure, and Energy Security.',
      image: 'assets/objectives/infrastructure.png',
      url: 'https://www.restorebritain.org.uk/environment_infrastructure'
    },
    {
      num: '05',
      title: 'Restore Britain’s Social and Cultural Foundations.',
      image: 'assets/objectives/burqa.png',
      url: 'https://www.restorebritain.org.uk/cultural_identity_social_issues'
    },
    {
      num: '06',
      title: 'Make Britain Safe Again.',
      image: 'assets/objectives/legal.png',
      url: 'https://www.restorebritain.org.uk/law_order_criminal_justice'
    },
    {
      num: '07',
      title: 'Restore the National Health Service.',
      image: 'assets/objectives/nhs.png',
      url: 'https://www.restorebritain.org.uk/healthcare'
    },
    {
      num: '08',
      title: 'Restore Civil Liberties.',
      image: 'assets/objectives/civil-liberties.png',
      url: 'https://www.restorebritain.org.uk/restore_civil_liberties'
    },
    {
      num: '09',
      title: 'Restore a Pro-British Education System.',
      image: 'assets/objectives/education.png',
      url: 'https://www.restorebritain.org.uk/education'
    },
    {
      num: '10',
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
      url: 'https://www.restorebritain.org.uk/a_roadmap_for_restoring_public_trust'
    },
    {
      title: 'A Home Fit for Heroes',
      date: 'Oct 30, 2026',
      year: '2026',
      image: 'assets/papers/paper-02-veterans.jpg',
      url: 'https://www.restorebritain.org.uk/a_home_fit_for_heroes'
    },
    {
      title: 'Regulating e-bikes for commercial use',
      date: 'Oct 20, 2026',
      year: '2026',
      image: 'assets/papers/paper-03-ebikes.jpg',
      url: 'https://www.restorebritain.org.uk/regulating_e_bikes_for_commercial_use'
    },
    {
      title: 'The New Illegal Arrivals Detention Estate',
      date: 'Oct 12, 2026',
      year: '2026',
      image: 'assets/papers/paper-04-detention.jpg',
      url: 'https://www.restorebritain.org.uk/the_new_illegal_arrivals_detention_estate'
    },
    {
      title: 'Abolish Student Loan Interest',
      date: 'Sep 25, 2026',
      year: '2026',
      image: 'assets/papers/paper-05-student-loans.jpg',
      url: 'https://www.restorebritain.org.uk/abolish_student_loan_interest'
    },
    {
      title: "Restoring Britain's Maritime Domain",
      date: 'Sep 24, 2026',
      year: '2026',
      image: 'assets/papers/paper-06-maritime.jpg',
      url: 'https://www.restorebritain.org.uk/restoring_britain_s_maritime_domain'
    },
    {
      title: 'The Return of Caveat Emptor',
      date: 'Sep 10, 2026',
      year: '2026',
      image: 'assets/papers/paper-07-caveat-emptor.jpg',
      url: 'https://www.restorebritain.org.uk/the_return_of_caveat_emptor'
    },
    {
      title: "Restore Britain's Philosophy of National Belonging",
      date: 'Sep 02, 2026',
      year: '2026',
      image: 'assets/papers/paper-08-belonging.jpg',
      url: 'https://www.restorebritain.org.uk/restore_britain_s_philosophy_of_national_belonging'
    },
    {
      title: 'The Wealth of Our Nation',
      date: 'Aug 03, 2026',
      year: '2026',
      image: 'assets/papers/paper-09-wealth.jpg',
      url: 'https://www.restorebritain.org.uk/the_wealth_of_our_nation'
    },
    {
      title: 'Policy on School Fines',
      date: 'Jul 24, 2026',
      year: '2026',
      image: 'assets/papers/paper-10-school-fines.jpg',
      url: 'https://www.restorebritain.org.uk/policy_on_school_fines'
    },
    {
      title: 'Policing Policy Paper',
      date: 'Jul 01, 2026',
      year: '2026',
      image: 'assets/papers/paper-11-policing.jpg',
      url: 'https://www.restorebritain.org.uk/policing_policy_paper'
    },
    {
      title: 'Energy Policy Paper',
      date: 'May 20, 2026',
      year: '2026',
      image: 'assets/papers/paper-12-energy.jpg',
      url: 'https://www.restorebritain.org.uk/energy_policy_paper'
    },
    {
      title: 'Abolish Inheritance Tax',
      date: 'Mar 17, 2026',
      year: '2026',
      image: 'assets/papers/paper-13-iht.jpg',
      url: 'https://www.restorebritain.org.uk/policy_paper_abolish_inheritance_tax'
    },
    {
      title: 'Retaking the English Castle',
      date: 'Feb 25, 2026',
      year: '2026',
      image: 'assets/papers/paper-14-english-castle.jpg',
      url: 'https://www.restorebritain.org.uk/policy_paper_retaking_the_english_castle'
    },
    {
      title: 'Restoring the British Pub',
      date: 'Jan 07, 2026',
      year: '2026',
      image: 'assets/papers/paper-15-british-pub.jpg',
      url: 'https://www.restorebritain.org.uk/restoring_the_british_pub'
    },
    {
      title: 'Mass Deportations',
      date: 'Oct 09, 2025',
      year: '2025',
      image: 'assets/papers/paper-16-mass-deportations.jpg',
      url: 'https://www.restorebritain.org.uk/pp_mass_deportations_legitimacy_legality_and_logistics'
    }
  ];

  let activeTab = 'home';
  let slideIdx = 0;
  let slidePaused = false;
  let slideTimer = null;
  let paperYearFilter = 'All';
  let paperQuery = '';
  let activeBranchRegion = 'All';
  let selectedDonation = 50;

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

  function titleCaseConstituency(key) {
    const small = new Set(['and', 'of', 'the', 'in', 'on', 'upon', 'under', 'with', 'by', 'le', 'de']);
    return key
      .split(/\s+/)
      .map((w, i) => (i > 0 && small.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
      .join(' ');
  }

  /* ---------- Navigation ---------- */
  function switchTab(tabId, pushHash = true) {
    const valid = ['home', 'objectives', 'papers', 'whistleblowing', 'foi', 'branches', 'contact', 'donate', 'join'];
    if (!valid.includes(tabId)) tabId = 'home';
    activeTab = tabId;

    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('is-active', p.id === 'panel-' + tabId);
    });

    document.querySelectorAll('[data-tab]').forEach((el) => {
      const target = el.dataset.tab;
      const isMatch =
        target === tabId ||
        (target === 'policies-group' && (tabId === 'objectives' || tabId === 'papers')) ||
        (target === 'investigations-group' && (tabId === 'whistleblowing' || tabId === 'foi'));
      el.classList.toggle('is-active', isMatch);
      if (isMatch && el.classList.contains('mobile-pill-tab')) {
        el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });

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

    if (pushHash) {
      try {
        history.replaceState(null, '', '#' + tabId);
      } catch (_) {}
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

    document.querySelectorAll('.hero-slide').forEach((el, i) => el.classList.toggle('is-active', i === slideIdx));
    document.querySelectorAll('.gallery-thumb').forEach((el, i) => el.classList.toggle('is-active', i === slideIdx));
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

  /* ---------- Our Objectives ---------- */
  function renderObjectives() {
    const grid = document.getElementById('objectives-grid');
    if (!grid) return;

    grid.innerHTML = OBJECTIVES.map(
      (obj) => `
      <a class="objective-card" href="${esc(obj.url)}" target="_blank" rel="noopener noreferrer">
        <div class="objective-card__media">
          <span class="objective-card__num">${esc(obj.num)}</span>
          <img src="${esc(resolveAsset(obj.image))}" alt="${esc(obj.title)}" loading="lazy" />
        </div>
        <div class="objective-card__body">
          <h2 class="objective-card__title">${esc(obj.title)}</h2>
          <span class="objective-card__cta">Read Objective &nearr;</span>
        </div>
      </a>`
    ).join('');
  }

  /* ---------- Policy Papers ---------- */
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
      <a class="paper-card" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">
        <div class="paper-card__cover">
          <img src="${esc(resolveAsset(p.image))}" alt="${esc(p.title)}" loading="lazy" />
        </div>
        <div class="paper-card__body">
          <div>
            <div class="paper-card__date">${esc(p.date)}</div>
            <h2 class="paper-card__title">${esc(p.title)}</h2>
          </div>
          <div class="paper-card__meta">
            <span>Restore Britain</span>
            <span style="color:var(--crimson-600);">Read Paper &nearr;</span>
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

    // 1. Check direct constituency name match first (works 100% offline!)
    const nameMatches = entries.filter((item) => normalizeLookup(item.key).includes(norm));
    if (nameMatches.length > 0 && !/^[a-z]{1,2}\d/i.test(raw)) {
      box.innerHTML = nameMatches.slice(0, 4).map(renderBranchCardMarkup).join('<div style="height:0.75rem;"></div>');
      return;
    }

    // 2. UK postcode lookup via postcodes.io (exact same API used on live site)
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
    } catch (_) {
      // Offline fallback: explain how to search by constituency name
    }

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

    // Hero controls
    document.getElementById('gallery-prev')?.addEventListener('click', () => goToSlide(slideIdx - 1));
    document.getElementById('gallery-next')?.addEventListener('click', () => goToSlide(slideIdx + 1));
    document.getElementById('gallery-toggle')?.addEventListener('click', (e) => {
      slidePaused = !slidePaused;
      e.currentTarget.textContent = slidePaused ? '▶' : '❚❚';
      e.currentTarget.setAttribute('aria-label', slidePaused ? 'Play slideshow' : 'Pause slideshow');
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

    // Launch Speech click-to-play facade (embeds on http(s), opens official YouTube tab cleanly on file://)
    document.getElementById('launch-video-trigger')?.addEventListener('click', () => {
      const wrap = document.getElementById('launch-video-embed');
      const vid = wrap?.dataset.videoId || '8UoSagw9ALA';
      if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
        wrap.innerHTML = `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(vid)}?rel=0&autoplay=1" title="Rupert Lowe - Restore Britain Launch Speech" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      } else {
        window.open(`https://www.youtube.com/watch?v=${encodeURIComponent(vid)}`, '_blank', 'noopener,noreferrer');
      }
    });

    // Local preview form confirmations (no external submission)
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
    // Hydrate embedded static logos when in standalone single-file mode
    document.querySelectorAll('img[data-asset]').forEach((img) => {
      img.src = resolveAsset(img.dataset.asset);
    });

    renderHero();
    renderObjectives();
    renderPapers();
    renderBranchesDirectory();
    updateDonateSummary();
    bindEvents();

    const hash = window.location.hash.replace('#', '');
    if (hash) switchTab(hash, false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
