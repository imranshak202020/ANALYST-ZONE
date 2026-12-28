/* ============================================================
   Analyst Zone — Shared Navigation, Modals, Session Pill & Tools
   ============================================================ */
(function () {
  // ---------- Shared CSS for Mobile Drawer, Modals, Lightbox & Calc ----------
  const css = document.createElement('style');
  css.textContent = `
    .az-live-pill{
      display:inline-flex;align-items:center;gap:6px;
      font-family:'DM Mono',monospace;font-size:11px;
      padding:5px 10px;border-radius:20px;
      border:1px solid rgba(78,203,113,.35);
      background:rgba(78,203,113,.08);color:#4ecb71;
      text-decoration:none;cursor:pointer;white-space:nowrap;
      transition:.15s;
    }
    .az-live-pill:hover{border-color:#c9a84c;color:#c9a84c;}
    .az-live-pill .az-dot{width:6px;height:6px;border-radius:50%;background:#4ecb71;box-shadow:0 0 6px #4ecb71;animation:azPulse 2s infinite;}
    @keyframes azPulse{0%,100%{opacity:1;}50%{opacity:.45;}}

    .az-menu-btn{
      display:none;background:#12151c;border:1px solid #242a35;color:#e9e7de;
      border-radius:7px;padding:7px 11px;font-size:16px;cursor:pointer;line-height:1;
    }
    .az-menu-btn:hover{border-color:#c9a84c;color:#c9a84c;}
    @media(max-width:860px){
      .navlinks > a:not(.cta), .navlinks > .join-dropdown{display:none !important;}
      .az-menu-btn{display:inline-flex;align-items:center;justify-content:center;}
    }

    #az-mobile-drawer{
      position:fixed;inset:0;z-index:9990;background:rgba(0,0,0,.65);
      display:none;justify-content:flex-end;
    }
    #az-mobile-drawer.open{display:flex;}
    #az-mobile-drawer .panel{
      width:270px;max-width:84vw;height:100%;background:#12151c;
      border-left:1px solid #242a35;padding:20px 18px;display:flex;flex-direction:column;gap:8px;
      overflow-y:auto;font-family:'Inter',sans-serif;
    }
    #az-mobile-drawer .head{
      display:flex;align-items:center;justify-content:space-between;
      padding-bottom:14px;border-bottom:1px solid #242a35;margin-bottom:6px;
    }
    #az-mobile-drawer .head span{font-weight:700;font-size:14px;color:#c9a84c;letter-spacing:.5px;}
    #az-mobile-drawer .close{background:none;border:none;color:#8b93a1;font-size:24px;cursor:pointer;padding:0 6px;}
    #az-mobile-drawer a{
      display:flex;align-items:center;justify-content:space-between;
      padding:11px 12px;border-radius:8px;color:#e9e7de;text-decoration:none;font-size:14px;font-weight:500;
      border:1px solid transparent;
    }
    #az-mobile-drawer a:hover, #az-mobile-drawer a.active{
      background:rgba(201,168,76,.1);border-color:rgba(201,168,76,.3);color:#c9a84c;
    }
    #az-mobile-drawer .sep{height:1px;background:#242a35;margin:6px 0;}

    #az-info-modal{
      position:fixed;inset:0;z-index:10002;background:rgba(0,0,0,.72);
      display:none;align-items:center;justify-content:center;padding:16px;
    }
    #az-info-modal.open{display:flex;}
    #az-info-modal .box{
      background:#12151c;border:1px solid #242a35;border-radius:14px;
      width:100%;max-width:520px;max-height:88vh;overflow:hidden;
      display:flex;flex-direction:column;box-shadow:0 24px 60px rgba(0,0,0,.6);
      font-family:'Inter',sans-serif;color:#e9e7de;
    }
    #az-info-modal .mhead{
      display:flex;align-items:center;justify-content:space-between;
      padding:16px 20px;border-bottom:1px solid #242a35;background:#171b24;
    }
    #az-info-modal .mhead h3{margin:0;font-size:15px;color:#c9a84c;font-weight:700;letter-spacing:.3px;}
    #az-info-modal .mclose{background:none;border:none;color:#8b93a1;font-size:22px;cursor:pointer;line-height:1;padding:2px 6px;}
    #az-info-modal .mclose:hover{color:#c9a84c;}
    #az-info-modal .mbody{padding:20px;overflow-y:auto;font-size:13.5px;line-height:1.7;color:#c9c6d8;}
    #az-info-modal .mbody p{margin:0 0 12px;}
    #az-info-modal .mbody ul{margin:0 0 14px;padding-left:18px;}
    #az-info-modal .mbody li{margin-bottom:6px;}
    #az-info-modal .mbody .az-btn-row{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;}
    #az-info-modal .mbody a.az-cta{
      display:inline-flex;align-items:center;gap:6px;padding:9px 15px;border-radius:7px;
      background:#c9a84c;color:#0d0f14;font-weight:600;text-decoration:none;font-size:13px;
    }
    #az-info-modal .mbody a.az-cta.ghost{
      background:transparent;border:1px solid #242a35;color:#e9e7de;
    }
    #az-info-modal .mbody a.az-cta.ghost:hover{border-color:#c9a84c;color:#c9a84c;}

    /* Calculator inside modal */
    .az-calc-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;}
    .az-calc-grid label{display:block;font-family:'DM Mono',monospace;font-size:11px;color:#8b93a1;margin-bottom:4px;}
    .az-calc-grid input, .az-calc-grid select{
      width:100%;background:#171b24;border:1px solid #242a35;color:#e9e7de;
      border-radius:7px;padding:9px 10px;font-family:'DM Mono',monospace;font-size:13px;outline:none;
    }
    .az-calc-grid input:focus, .az-calc-grid select:focus{border-color:#c9a84c;}
    .az-calc-res{
      display:grid;grid-template-columns:repeat(2,1fr);gap:10px;
      background:#0d0f14;border:1px solid #242a35;border-radius:10px;padding:14px;
    }
    .az-calc-res .item .k{font-family:'DM Mono',monospace;font-size:10.5px;color:#8b93a1;text-transform:uppercase;}
    .az-calc-res .item .v{font-family:'DM Mono',monospace;font-size:18px;font-weight:700;color:#c9a84c;margin-top:3px;}
    .az-calc-res .item.g .v{color:#4ecb71;}
  `;
  document.head.appendChild(css);

  // ---------- Live Session Detection (UTC-anchored) ----------
  const SESSIONS = [
    { name: 'Sydney', start: 22, end: 7 },
    { name: 'Tokyo', start: 0, end: 9 },
    { name: 'London', start: 8, end: 17 },
    { name: 'NY', start: 13, end: 22 }
  ];
  window.azGetActiveSessions = function () {
    const h = new Date().getUTCHours();
    return SESSIONS.filter(s => s.end > s.start ? (h >= s.start && h < s.end) : (h >= s.start || h < s.end)).map(s => s.name);
  };
  function updateSessionPills() {
    const active = window.azGetActiveSessions();
    const label = active.length ? (active.join(' • ') + ' Live') : 'Market Quiet';
    document.querySelectorAll('[data-az-session-pill]').forEach(el => {
      const txt = el.querySelector('.az-sess-txt');
      if (txt) txt.textContent = label;
    });
  }

  // ---------- History-Safe Overlay Helper (1-step Back button everywhere) ----------
  const __azOverlayClosers = {};
  window.azPushOverlay = function (id, closeFn) {
    __azOverlayClosers[id] = closeFn;
    if (!history.state || history.state.azOverlay !== id) {
      try { history.pushState({ azOverlay: id }, ''); } catch (e) {}
    }
  };
  window.azCloseOverlay = function (id, fromPop) {
    if (!fromPop && history.state && history.state.azOverlay === id) {
      history.back();
      return;
    }
    if (typeof __azOverlayClosers[id] === 'function') __azOverlayClosers[id]();
  };
  window.addEventListener('popstate', () => {
    const activeId = history.state && history.state.azOverlay;
    Object.keys(__azOverlayClosers).forEach(id => {
      if (id !== activeId && typeof __azOverlayClosers[id] === 'function') {
        __azOverlayClosers[id]();
      }
    });
  });

  // ---------- Logo Lightbox ----------
  function setupLightbox() {
    if (!document.getElementById('az-logo-lightbox')) {
      const lb = document.createElement('div');
      lb.id = 'az-logo-lightbox';
      lb.style.cssText = 'display:none;position:fixed;inset:0;z-index:10005;background:rgba(0,0,0,.88);align-items:center;justify-content:center;cursor:zoom-out;padding:20px;';
      lb.innerHTML = '<img id="az-logo-lightbox-img" src="" style="max-width:92%;max-height:90vh;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.7);border:1px solid #242a35;">';
      lb.addEventListener('click', () => window.azCloseOverlay('lightbox'));
      document.body.appendChild(lb);
    }
    window.azOpenLightbox = function (src) {
      const img = document.getElementById('az-logo-lightbox-img');
      const lb = document.getElementById('az-logo-lightbox');
      if (img && lb && src) {
        img.src = src;
        lb.style.display = 'flex';
        window.azPushOverlay('lightbox', () => { lb.style.display = 'none'; });
      }
    };
    document.querySelectorAll('.logo .mark, .sitelogo .mark').forEach(img => {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation();
        window.azOpenLightbox(img.src);
      });
    });
  }

  // ---------- Join Free Dropdown ----------
  function setupDropdowns() {
    document.querySelectorAll('.join-free-toggle').forEach(toggle => {
      toggle.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation();
        const menu = toggle.parentElement && toggle.parentElement.querySelector('.join-menu');
        if (!menu) return;
        const isOpen = menu.classList.contains('open');
        document.querySelectorAll('.join-menu.open').forEach(m => m.classList.remove('open'));
        if (!isOpen) menu.classList.add('open');
      });
    });
    document.addEventListener('click', () => {
      document.querySelectorAll('.join-menu.open').forEach(m => m.classList.remove('open'));
    });
  }

  // ---------- Mobile Drawer ----------
  function setupMobileMenu() {
    const navInner = document.querySelector('nav.top .inner');
    const navLinks = document.querySelector('nav.top .navlinks');
    if (!navInner || !navLinks) return;

    const btn = document.createElement('button');
    btn.className = 'az-menu-btn';
    btn.setAttribute('aria-label', 'Menu');
    btn.innerHTML = '☰';
    navInner.appendChild(btn);

    const drawer = document.createElement('div');
    drawer.id = 'az-mobile-drawer';
    const page = document.body.getAttribute('data-page') || '';
    const isHome = (page === 'index');
    drawer.innerHTML = `
      <div class="panel">
        <div class="head">
          <span>ANALYST ZONE</span>
          <button class="close" aria-label="Close">&times;</button>
        </div>
        <a href="index.html" class="${page==='index'?'active':''}">Home</a>
        <a href="${isHome ? '#open-market-session' : 'index.html#open-market-session'}" data-az-session-trigger>Market Session <span style="color:#4ecb71;font-size:11px;">● Live</span></a>
        <a href="market-bias-tracker.html" class="${page==='market-bias'?'active':''}">Market Bias Tracker</a>
        <a href="trading_journal.html" class="${page==='journal'?'active':''}">Trading Journal</a>
        <a href="MMC_v40.html" target="_blank" rel="noopener">MMC Study Notes (68 Ch)</a>
        <a href="#" data-az-modal="calc">R:R &amp; Lot Calculator</a>
        <a href="#" data-az-modal="booking">Private 1-on-1 Call</a>
        <div class="sep"></div>
        <a href="https://www.facebook.com/analystzone0" target="_blank" rel="noopener">Facebook Page ↗</a>
        <a href="https://www.facebook.com/share/g/1Cz5KbPbdn/" target="_blank" rel="noopener">Facebook Group ↗</a>
        <a href="https://x.com/ANALYSTZONEE" target="_blank" rel="noopener">X (Twitter) ↗</a>
      </div>
    `;
    document.body.appendChild(drawer);

    const closeDrawer = () => drawer.classList.remove('open');
    btn.addEventListener('click', () => drawer.classList.add('open'));
    drawer.querySelector('.close').addEventListener('click', closeDrawer);
    drawer.addEventListener('click', e => { if (e.target === drawer) closeDrawer(); });
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));
    const sessTrig = drawer.querySelector('[data-az-session-trigger]');
    if (sessTrig && isHome) {
      sessTrig.addEventListener('click', e => {
        const navSess = document.getElementById('market-session-nav-link');
        if (navSess) { e.preventDefault(); navSess.click(); }
      });
    }
  }

  // ---------- Info / Booking / Calculator Modals ----------
  const MODAL_CONTENT = {
    booking: {
      title: 'Private 1-on-1 Strategy Call',
      html: `
        <p>Get direct, personal guidance on your <strong>MMC chart structure</strong>, trade journal review, QFL/TBC setups, and trading psychology.</p>
        <ul>
          <li>Live chart markup &amp; MTF (C1/C2) breakdown on your pairs</li>
          <li>Journal audit — find where you leak R:R and fix confirmation filters</li>
          <li>Direct Q&amp;A tailored to your current level</li>
        </ul>
        <p style="color:#8b93a1;font-size:12.5px;">Message us directly with your preferred time &amp; topic to reserve your slot:</p>
        <div class="az-btn-row">
          <a class="az-cta" href="https://www.facebook.com/analystzone0" target="_blank" rel="noopener">Message on Facebook ↗</a>
          <a class="az-cta ghost" href="https://x.com/ANALYSTZONEE" target="_blank" rel="noopener">DM on X (Twitter) ↗</a>
        </div>`
    },
    about: {
      title: 'About Analyst Zone',
      html: `
        <p><strong>Analyst Zone</strong> is an educational trading hub focused on practical price action, <strong>MMC (Mirror Market Concept)</strong>, candlestick logic, and transparent trade journaling.</p>
        <p><em>"Don't call me trader. I am a CHART ANALYST."</em> — Everything here emphasizes structure, liquidity, and explanation over blind buy/sell signals.</p>
        <p style="color:#8b93a1;font-size:12px;">MMC is originally created by Candle King. Our notes, Market Bias Tracker, and Journal reflect our own study, interpretation, and execution log.</p>`
    },
    contact: {
      title: 'Contact & Community',
      html: `
        <p>Have questions about MMC concepts, weekly live Q&amp;A sessions, or 1-on-1 guidance? Reach out through our official channels:</p>
        <div class="az-btn-row">
          <a class="az-cta" href="https://www.facebook.com/analystzone0" target="_blank" rel="noopener">Facebook Page ↗</a>
          <a class="az-cta ghost" href="https://www.facebook.com/share/g/1Cz5KbPbdn/" target="_blank" rel="noopener">Public Group ↗</a>
          <a class="az-cta ghost" href="https://x.com/ANALYSTZONEE" target="_blank" rel="noopener">X (@ANALYSTZONEE) ↗</a>
        </div>`
    },
    terms: {
      title: 'Terms of Service',
      html: `
        <p>All materials on <strong>Analyst Zone</strong> — including MMC study notes, Market Bias updates, and Trading Journal logs — are provided strictly for <strong>educational purposes only</strong>.</p>
        <ul>
          <li>Nothing on this site constitutes financial, investment, or trading advice.</li>
          <li>No buy/sell signals or guaranteed returns are offered.</li>
          <li>Trading leveraged instruments (Forex, Crypto, Gold, Indices) carries high risk; you are solely responsible for your own decisions.</li>
        </ul>`
    },
    privacy: {
      title: 'Privacy Policy',
      html: `
        <p><strong>Analyst Zone</strong> respects your privacy and collects minimal data:</p>
        <ul>
          <li>Browsing charts, MMC notes, Market Bias, and Journal dashboards requires no account or personal information.</li>
          <li>If you submit a public testimonial review, only the display name and review text you enter are stored in Firestore for public display.</li>
          <li>Market Session times are calculated locally inside your browser using your device clock.</li>
        </ul>`
    },
    calc: {
      title: 'Position Size & R:R Calculator',
      html: `
        <div class="az-calc-grid">
          <div><label>Account Balance ($)</label><input id="az-c-bal" type="number" value="1000" min="1" step="any"></div>
          <div><label>Risk (%)</label><input id="az-c-risk" type="number" value="1" min="0.1" step="0.1"></div>
          <div><label>Stop Loss (Pips / Points)</label><input id="az-c-sl" type="number" value="20" min="0.1" step="any"></div>
          <div><label>Instrument Type</label>
            <select id="az-c-inst">
              <option value="10">Forex Standard ($10 / pip / lot)</option>
              <option value="10">Gold XAUUSD ($10 / 0.10 move / lot)</option>
              <option value="1">Indices / Oil / Crypto ($1 / pt / lot)</option>
            </select>
          </div>
        </div>
        <div class="az-calc-res">
          <div class="item"><div class="k">Risk Amount</div><div class="v" id="az-c-rUsd">$10.00</div></div>
          <div class="item"><div class="k">Lot Size</div><div class="v" id="az-c-lots">0.05</div></div>
          <div class="item g"><div class="k">1:2 RR Target</div><div class="v" id="az-c-tp2">+$20.00</div></div>
          <div class="item g"><div class="k">1:3 RR Target</div><div class="v" id="az-c-tp3">+$30.00</div></div>
        </div>
        <p style="font-size:11.5px;color:#8b93a1;margin-top:12px;margin-bottom:0;">Tip: Keep risk fixed (0.5%–1%) and target 1:2 to 1:3 R:R after C2 confirmation.</p>`
    }
  };

  function setupInfoModal() {
    const modal = document.createElement('div');
    modal.id = 'az-info-modal';
    modal.innerHTML = `
      <div class="box">
        <div class="mhead">
          <h3 id="az-info-title">Info</h3>
          <button class="mclose" aria-label="Close">&times;</button>
        </div>
        <div class="mbody" id="az-info-body"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => window.azCloseOverlay('info-modal');
    modal.querySelector('.mclose').addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });

    function bindCalc() {
      const balEl = document.getElementById('az-c-bal');
      const riskEl = document.getElementById('az-c-risk');
      const slEl = document.getElementById('az-c-sl');
      const instEl = document.getElementById('az-c-inst');
      if (!balEl) return;
      function recalc() {
        const bal = parseFloat(balEl.value) || 0;
        const riskPct = parseFloat(riskEl.value) || 0;
        const sl = parseFloat(slEl.value) || 0;
        const pipVal = parseFloat(instEl.value) || 10;
        const riskUsd = bal * (riskPct / 100);
        const lots = (sl > 0 && pipVal > 0) ? (riskUsd / (sl * pipVal)) : 0;
        document.getElementById('az-c-rUsd').textContent = '$' + riskUsd.toFixed(2);
        document.getElementById('az-c-lots').textContent = lots.toFixed(2);
        document.getElementById('az-c-tp2').textContent = '+$' + (riskUsd * 2).toFixed(2);
        document.getElementById('az-c-tp3').textContent = '+$' + (riskUsd * 3).toFixed(2);
      }
      [balEl, riskEl, slEl, instEl].forEach(el => el.addEventListener('input', recalc));
      recalc();
    }

    window.azOpenModal = function (key) {
      const item = MODAL_CONTENT[key];
      if (!item) return;
      document.getElementById('az-info-title').textContent = item.title;
      document.getElementById('az-info-body').innerHTML = item.html;
      modal.classList.add('open');
      window.azPushOverlay('info-modal', () => modal.classList.remove('open'));
      if (key === 'calc') bindCalc();
    };

    document.addEventListener('click', e => {
      const trigger = e.target.closest('[data-az-modal]');
      if (!trigger) return;
      e.preventDefault();
      window.azOpenModal(trigger.getAttribute('data-az-modal'));
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupLightbox();
    setupDropdowns();
    setupMobileMenu();
    setupInfoModal();
    updateSessionPills();
    setInterval(updateSessionPills, 15000);
  });
})();
