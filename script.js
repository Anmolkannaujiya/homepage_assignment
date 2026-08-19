/**
 * RoboFlow — script.js
 *
 * Modules:
 *  1. Mobile navigation
 *  2. Navbar scroll behaviour
 *  3. Workcell component interaction
 *  4. Product dashboard tabs
 *  5. Scroll reveal (IntersectionObserver)
 *  6. Workflow line animation
 *  7. Easter egg
 */

/* ─── 1. MOBILE NAVIGATION ────────────────────────────────── */
(function initMobileNav() {
  const hamburger   = document.getElementById('hamburger-btn');
  const mobileNav   = document.getElementById('mobile-nav');
  const closeBtn    = document.getElementById('mobile-nav-close');
  const mobileLinks = mobileNav.querySelectorAll('a');

  function openNav() {
    mobileNav.style.display = 'flex';
    // force reflow before adding class so transition fires
    requestAnimationFrame(() => mobileNav.classList.add('open'));
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeNav() {
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    // hide after transition
    mobileNav.addEventListener('transitionend', () => {
      if (!mobileNav.classList.contains('open')) {
        mobileNav.style.display = '';
      }
    }, { once: true });
    hamburger.focus();
  }

  hamburger.addEventListener('click', openNav);
  closeBtn.addEventListener('click', closeNav);

  mobileLinks.forEach(link => link.addEventListener('click', closeNav));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      closeNav();
    }
  });
})();


/* ─── 2. NAVBAR SCROLL BEHAVIOUR ──────────────────────────── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  let ticking = false;

  function updateNavbar() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }, { passive: true });
})();


/* ─── 3. WORKCELL COMPONENT INTERACTION ───────────────────── */
(function initWorkcell() {
  const components = {
    'wc-robot': {
      title: 'ROBOT ARM',
      status: 'READY',
      items: [
        { label: 'Axes', value: '6', sub: 'DOF' },
        { label: 'Payload', value: '10 kg', sub: 'Max' },
        { label: 'State', value: 'Idle', sub: 'Standby' }
      ]
    },
    'wc-vision': {
      title: 'VISION SYSTEM',
      status: 'ACTIVE',
      items: [
        { label: 'Mode', value: 'Detect', sub: 'Object' },
        { label: 'Latency', value: '18 ms', sub: 'Current' },
        { label: 'FPS', value: '60', sub: 'Capture' }
      ]
    },
    'wc-conveyor': {
      title: 'CONVEYOR',
      status: 'RUNNING',
      items: [
        { label: 'Speed', value: '0.8 m/s', sub: 'Belt' },
        { label: 'Status', value: 'Active', sub: 'Running' },
        { label: 'Parts', value: '3', sub: 'In Zone' }
      ]
    }
  };

  const panel     = document.getElementById('wc-info-panel');
  const panelTitle  = document.getElementById('wcp-title');
  const panelStatus = document.getElementById('wcp-status');
  const panelGrid   = document.getElementById('wcp-grid');

  let activeId = null;

  function showPanel(id) {
    const data = components[id];
    if (!data) return;

    // Update panel content
    panelTitle.textContent = data.title;
    panelStatus.textContent = data.status;
    panelGrid.innerHTML = data.items.map(item => `
      <div class="wc-info-item">
        <div class="wc-info-item__label">${item.label}</div>
        <div class="wc-info-item__value">${item.value}</div>
        <div class="wc-info-item__sub">${item.sub}</div>
      </div>
    `).join('');

    panel.classList.add('visible');
  }

  function hidePanel() {
    panel.classList.remove('visible');
    activeId = null;
  }

  Object.keys(components).forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;

    // Hover
    el.addEventListener('mouseenter', () => {
      if (activeId !== id) {
        clearActiveComponents();
        el.classList.add('active');
        showPanel(id);
        activeId = id;
      }
    });

    el.addEventListener('mouseleave', () => {
      if (activeId === id) {
        el.classList.remove('active');
        hidePanel();
      }
    });

    // Click / tap (for mobile and keyboard)
    el.addEventListener('click', () => {
      if (activeId === id) {
        el.classList.remove('active');
        hidePanel();
      } else {
        clearActiveComponents();
        el.classList.add('active');
        showPanel(id);
        activeId = id;
      }
    });

    // Keyboard accessibility
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.click();
      }
    });
  });

  function clearActiveComponents() {
    Object.keys(components).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.remove('active');
    });
  }

  // Close panel when clicking outside workcell
  document.addEventListener('click', (e) => {
    if (activeId && !e.target.closest('#workcell')) {
      clearActiveComponents();
      hidePanel();
    }
  });
})();


/* ─── 4. PRODUCT DASHBOARD TABS ───────────────────────────── */
(function initDashboardTabs() {
  const pipelines = {
    robot: {
      label: 'Robot Control',
      steps: [
        { name: 'Target',        sub: 'Workspace coordinate',  active: false },
        { name: 'Motion Plan',   sub: 'Path generation',       active: true  },
        { name: 'Trajectory',    sub: 'Joint interpolation',   active: false },
        { name: 'Execution',     sub: 'Controller output',     active: false }
      ]
    },
    vision: {
      label: 'Vision Pipeline',
      steps: [
        { name: 'Camera',        sub: 'Frame capture',         active: false },
        { name: 'Detection',     sub: 'Object localisation',   active: true  },
        { name: 'Classification',sub: 'Category inference',    active: false },
        { name: 'Decision',      sub: 'Action trigger',        active: false }
      ]
    },
    conveyor: {
      label: 'Material Flow',
      steps: [
        { name: 'Input',         sub: 'Part entry zone',       active: false },
        { name: 'Inspection',    sub: 'Vision scan zone',      active: true  },
        { name: 'Sorting',       sub: 'Robot pick zone',       active: false },
        { name: 'Output',        sub: 'Bin placement',         active: false }
      ]
    },
    gripper: {
      label: 'End Effector',
      steps: [
        { name: 'Approach',      sub: 'Pre-grasp position',    active: false },
        { name: 'Grip',          sub: 'Finger closure',        active: true  },
        { name: 'Lift',          sub: 'Vertical retract',      active: false },
        { name: 'Release',       sub: 'Part placement',        active: false }
      ]
    }
  };

  const tabs        = document.querySelectorAll('.dashboard__component-tab');
  const stepsEl     = document.getElementById('pipeline-steps');
  const labelEl     = document.getElementById('pipeline-label');
  const viewLabelEl = document.getElementById('pipeline-view-label');

  function renderPipeline(key) {
    const pipeline = pipelines[key];
    if (!pipeline) return;

    labelEl.textContent = 'Pipeline';
    viewLabelEl.textContent = pipeline.label;

    const html = pipeline.steps.map((step, index) => {
      const isLast = index === pipeline.steps.length - 1;
      return `
        <div class="pipeline-step${step.active ? ' active-step' : ''}">
          <div class="pipeline-step__content">
            <div class="pipeline-step__name">${step.name}</div>
            <div class="pipeline-step__sub">${step.sub}</div>
          </div>
          ${!isLast ? `
          <div class="pipeline-connector">
            <div class="pipeline-connector__line"></div>
          </div>` : ''}
        </div>
      `;
    }).join('');

    stepsEl.innerHTML = html;
  }

  function activateTab(tab) {
    tabs.forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-pressed', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-pressed', 'true');
    renderPipeline(tab.dataset.component);
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateTab(tab);
      }
    });
  });

  // Initial render
  const defaultTab = document.querySelector('.dashboard__component-tab.active');
  if (defaultTab) renderPipeline(defaultTab.dataset.component);
})();


/* ─── 5. SCROLL REVEAL ────────────────────────────────────── */
(function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');

  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
})();


/* ─── 6. WORKFLOW LINE ANIMATION ──────────────────────────── */
(function initWorkflowAnimation() {
  const line = document.getElementById('workflow-line');
  if (!line) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // small delay so user sees the line animate in
          setTimeout(() => line.classList.add('animated'), 300);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  const workflowSection = document.getElementById('workflow');
  if (workflowSection) observer.observe(workflowSection);
})();


/* ─── 7. EASTER EGG ──────────────────────────────────────── */
(function initEasterEgg() {
  const logo     = document.getElementById('navbar-logo');
  const overlay  = document.getElementById('easter-egg');
  const closeBtn = document.getElementById('easter-egg-close');
  let clickCount = 0;
  let resetTimer = null;

  if (!logo || !overlay) return;

  logo.addEventListener('click', (e) => {
    // Only trigger easter egg if not navigating (i.e., already at top)
    clickCount++;

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => { clickCount = 0; }, 2500);

    if (clickCount >= 5) {
      clickCount = 0;
      overlay.classList.add('visible');
      closeBtn.focus();
    }
  });

  function closeEgg() {
    overlay.classList.remove('visible');
    logo.focus();
  }

  closeBtn.addEventListener('click', closeEgg);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('visible')) {
      closeEgg();
    }
  });
})();
