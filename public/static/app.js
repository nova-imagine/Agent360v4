/* =============================================
   NOVA ANALYTICS AGENT 360 — Frontend JavaScript
   New York Life Insurance Agent Portal
   Azure Web App / Hono.js v4+ Edition
   ============================================= */

// ─── STATE ────────────────────────────────────────────────────────────────────
let _currentPage = 'dashboard';
let _polCurrentTab = 'active';
let _spotlightOpen = false;
let _notifOpen = false;
let _profileOpen = false;

// ─── NAVIGATION ──────────────────────────────────────────────────────────────
function navigateTo(page) {
  _currentPage = page;

  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  const matchingNav = [...document.querySelectorAll('.nav-item')].find(el => {
    const onclick = el.getAttribute('onclick') || '';
    return onclick.includes(`'${page}'`);
  });
  if (matchingNav) matchingNav.classList.add('active');

  const titles = {
    dashboard: 'Dashboard', clients: 'Client 360', prospects: 'Prospect Pipeline',
    policies: 'Policy Management', 'ai-agents': 'Agentic AI', campaigns: 'Campaigns',
    upsell: 'Growth Opportunities', sales: 'Sales Pipeline', products: 'Product Intelligence Hub',
    reports: 'Business Intelligence', calendar: 'AI Planner', 'ai-insights': 'AI Insights',
    claims: 'Claims Management', underwriting: 'Underwriting Pipeline', settings: 'Settings',
    help: 'Help & Support', fna: 'FNA Discovery', delivery: 'Policy Delivery',
    leads: 'Leads — Pre-Qualification', 'inv-accounts': 'Investment Accounts',
    'inv-proposals': 'Investment Proposals', 'ret-accounts': 'Annuity Accounts',
    'adv-accounts': 'Advisory Accounts', 'adv-estate': 'Estate Planning',
    'adv-smallbiz': 'Small Business Advisory', 'eapp-submissions': 'E-App & Submissions',
    'ann-application': 'Annuity Application', 'suitability-review': 'Suitability Review',
    'contract-delivery': 'Contract Delivery',
  };

  const breadcrumbs = {
    dashboard: 'Home / Dashboard', clients: 'Home / Client 360',
    prospects: 'Home / Sales / Prospects', policies: 'Home / Policies',
    'ai-agents': 'Home / Agentic AI', campaigns: 'Home / Marketing / Campaigns',
    upsell: 'Home / Sales / Growth Opportunities', sales: 'Home / Sales / Sales Pipeline',
    products: 'Home / Products', reports: 'Home / Reports & Analytics',
    calendar: 'Home / AI Planner', 'ai-insights': 'Home / AI Insights',
    claims: 'Home / Claims', underwriting: 'Home / Sales / Underwriting',
    settings: 'Home / Settings', help: 'Home / Help & Support',
    fna: 'Home / Sales / FNA Discovery', delivery: 'Home / Insurance / Policy Delivery',
    leads: 'Home / Marketing / Leads', 'inv-accounts': 'Home / Investments / Investment Accounts',
    'inv-proposals': 'Home / Investments / Investment Proposals',
    'ret-accounts': 'Home / Retirement / Annuity Accounts',
    'adv-accounts': 'Home / Advisory / Advisory Accounts',
    'adv-estate': 'Home / Advisory / Estate Planning',
    'adv-smallbiz': 'Home / Advisory / Small Business',
    'eapp-submissions': 'Home / Insurance / E-App & Submissions',
    'ann-application': 'Home / Retirement / Annuity Application',
    'suitability-review': 'Home / Retirement / Suitability Review',
    'contract-delivery': 'Home / Retirement / Contract Delivery',
  };

  const titleEl = document.getElementById('page-title');
  const bcEl = document.getElementById('page-breadcrumb');
  if (titleEl) titleEl.textContent = titles[page] || page;
  if (bcEl) bcEl.textContent = breadcrumbs[page] || `Home / ${page}`;

  const content = document.getElementById('page-content');
  if (!content) return;

  // Route to page renderers
  const pageRenderers = {
    'ai-agents': renderAIAgentsPage,
    clients: renderClientsPage,
    policies: renderPoliciesPage,
    prospects: renderProspectsPage,
    claims: renderClaimsPage,
    reports: renderReportsPage,
    calendar: renderCalendarPage,
    upsell: renderUpsellPage,
    leads: renderLeadsPage,
    campaigns: renderCampaignsPage,
    'inv-accounts': renderInvAccountsPage,
    'ret-accounts': renderRetAccountsPage,
    'adv-accounts': renderAdvAccountsPage,
    'adv-estate': renderAdvEstatePage,
    'adv-smallbiz': renderAdvSmallBizPage,
    settings: renderSettingsPage,
    help: renderHelpPage,
    underwriting: renderUnderwritingPage,
    fna: renderFNAPage,
    delivery: renderDeliveryPage,
    products: renderProductsPage,
    sales: renderSalesPage,
    'eapp-submissions': renderEAppPage,
    'inv-proposals': renderInvProposalsPage,
    'ann-application': renderAnnApplicationPage,
    'suitability-review': renderSuitabilityPage,
    'contract-delivery': renderContractDeliveryPage,
    'ai-insights': renderAIInsightsPage,
  };

  if (pageRenderers[page]) {
    content.innerHTML = pageRenderers[page]();
    setTimeout(() => {
      if (page === 'reports') initReportCharts();
      if (page === 'ai-agents') initAIChat();
      animateKPICards();
    }, 80);
  } else if (page === 'dashboard') {
    // Dashboard is rendered on server-side
    window.location.reload();
  } else {
    content.innerHTML = renderGenericPage(page, titles[page] || page);
  }

  // Close any open panels
  closeNotifPanel();
  closeProfileMenu();
}

// ─── HOME TAB SWITCHER ────────────────────────────────────────────────────────
function switchHomeTab(tab, btn) {
  document.querySelectorAll('.home-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.home-tab-pane').forEach(p => p.style.display = 'none');
  if (btn) btn.classList.add('active');
  const pane = document.getElementById(`home-pane-${tab}`);
  if (pane) pane.style.display = 'block';
  if (tab === 'mybook') {
    setTimeout(() => initDashboardCharts(), 100);
  }
}

// ─── DASHBOARD CHARTS ────────────────────────────────────────────────────────
function initDashboardCharts() {
  const revenueEl = document.getElementById('revenueChart');
  if (revenueEl && typeof Chart !== 'undefined') {
    if (revenueEl._chartInstance) revenueEl._chartInstance.destroy();
    revenueEl._chartInstance = new Chart(revenueEl, {
      type: 'bar',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        datasets: [
          { label: 'Insurance ($K)', data: [248,258,271,312,298,320,335,318,342,358,372,390], backgroundColor: 'rgba(0,48,135,0.85)', borderRadius: 3, stack: 'revenue' },
          { label: 'Investments ($K)', data: [62,67,72,76,80,85,90,88,95,102,108,115], backgroundColor: 'rgba(5,150,105,0.85)', borderRadius: 3, stack: 'revenue' },
          { label: 'Retirement ($K)', data: [38,40,43,46,50,53,57,55,60,64,68,72], backgroundColor: 'rgba(217,119,6,0.85)', borderRadius: 3, stack: 'revenue' },
          { label: 'Advisory ($K)', data: [32,30,34,53,37,42,46,44,48,52,55,60], backgroundColor: 'rgba(124,58,237,0.85)', borderRadius: 3, stack: 'revenue' },
          { label: 'Target ($K)', type: 'line', data: [400,410,420,490,475,510,535,515,555,585,610,645], borderColor: '#c8972a', backgroundColor: 'transparent', borderWidth: 2, tension: 0.4, pointRadius: 0 },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: true, position: 'top', labels: { boxWidth: 12, font: { size: 11 } } }, tooltip: { backgroundColor: '#1a2744', padding: 12 } },
        scales: { x: { grid: { display: false }, stacked: true }, y: { grid: { color: 'rgba(0,0,0,0.04)' }, stacked: true, ticks: { callback: v => `$${v}K` } } }
      }
    });
  }

  const bookEl = document.getElementById('bookCompositionChart');
  if (bookEl && typeof Chart !== 'undefined') {
    if (bookEl._chartInstance) bookEl._chartInstance.destroy();
    bookEl._chartInstance = new Chart(bookEl, {
      type: 'doughnut',
      data: { labels: ['Insurance','Investments','Retirement','Advisory'], datasets: [{ data: [38,26,22,14], backgroundColor: ['#003087','#059669','#d97706','#7c3aed'], borderWidth: 2, borderColor: '#fff', hoverOffset: 8 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { backgroundColor: '#1a2744', padding: 10 } }, cutout: '65%' }
    });
  }
}

// ─── KPI CARD ANIMATION ───────────────────────────────────────────────────────
function animateKPICards() {
  const cards = document.querySelectorAll('.kpi-card, .dash-card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(12px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 40);
  });
}

// ─── POLICY TABS ──────────────────────────────────────────────────────────────
function polSwitchTab(tab) {
  _polCurrentTab = tab;
  document.querySelectorAll('.pol-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.pol-tab-pane').forEach(p => p.style.display = 'none');
  const activeTab = document.querySelector(`.pol-tab[data-tab="${tab}"]`);
  if (activeTab) activeTab.classList.add('active');
  const activePane = document.getElementById(`pol-pane-${tab}`);
  if (activePane) activePane.style.display = 'block';
}

// ─── SPOTLIGHT SEARCH ────────────────────────────────────────────────────────
function openSpotlight() {
  _spotlightOpen = true;
  const overlay = document.getElementById('spotlight-overlay');
  if (overlay) {
    overlay.style.display = 'flex';
    setTimeout(() => { const inp = document.getElementById('spotlight-input'); if (inp) inp.focus(); }, 50);
  }
}

function closeSpotlight() {
  _spotlightOpen = false;
  const overlay = document.getElementById('spotlight-overlay');
  if (overlay) overlay.style.display = 'none';
  const results = document.getElementById('spotlight-results');
  if (results) results.innerHTML = '';
  const input = document.getElementById('spotlight-input');
  if (input) input.value = '';
}

const SPOTLIGHT_DATA = [
  { icon: 'fa-user', color: '#003087', title: 'Patricia Nguyen', sub: 'Client · UL + VUL · High Risk', page: 'clients', type: 'Client' },
  { icon: 'fa-user', color: '#059669', title: 'Sandra Williams', sub: 'Client · Term · Renewal Due', page: 'clients', type: 'Client' },
  { icon: 'fa-user', color: '#d97706', title: 'James Whitfield', sub: 'Client · UL + LTC · Med Risk', page: 'clients', type: 'Client' },
  { icon: 'fa-user', color: '#7c3aed', title: 'Kevin Park', sub: 'Client · Term Pending', page: 'clients', type: 'Client' },
  { icon: 'fa-user', color: '#0891b2', title: 'Linda Morrison', sub: 'Client · Premium · UMA', page: 'clients', type: 'Client' },
  { icon: 'fa-user', color: '#dc2626', title: 'Robert Chen', sub: 'Client · Business Owner', page: 'clients', type: 'Client' },
  { icon: 'fa-file-contract', color: '#003087', title: 'Policy P-100310', sub: 'Policy · Robert Chen · WL', page: 'policies', type: 'Policy' },
  { icon: 'fa-file-contract', color: '#003087', title: 'Policy P-100320', sub: 'Policy · Sandra Williams · Term', page: 'policies', type: 'Policy' },
  { icon: 'fa-file-medical-alt', color: '#dc2626', title: 'CLM-2026-0041', sub: 'Claim · Robert Chen · In Progress', page: 'claims', type: 'Claim' },
  { icon: 'fa-chart-line', color: '#059669', title: 'Investment Accounts', sub: '12 accounts · $4.2M AUM', page: 'inv-accounts', type: 'Page' },
  { icon: 'fa-umbrella-beach', color: '#d97706', title: 'Annuity Accounts', sub: '6 annuity accounts', page: 'ret-accounts', type: 'Page' },
  { icon: 'fa-robot', color: '#7c3aed', title: 'AI Copilot', sub: 'Agentic AI — Ask anything', page: 'ai-agents', type: 'AI' },
  { icon: 'fa-chart-bar', color: '#003087', title: 'Business Intelligence', sub: 'Reports & Analytics', page: 'reports', type: 'Page' },
  { icon: 'fa-calendar-alt', color: '#0891b2', title: 'AI Planner', sub: '3 urgent appointments today', page: 'calendar', type: 'Page' },
];

function spotlightSearch(query) {
  const results = document.getElementById('spotlight-results');
  if (!results) return;
  if (!query || query.length < 1) { results.innerHTML = ''; return; }
  const q = query.toLowerCase();
  const matches = SPOTLIGHT_DATA.filter(d => d.title.toLowerCase().includes(q) || d.sub.toLowerCase().includes(q)).slice(0, 8);
  if (matches.length === 0) {
    results.innerHTML = `<div style="padding:20px;text-align:center;color:var(--gray-400);font-size:13px">No results for "${query}"</div>`;
    return;
  }
  results.innerHTML = matches.map(m => `
    <div class="spotlight-result-item" onclick="closeSpotlight();navigateTo('${m.page}')">
      <div class="spotlight-result-icon ins-bg" style="background:${m.color}20;color:${m.color}">
        <i class="fas ${m.icon}"></i>
      </div>
      <div class="spotlight-result-main">
        <div class="spotlight-result-title">${m.title}</div>
        <div class="spotlight-result-sub">${m.sub}</div>
      </div>
      <span class="spotlight-result-type">${m.type}</span>
    </div>
  `).join('');
}

function spotlightKeyDown(e) {
  if (e.key === 'Escape') closeSpotlight();
}

// ─── NOTIFICATION PANEL ───────────────────────────────────────────────────────
function toggleNotifPanel() {
  const panel = document.getElementById('notif-panel');
  if (!panel) return;
  _notifOpen = !_notifOpen;
  panel.style.display = _notifOpen ? 'block' : 'none';
  if (_notifOpen) closeProfileMenu();
}

function closeNotifPanel() {
  _notifOpen = false;
  const panel = document.getElementById('notif-panel');
  if (panel) panel.style.display = 'none';
}

// ─── PROFILE MENU ─────────────────────────────────────────────────────────────
function toggleProfileMenu() {
  const menu = document.getElementById('profile-dropdown');
  if (!menu) return;
  _profileOpen = !_profileOpen;
  menu.style.display = _profileOpen ? 'block' : 'none';
  if (_profileOpen) closeNotifPanel();
}

function closeProfileMenu() {
  _profileOpen = false;
  const menu = document.getElementById('profile-dropdown');
  if (menu) menu.style.display = 'none';
}

// Close on outside click
document.addEventListener('click', (e) => {
  if (_notifOpen && !e.target.closest('.notif-panel') && !e.target.closest('.notification-btn')) closeNotifPanel();
  if (_profileOpen && !e.target.closest('.profile-dropdown') && !e.target.closest('.topbar-avatar')) closeProfileMenu();
  if (_spotlightOpen && !e.target.closest('.spotlight-box')) closeSpotlight();
});

// Keyboard shortcut
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); openSpotlight(); }
  if (e.key === 'Escape') { closeSpotlight(); closeNotifPanel(); closeProfileMenu(); closeModal(); }
});

// ─── MODAL SYSTEM ────────────────────────────────────────────────────────────
function openModal(html) {
  const overlay = document.getElementById('modal-overlay');
  const container = document.getElementById('modal-container');
  if (overlay) overlay.style.display = 'block';
  if (container) { container.style.display = 'block'; container.innerHTML = html; }
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  const container = document.getElementById('modal-container');
  if (overlay) overlay.style.display = 'none';
  if (container) { container.style.display = 'none'; container.innerHTML = ''; }
}

// ─── ACTION ITEM MODALS ───────────────────────────────────────────────────────
const ACTION_ITEM_DATA = {
  'renewal-sandra': {
    title: 'Renewal Due — Sandra Williams',
    icon: 'fa-sync-alt', color: 'var(--nyl-blue)',
    body: `<div class="modal-section"><div class="modal-section-title">Policy Details</div><div class="modal-body">Policy P-100320 · Term Life · $850K face value · Expires Sep 2026 (153 days)</div></div>
    <div class="modal-section"><div class="modal-section-title">AI Recommendation</div><div class="modal-body" style="color:var(--purple)"><i class="fas fa-robot"></i> Convert to whole life or permanent UL before term expiry. Estimated annual premium increase: $2,200/yr. Conversion window closes Sep 15, 2026.</div></div>`,
    actions: ['Send Renewal Quote', 'Schedule Call', 'View Policy']
  },
  'annuity-patricia': {
    title: 'Annuity Review — Patricia Nguyen',
    icon: 'fa-coins', color: 'var(--green)',
    body: `<div class="modal-section"><div class="modal-section-title">Opportunity Details</div><div class="modal-body">Patricia Nguyen, age 38. No annuity products in portfolio. Fed rate +0.25% makes deferred annuity pricing highly favorable now.</div></div>
    <div class="modal-section"><div class="modal-section-title">AI Analysis</div><div class="modal-body" style="color:var(--purple)"><i class="fas fa-robot"></i> Lock in rates now. Estimated $3K/yr additional revenue. Illustration ready for presentation.</div></div>`,
    actions: ['Send Illustration', 'Schedule Meeting', 'View Client']
  },
  'followup-kevin': {
    title: 'Follow-up — Kevin Park',
    icon: 'fa-phone', color: 'var(--orange)',
    body: `<div class="modal-section"><div class="modal-section-title">Status</div><div class="modal-body">Application submitted Apr 8. E-signature pending for 2 days. No client contact in 12 days.</div></div>
    <div class="modal-section"><div class="modal-section-title">Recommended Action</div><div class="modal-body">Send SMS reminder with direct e-sign link. If no response in 24h, call directly. Risk: application may lapse.</div></div>`,
    actions: ['Send SMS Reminder', 'Call Now', 'Resend E-Sign Link']
  },
  'retirement-james': {
    title: 'Retirement Planning — James Whitfield',
    icon: 'fa-umbrella-beach', color: 'var(--gold)',
    body: `<div class="modal-section"><div class="modal-section-title">Opportunity</div><div class="modal-body">James Whitfield, age 52. Estimated retirement at 65 (~13 years). Income gap of $8,500/mo identified. No retirement products in portfolio.</div></div>
    <div class="modal-section"><div class="modal-section-title">AI Recommendation</div><div class="modal-body" style="color:var(--purple)"><i class="fas fa-robot"></i> Income annuity conversation highly recommended. High close probability at this life stage. Potential $12K/yr new revenue.</div></div>`,
    actions: ['Prepare Illustration', 'Schedule Meeting', 'View Client']
  },
  'estate-james': {
    title: 'Estate Planning — James Whitfield',
    icon: 'fa-landmark', color: 'var(--purple)',
    body: `<div class="modal-section"><div class="modal-section-title">Identified Gaps</div><div class="modal-body">No will on file. Trust not updated since 2019. Beneficiary designations potentially outdated after divorce in 2022.</div></div>
    <div class="modal-section"><div class="modal-section-title">AI Insight</div><div class="modal-body" style="color:var(--purple)"><i class="fas fa-robot"></i> Refer to estate planning attorney. Coordinate NQDC review. NYLIM advisory opportunity $8K/yr.</div></div>`,
    actions: ['Schedule Estate Review', 'Refer Attorney', 'View Advisory']
  },
  'wealth-linda': {
    title: 'Wealth Management — Linda Morrison',
    icon: 'fa-gem', color: 'var(--purple)',
    body: `<div class="modal-section"><div class="modal-section-title">Portfolio Summary</div><div class="modal-body">Linda Morrison. Total assets $812K. Currently fragmented across 3 accounts at 2 institutions. No unified management.</div></div>
    <div class="modal-section"><div class="modal-section-title">Recommendation</div><div class="modal-body">UMA (Unified Managed Account) candidate. Consolidation would improve tax efficiency and simplify reporting. Estimated fee revenue $2,800/yr.</div></div>`,
    actions: ['Prepare UMA Proposal', 'Schedule Meeting', 'View Client']
  },
  'claim-robert': {
    title: 'Claim Review — Robert Chen',
    icon: 'fa-file-alt', color: 'var(--nyl-blue)',
    body: `<div class="modal-section"><div class="modal-section-title">Claim Details</div><div class="modal-body">Claim CLM-2026-0041 · Policy P-100310 · WL · Filed Mar 28, 2026. Awaiting adjuster assignment. $45,000 total claim amount.</div></div>
    <div class="modal-section"><div class="modal-section-title">Next Steps</div><div class="modal-body">Document review complete. Adjuster call scheduled 2:00 PM today. Estimated 5-7 business days to resolution.</div></div>`,
    actions: ['View Claim Details', 'Call Adjuster', 'Update Client']
  },
};

function openActionItemModal(id) {
  const data = ACTION_ITEM_DATA[id];
  if (!data) return;
  openModal(`
    <div class="modal-card">
      <div class="modal-header">
        <div class="modal-title"><i class="fas ${data.icon}" style="color:${data.color};margin-right:8px"></i>${data.title}</div>
        <button class="modal-close" onclick="closeModal()">×</button>
      </div>
      ${data.body}
      <div class="modal-actions">
        ${data.actions.map((a, i) => `<button class="${i === 0 ? 'btn btn-primary' : 'btn btn-outline'}" onclick="closeModal()">${a}</button>`).join('')}
      </div>
    </div>
  `);
}

// ─── QUICK WIN MODALS ────────────────────────────────────────────────────────
function openQuickWinModal(id) {
  const data = {
    'qw-sandra-renewal': { title: 'Sandra Williams — Renewal Quote Sent ✓', body: 'Term renewal quote sent via email on Apr 10 at 8:32 AM. Quote includes 10-year term extension and WL conversion options.', done: true },
    'qw-robert-claim': { title: 'Robert Chen — Claim Documents Reviewed ✓', body: 'CLM-2026-0041 documents reviewed. All required forms verified. Adjuster call scheduled 2:00 PM today.', done: true },
    'qw-patricia-call': { title: 'Call Patricia Nguyen', body: 'Call Patricia Nguyen regarding UL policy P-200145 funding gap. Policy lapse risk is HIGH (87/100). Schedule immediately.', done: false },
    'qw-kevin-brief': { title: 'Kevin Park — Follow-up Brief', body: 'Prepare call brief for Kevin Park pending term application. E-signature overdue 2 days. Include objection handling notes.', done: false },
    'qw-annuity-review': { title: 'Annuity Rate Change Review (38 Clients)', body: 'Fed rate +0.25% creates annuity pricing opportunity. AI has identified 38 clients for outreach. Review prioritized list.', done: false },
  };
  const d = data[id];
  if (!d) return;
  openModal(`
    <div class="modal-card">
      <div class="modal-header">
        <div class="modal-title">${d.done ? '<i class="fas fa-check-circle" style="color:var(--green);margin-right:8px"></i>' : '<i class="fas fa-circle" style="color:var(--gold);margin-right:8px"></i>'}${d.title}</div>
        <button class="modal-close" onclick="closeModal()">×</button>
      </div>
      <div class="modal-body">${d.body}</div>
      <div class="modal-actions">
        ${d.done ? '<button class="btn btn-outline" onclick="closeModal()"><i class="fas fa-check"></i> Completed</button>' : '<button class="btn btn-primary" onclick="closeModal()"><i class="fas fa-bolt"></i> Take Action</button>'}
        <button class="btn btn-outline" onclick="closeModal()">Dismiss</button>
      </div>
    </div>
  `);
}

// ─── RETENTION MODALS ─────────────────────────────────────────────────────────
function openRetentionModal(id) {
  const data = {
    'ret-patricia': { name: 'Patricia Nguyen', risk: 87, level: 'HIGH', color: 'var(--red)', trigger: 'UL policy under-funded. Lapse projected ~Jun 20, 2026 (68 days)', action: 'Immediate call to discuss funding options. Consider premium waiver, policy loan, or reduced paid-up option.' },
    'ret-sandra': { name: 'Sandra Williams', risk: 79, level: 'HIGH', color: 'var(--orange)', trigger: 'Term policy expiring Sep 2026 (153 days). No renewal initiated.', action: 'Present conversion options to permanent coverage. Estimated cost increase manageable based on income profile.' },
    'ret-kevin': { name: 'Kevin Park', risk: 61, level: 'MED', color: 'var(--gold)', trigger: 'Application pending 12 days. No client contact. E-signature overdue.', action: 'Send SMS with direct e-sign link. Call if no response in 24h.' },
    'ret-david': { name: 'David Thompson', risk: 54, level: 'MED', color: 'var(--gold)', trigger: 'Single term policy only. Under-insured for family profile. Age 33 new parent.', action: 'Schedule life review meeting. Present 529 plan + disability insurance package.' },
  };
  const d = data[id];
  if (!d) return;
  openModal(`
    <div class="modal-card">
      <div class="modal-header">
        <div class="modal-title"><i class="fas fa-heartbeat" style="color:${d.color};margin-right:8px"></i>Retention Action — ${d.name}</div>
        <button class="modal-close" onclick="closeModal()">×</button>
      </div>
      <div style="display:flex;gap:12px;align-items:center;background:var(--gray-50);padding:14px;border-radius:8px;margin-bottom:16px">
        <div style="font-size:36px;font-weight:900;color:${d.color}">${d.risk}</div>
        <div><div style="font-size:11px;color:var(--gray-500)">RISK SCORE</div><div style="font-size:14px;font-weight:700;color:${d.color}">${d.level} RISK</div></div>
      </div>
      <div class="modal-section"><div class="modal-section-title">Trigger</div><div class="modal-body">${d.trigger}</div></div>
      <div class="modal-section"><div class="modal-section-title">Recommended Action</div><div class="modal-body" style="color:var(--purple)"><i class="fas fa-robot"></i> ${d.action}</div></div>
      <div class="modal-actions">
        <button class="btn btn-primary" onclick="closeModal()"><i class="fas fa-phone"></i> Call Now</button>
        <button class="btn btn-outline" onclick="closeModal()"><i class="fas fa-envelope"></i> Send Email</button>
        <button class="btn btn-outline" onclick="closeModal()">View Client</button>
      </div>
    </div>
  `);
}

// ─── OPPORTUNITY MODALS ───────────────────────────────────────────────────────
function openOpportunityModal(id) {
  const data = {
    'annuity-patricia': { title: 'Annuity Conversion — Patricia Nguyen', value: '$3K/yr', domain: 'Investments', body: 'Deferred annuity opportunity. Age 38. Fed rate +0.25% makes now an optimal time to lock in rates. No annuity in current portfolio.' },
    'annuity-james': { title: 'Income Annuity — James Whitfield', value: '$12K/yr', domain: 'Retirement', body: 'Age 52 with 13 years to retirement. Income gap of $8,500/mo identified. Income annuity conversation aligns with life stage and risk profile.' },
    'uma-linda': { title: 'UMA Account — Linda Morrison', value: '$5K/yr', domain: 'Advisory', body: '$500K+ fragmented assets across multiple institutions. UMA consolidation would improve tax efficiency and generate $5K/yr advisory fee.' },
    'estate-robert': { title: 'Estate Review — Robert Chen', value: '$8K/yr', domain: 'Advisory', body: 'Business owner succession planning gap. NQDC (Non-Qualified Deferred Compensation) review needed. Will + trust update required.' },
    '529-david': { title: '529 Plan — David Thompson', value: '$1.2K/yr', domain: 'Investments', body: 'New parent. No college savings vehicle. 529 plan presentation is a natural conversation given new child born Jan 2026.' },
    'disability-patricia': { title: 'Disability Insurance — Patricia Nguyen', value: '$2K/yr', domain: 'Insurance', body: 'No disability coverage in portfolio. Age 38. High-income professional. Significant income replacement gap identified.' },
    '401k-alex': { title: '401(k) Rollover — Alex Rivera', value: '$4K/yr', domain: 'Retirement', body: 'Prospect with $85K in prior employer 401(k). Meeting Apr 12. Rollover IRA conversation prepared. High close probability.' },
  };
  const d = data[id];
  if (!d) return;
  openModal(`
    <div class="modal-card">
      <div class="modal-header">
        <div class="modal-title"><i class="fas fa-crosshairs" style="color:var(--green);margin-right:8px"></i>${d.title}</div>
        <button class="modal-close" onclick="closeModal()">×</button>
      </div>
      <div style="display:flex;gap:20px;background:var(--green-light);padding:14px;border-radius:8px;margin-bottom:16px">
        <div><div style="font-size:11px;color:var(--gray-500)">ANNUAL VALUE</div><div style="font-size:22px;font-weight:800;color:var(--green)">${d.value}</div></div>
        <div><div style="font-size:11px;color:var(--gray-500)">DOMAIN</div><div style="font-size:14px;font-weight:700;color:var(--gray-900)">${d.domain}</div></div>
      </div>
      <div class="modal-section"><div class="modal-section-title">Opportunity Detail</div><div class="modal-body">${d.body}</div></div>
      <div class="modal-actions">
        <button class="btn btn-primary" onclick="closeModal()"><i class="fas fa-paper-plane"></i> Send Outreach</button>
        <button class="btn btn-outline" onclick="closeModal()"><i class="fas fa-calendar"></i> Schedule Meeting</button>
        <button class="btn btn-ai" onclick="closeModal()"><i class="fas fa-robot"></i> AI Preparation</button>
      </div>
    </div>
  `);
}

// ─── GOAL MODALS ──────────────────────────────────────────────────────────────
function openGoalModal(id) {
  const data = {
    'insurance-premium': { title: 'Insurance Premium Goal', current: '$312K', target: '$360K', pct: 87, gap: '$48K', desc: 'Q2 insurance premium collection. 23 renewals due. 5 urgent. Key actions: Sandra Williams renewal + 4 other pending quotes.' },
    'investment-aum': { title: 'Investment AUM Goal', current: '$4.2M', target: '$5M', pct: 84, gap: '$800K', desc: 'Investment AUM target. 3 active investment proposals. Alex Rivera rollover ($85K) in pipeline. Linda Morrison UMA transfer ($500K) potential.' },
    'retirement-clients': { title: 'Retirement Clients Goal', current: '38', target: '45', pct: 84, gap: '7 clients', desc: '7 more retirement clients needed. James Whitfield conversation ready. 2 additional prospects identified by AI for annuity conversations.' },
    'advisory-clients': { title: 'Advisory Clients Goal', current: '59', target: '80', pct: 74, gap: '21 clients', desc: 'Advisory services gap. Linda Morrison (UMA), Robert Chen (estate), Maria Gonzalez (advisory gap) are top conversion targets.' },
    'multi-product': { title: 'Multi-Product Clients Goal', current: '1.8 avg', target: '2.5 avg', pct: 72, gap: '0.7 products/client', desc: 'Average products per client below target. Cross-sell initiative in progress. 38 clients currently single-product.' },
    'new-appointments': { title: 'New Appointments Goal', current: '14', target: '20', pct: 70, gap: '6 appointments', desc: '6 new appointments needed. Campaign targeting 38 annuity opportunity clients underway. Expected 8 responses by Apr 22.' },
  };
  const d = data[id];
  if (!d) return;
  openModal(`
    <div class="modal-card">
      <div class="modal-header">
        <div class="modal-title"><i class="fas fa-crosshairs" style="color:var(--nyl-blue);margin-right:8px"></i>${d.title}</div>
        <button class="modal-close" onclick="closeModal()">×</button>
      </div>
      <div style="display:flex;gap:20px;background:var(--gray-50);padding:14px;border-radius:8px;margin-bottom:16px">
        <div><div style="font-size:11px;color:var(--gray-500)">CURRENT</div><div style="font-size:22px;font-weight:800;color:var(--nyl-blue)">${d.current}</div></div>
        <div><div style="font-size:11px;color:var(--gray-500)">TARGET</div><div style="font-size:22px;font-weight:800;color:var(--gray-900)">${d.target}</div></div>
        <div><div style="font-size:11px;color:var(--gray-500)">PROGRESS</div><div style="font-size:22px;font-weight:800;color:var(--green)">${d.pct}%</div></div>
      </div>
      <div style="height:8px;background:var(--gray-200);border-radius:4px;margin-bottom:16px"><div style="width:${d.pct}%;height:100%;background:var(--nyl-blue);border-radius:4px"></div></div>
      <div class="modal-section"><div class="modal-section-title">Gap to Target</div><div class="modal-body">${d.gap} remaining · 21 days left in period</div></div>
      <div class="modal-section"><div class="modal-section-title">Path to Goal</div><div class="modal-body">${d.desc}</div></div>
      <div class="modal-actions">
        <button class="btn btn-primary" onclick="closeModal()"><i class="fas fa-bolt"></i> Take Action</button>
        <button class="btn btn-ai" onclick="closeModal()"><i class="fas fa-robot"></i> AI Strategy</button>
        <button class="btn btn-outline" onclick="closeModal()">View Reports</button>
      </div>
    </div>
  `);
}

// ─── COMMISSION MODAL ─────────────────────────────────────────────────────────
function openCommissionModal(type) {
  openModal(`
    <div class="modal-card">
      <div class="modal-header">
        <div class="modal-title"><i class="fas fa-wallet" style="color:var(--nyl-gold);margin-right:8px"></i>Commission Details — April 2026</div>
        <button class="modal-close" onclick="closeModal()">×</button>
      </div>
      <div style="text-align:center;padding:20px 0;background:var(--gray-50);border-radius:8px;margin-bottom:16px">
        <div style="font-size:36px;font-weight:900;color:var(--nyl-navy)">$42,180</div>
        <div style="font-size:13px;color:var(--gray-500);margin-top:4px">This Month · 78% to Target ($54K)</div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
        <div style="background:var(--gray-50);padding:14px;border-radius:8px;text-align:center"><div style="font-size:18px;font-weight:800;color:var(--nyl-blue)">$187K</div><div style="font-size:11px;color:var(--gray-500)">YTD Total</div></div>
        <div style="background:var(--gray-50);padding:14px;border-radius:8px;text-align:center"><div style="font-size:18px;font-weight:800;color:var(--gold)">$8.4K</div><div style="font-size:11px;color:var(--gray-500)">Pending</div></div>
      </div>
      <div class="modal-section"><div class="modal-section-title">Breakdown by Line</div>
        <div style="display:flex;flex-direction:column;gap:8px">
          ${[['Insurance','$23.2K','#003087'],['Investments','$10.1K','#059669'],['Retirement','$5.5K','#d97706'],['Advisory','$3.4K','#7c3aed']].map(([l,v,c]) => `
            <div style="display:flex;align-items:center;gap:10px">
              <span style="width:80px;font-size:12px;color:var(--gray-700)">${l}</span>
              <div style="flex:1;height:8px;background:var(--gray-200);border-radius:4px"><div style="width:${l==='Insurance'?55:l==='Investments'?24:l==='Retirement'?13:8}%;height:100%;background:${c};border-radius:4px"></div></div>
              <span style="width:50px;text-align:right;font-size:12px;font-weight:700">${v}</span>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary" onclick="closeModal()">View Full Report</button>
        <button class="btn btn-outline" onclick="closeModal()">Export</button>
      </div>
    </div>
  `);
}

// ─── AI BRIEF ACTION HANDLER ──────────────────────────────────────────────────
function openAIBriefAction(id) {
  if (id === 'lapse-patricia') openRetentionModal('ret-patricia');
  else if (id === 'fed-rate') openOpportunityModal('annuity-patricia');
  else if (id === 'annuity-james') openOpportunityModal('annuity-james');
}

// ─── PAGE RENDERERS ───────────────────────────────────────────────────────────

function renderGenericPage(page, title) {
  return `
    <div class="generic-page fade-in-up">
      <div class="generic-page-header">
        <div class="generic-page-title">${title}</div>
        <div class="generic-page-desc">Coming soon — this section is under development.</div>
      </div>
      <div class="dash-card" style="text-align:center;padding:60px;color:var(--gray-400)">
        <i class="fas fa-tools" style="font-size:48px;margin-bottom:16px;display:block"></i>
        <div style="font-size:16px;font-weight:600">This module is being configured</div>
        <div style="font-size:13px;margin-top:8px">Return to Dashboard to access available features.</div>
        <button class="btn btn-primary" style="margin-top:20px" onclick="navigateTo('dashboard')"><i class="fas fa-home"></i> Return to Dashboard</button>
      </div>
    </div>
  `;
}

function renderAIAgentsPage() {
  return `
    <div class="fade-in-up" style="height:calc(100vh - 112px)">
      <div class="ai-chat-container">
        <div class="ai-chat-header">
          <div class="ai-chat-avatar"><i class="fas fa-robot"></i></div>
          <div>
            <div class="ai-chat-title">NOVA AI Copilot</div>
            <div class="ai-chat-sub">Agentic AI · New York Life Intelligence Engine</div>
          </div>
          <div class="ai-online-dot"></div>
        </div>
        <div class="ai-messages" id="ai-messages">
          <div class="ai-msg ai">
            <div class="ai-msg-avatar">AI</div>
            <div>
              <div class="ai-msg-bubble">
                <strong>Good morning, Sridhar!</strong> I've analyzed your book and have <strong>18 action items</strong> ready for today. Your most urgent priority is Patricia Nguyen's UL policy — lapse risk is at <strong>87/100</strong>. Should I prepare a retention script and schedule a call?
              </div>
              <div class="ai-msg-time">7:02 AM · Today</div>
            </div>
          </div>
          <div class="ai-msg ai">
            <div class="ai-msg-avatar">AI</div>
            <div>
              <div class="ai-msg-bubble">
                I also detected a <strong>Fed rate +0.25%</strong> impact — this creates a favorable annuity pricing window for <strong>38 clients</strong>. I can generate a personalized outreach campaign. Would you like to review the prioritized list?
              </div>
              <div class="ai-msg-time">7:02 AM · Today</div>
            </div>
          </div>
        </div>
        <div class="ai-suggested-actions">
          <span class="ai-suggested-chip" onclick="aiSendMessage(this.textContent)">📋 Show today's action items</span>
          <span class="ai-suggested-chip" onclick="aiSendMessage(this.textContent)">⚠️ Patricia Nguyen lapse risk</span>
          <span class="ai-suggested-chip" onclick="aiSendMessage(this.textContent)">📈 Annuity opportunity — 38 clients</span>
          <span class="ai-suggested-chip" onclick="aiSendMessage(this.textContent)">💰 Cross-sell opportunities</span>
          <span class="ai-suggested-chip" onclick="aiSendMessage(this.textContent)">📅 Prepare for my 10:30 AM call</span>
        </div>
        <div class="ai-input-row">
          <input class="ai-input" id="ai-input" placeholder="Ask NOVA AI anything about your clients, policies, or opportunities…" onkeydown="if(event.key==='Enter')aiSendMessage(this.value)" />
          <button class="ai-send-btn" onclick="aiSendMessage(document.getElementById('ai-input').value)"><i class="fas fa-paper-plane"></i></button>
        </div>
      </div>
    </div>
  `;
}

const AI_RESPONSES = {
  default: "I've analyzed your query. Based on your book of business, here are my recommendations:\n\n• Review the 4 high-risk clients in your lapse monitor\n• The fed rate opportunity window closes in approximately 30 days\n• Your Q2 goal pace is on track at 78% with 21 days remaining\n\nShall I prepare detailed action plans for any of these?",
  'show today': "Here are your 18 action items for today, prioritized by urgency:\n\n🔴 **URGENT (3)**\n1. Patricia Nguyen — UL lapse risk call (87/100 score)\n2. Sandra Williams — Renewal quote follow-up\n3. Kevin Park — E-signature overdue 2 days\n\n🟡 **HIGH (5)**\n4. James Whitfield — Retirement planning\n5. Linda Morrison — UMA account proposal\n...\n\nWould you like me to draft call scripts for the urgent items?",
  'patricia': "**Patricia Nguyen — Retention Analysis**\n\nRisk Score: 87/100 (HIGH)\nTrigger: UL policy P-200145 under-funded\nProjected lapse: June 20, 2026 (~68 days)\n\n**Recommended Script:**\n'Patricia, I wanted to reach out personally about your life insurance policy. I've noticed the funding level needs our attention to keep your coverage active. I have 3 options I'd like to walk you through — can we schedule 20 minutes this week?'\n\nShall I schedule this call on your calendar?",
  'annuity': "**Fed Rate +0.25% — Annuity Opportunity Analysis**\n\n38 clients are now in an optimal window for annuity conversations:\n\n🏆 Top 5 Targets:\n1. Patricia Nguyen (age 38) — Deferred annuity — $3K/yr\n2. James Whitfield (age 52) — Income annuity — $12K/yr\n3. Maria Gonzalez — Fixed annuity — $2.4K/yr\n4. David Thompson — Deferred — $1.2K/yr\n5. Alex Rivera (prospect) — Rollover — $4K/yr\n\nTotal pipeline potential: **$35.2K/yr**\n\nShall I draft personalized outreach emails for all 38?",
  'cross': "**Cross-Sell Opportunity Analysis — All 247 Clients**\n\nTop revenue opportunities by domain:\n\n📊 **Insurance → Investments**: 23 clients ($45K potential)\n📊 **Single Product → Multi**: 38 clients ($38K potential)\n📊 **No Advisory → Advisory**: 52 clients ($62K potential)\n📊 **Retirement Gap**: 28 clients ($84K potential)\n\n**Highest Priority**:\n→ Linda Morrison: UMA + Estate ($7.8K/yr)\n→ Robert Chen: NQDC + Estate ($8K/yr)\n→ James Whitfield: Income Annuity ($12K/yr)\n\nTotal cross-sell potential: **$229K/yr**",
  'prepare': "**Pre-Call Brief: Kevin Park — 10:30 AM**\n\n👤 Client: Kevin Park, age 29, Software Engineer\n📋 Situation: Term application pending e-signature (2 days overdue)\n💰 Policy: $500K 20-year term · Annual premium $1,800\n\n**Key Points:**\n• Emphasize urgency — rates locked only until Apr 15\n• Address potential objection: 'I haven't had time'\n• Offer to walk through signing live on the call\n\n**Opening:** 'Kevin, great to connect! I wanted to make sure you saw the link I sent — it takes less than 2 minutes and your coverage starts today once signed.'\n\nCall duration target: 15 minutes. Good luck!",
};

function aiSendMessage(text) {
  if (!text || !text.trim()) return;
  const messages = document.getElementById('ai-messages');
  const input = document.getElementById('ai-input');
  if (!messages) return;

  messages.innerHTML += `
    <div class="ai-msg user">
      <div class="ai-msg-avatar">SR</div>
      <div>
        <div class="ai-msg-bubble">${text}</div>
        <div class="ai-msg-time">Just now</div>
      </div>
    </div>
  `;
  if (input) input.value = '';

  // Typing indicator
  const typingId = 'typing-' + Date.now();
  messages.innerHTML += `
    <div class="ai-msg ai" id="${typingId}">
      <div class="ai-msg-avatar">AI</div>
      <div><div class="ai-msg-bubble" style="color:var(--gray-400)"><i class="fas fa-circle-notch fa-spin"></i> Analyzing…</div></div>
    </div>
  `;
  messages.scrollTop = messages.scrollHeight;

  setTimeout(() => {
    const tEl = document.getElementById(typingId);
    if (tEl) tEl.remove();

    const lc = text.toLowerCase();
    let response = AI_RESPONSES.default;
    if (lc.includes('today') || lc.includes('action')) response = AI_RESPONSES['show today'];
    else if (lc.includes('patricia') || lc.includes('lapse')) response = AI_RESPONSES['patricia'];
    else if (lc.includes('annuity') || lc.includes('fed rate') || lc.includes('38 client')) response = AI_RESPONSES['annuity'];
    else if (lc.includes('cross') || lc.includes('opportunit')) response = AI_RESPONSES['cross'];
    else if (lc.includes('prepare') || lc.includes('10:30') || lc.includes('kevin')) response = AI_RESPONSES['prepare'];

    messages.innerHTML += `
      <div class="ai-msg ai">
        <div class="ai-msg-avatar">AI</div>
        <div>
          <div class="ai-msg-bubble">${response.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>
          <div class="ai-msg-time">Just now</div>
        </div>
      </div>
    `;
    messages.scrollTop = messages.scrollHeight;
  }, 1200);
}

function initAIChat() {
  const input = document.getElementById('ai-input');
  if (input) input.focus();
}

function renderClientsPage() {
  const clients = [
    { initials: 'PN', name: 'Patricia Nguyen', segment: 'Mid Market', age: 38, products: 'UL · VUL', revenue: '$5,800', risk: 'high', riskScore: 87, color: 'var(--red)' },
    { initials: 'SW', name: 'Sandra Williams', segment: 'Mid Market', age: 54, products: 'Term', revenue: '$8,200', risk: 'high', riskScore: 79, color: 'var(--orange)' },
    { initials: 'JW', name: 'James Whitfield', segment: 'High Value', age: 52, products: 'UL · LTC', revenue: '$4,800', risk: 'medium', riskScore: 48, color: 'var(--gold)' },
    { initials: 'KP', name: 'Kevin Park', segment: 'Emerging', age: 29, products: 'Term', revenue: '$1,800', risk: 'medium', riskScore: 61, color: 'var(--gold)' },
    { initials: 'LM', name: 'Linda Morrison', segment: 'Premium', age: 61, products: 'WL · UMA', revenue: '$2,800', risk: 'low', riskScore: 22, color: 'var(--purple)' },
    { initials: 'RC', name: 'Robert Chen', segment: 'High Value', age: 47, products: 'WL · UL', revenue: '$2,000', risk: 'low', riskScore: 28, color: 'var(--nyl-blue)' },
    { initials: 'MG', name: 'Maria Gonzalez', segment: 'High Value', age: 58, products: 'WL · Annuity', revenue: '$2,400', risk: 'low', riskScore: 18, color: 'var(--green)' },
    { initials: 'DT', name: 'David Thompson', segment: 'Emerging', age: 33, products: 'Term', revenue: '$1,200', risk: 'medium', riskScore: 54, color: 'var(--gray-500)' },
    { initials: 'AR', name: 'Alex Rivera', segment: 'Prospect', age: 41, products: 'WL (prospect)', revenue: '$4,800', risk: 'low', riskScore: 15, color: 'var(--nyl-blue)' },
    { initials: 'MS', name: 'Michael Santos', segment: 'Prospect', age: 38, products: 'UL (prospect)', revenue: '$6,400', risk: 'low', riskScore: 10, color: 'var(--red)' },
  ];

  return `
    <div class="fade-in-up">
      <div class="inner-page-kpi-row">
        <div class="inner-kpi-card"><div class="ikc-label">Total Clients</div><div class="ikc-val">247</div><div class="ikc-sub">+8 this month</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">High Risk</div><div class="ikc-val" style="color:var(--red)">4</div><div class="ikc-sub">Require immediate action</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">Avg Products/Client</div><div class="ikc-val">1.8</div><div class="ikc-sub">Target: 2.5</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">Client Satisfaction</div><div class="ikc-val">94%</div><div class="ikc-sub">+2% QoQ</div></div>
      </div>
      <div class="dash-card">
        <div class="card-header">
          <h3><i class="fas fa-users"></i> Client 360 — All Clients</h3>
          <button class="btn btn-primary" style="font-size:12px;padding:6px 14px" onclick="navigateTo('leads')"><i class="fas fa-user-plus"></i> Add Client</button>
        </div>
        <div class="clients-filters">
          <input class="clients-search" placeholder="Search by name, policy, segment…" oninput="filterClientsTable(this.value)" />
          <button class="clients-filter-btn active" onclick="filterClientsBy('all',this)">All</button>
          <button class="clients-filter-btn" onclick="filterClientsBy('high',this)">High Risk</button>
          <button class="clients-filter-btn" onclick="filterClientsBy('premium',this)">Premium</button>
          <button class="clients-filter-btn" onclick="filterClientsBy('prospect',this)">Prospects</button>
        </div>
        <div style="overflow-x:auto">
          <table class="clients-table" id="clients-table">
            <thead>
              <tr><th>#</th><th>Client</th><th>Segment</th><th>Age</th><th>Products</th><th>Annual Revenue</th><th>Risk</th><th>Actions</th></tr>
            </thead>
            <tbody>
              ${clients.map((c, i) => `
                <tr data-risk="${c.risk}" data-segment="${c.segment.toLowerCase()}">
                  <td style="color:var(--gray-400);font-weight:700">${i + 1}</td>
                  <td>
                    <div style="display:flex;align-items:center;gap:10px">
                      <div class="client-avatar-sm" style="background:${c.color}">${c.initials}</div>
                      <span style="font-weight:600;color:var(--gray-900)">${c.name}</span>
                    </div>
                  </td>
                  <td>${c.segment}</td>
                  <td>${c.age}</td>
                  <td>${c.products}</td>
                  <td style="font-weight:600;color:var(--green)">${c.revenue}/yr</td>
                  <td>
                    <div style="display:flex;align-items:center;gap:6px">
                      <span class="risk-pill ${c.risk}">${c.risk.toUpperCase()}</span>
                      <span style="font-size:11px;color:var(--gray-500)">${c.riskScore}</span>
                    </div>
                  </td>
                  <td>
                    <div style="display:flex;gap:6px">
                      <button class="btn-icon" title="Call" onclick="openModal('<div class=\\'modal-card\\'><div class=\\'modal-header\\'><div class=\\'modal-title\\'>Call ${c.name}</div><button class=\\'modal-close\\' onclick=\\'closeModal()\\'>×</button></div><p style=\\'margin:16px 0\\'>Initiating call to ${c.name}...</p><div class=\\'modal-actions\\'><button class=\\'btn btn-primary\\' onclick=\\'closeModal()\\'>Start Call</button><button class=\\'btn btn-outline\\' onclick=\\'closeModal()\\'>Cancel</button></div></div>')"><i class="fas fa-phone"></i></button>
                      <button class="btn-icon ai-btn" title="AI Brief" onclick="navigateTo('ai-agents')"><i class="fas fa-robot"></i></button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function filterClientsTable(q) {
  const rows = document.querySelectorAll('#clients-table tbody tr');
  rows.forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(q.toLowerCase()) ? '' : 'none';
  });
}

function filterClientsBy(type, btn) {
  document.querySelectorAll('.clients-filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const rows = document.querySelectorAll('#clients-table tbody tr');
  rows.forEach(row => {
    if (type === 'all') { row.style.display = ''; return; }
    if (type === 'high') { row.style.display = row.dataset.risk === 'high' ? '' : 'none'; return; }
    if (type === 'premium') { row.style.display = row.dataset.segment === 'premium' ? '' : 'none'; return; }
    if (type === 'prospect') { row.style.display = row.dataset.segment === 'prospect' ? '' : 'none'; return; }
  });
}

function renderPoliciesPage() {
  const policies = [
    { id: 'P-200145', client: 'Patricia Nguyen', type: 'UL', faceValue: '$500K', premium: '$2,800/yr', status: 'review', statusLabel: 'At Risk' },
    { id: 'P-100320', client: 'Sandra Williams', type: 'Term', faceValue: '$850K', premium: '$3,200/yr', status: 'review', statusLabel: 'Renewal Due' },
    { id: 'P-100310', client: 'Robert Chen', type: 'WL', faceValue: '$1M', premium: '$8,400/yr', status: 'active', statusLabel: 'Active' },
    { id: 'P-200201', client: 'James Whitfield', type: 'UL', faceValue: '$750K', premium: '$4,200/yr', status: 'active', statusLabel: 'Active' },
    { id: 'P-300115', client: 'Linda Morrison', type: 'WL', faceValue: '$2M', premium: '$12,000/yr', status: 'active', statusLabel: 'Active' },
    { id: 'P-400022', client: 'Kevin Park', type: 'Term', faceValue: '$500K', premium: '$1,800/yr', status: 'pending', statusLabel: 'Pending E-Sign' },
    { id: 'P-500040', client: 'Maria Gonzalez', type: 'WL', faceValue: '$600K', premium: '$6,000/yr', status: 'active', statusLabel: 'Active' },
    { id: 'P-600011', client: 'David Thompson', type: 'Term', faceValue: '$350K', premium: '$1,200/yr', status: 'active', statusLabel: 'Active' },
  ];

  return `
    <div class="fade-in-up">
      <div class="inner-page-kpi-row">
        <div class="inner-kpi-card"><div class="ikc-label">Total Policies</div><div class="ikc-val">1,842</div><div class="ikc-sub">All product lines</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">Annual Premium</div><div class="ikc-val">$312K</div><div class="ikc-sub">Target $360K (+$48K)</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">Renewals Due (90d)</div><div class="ikc-val" style="color:var(--orange)">23</div><div class="ikc-sub">5 urgent · 18 standard</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">Lapse Risk</div><div class="ikc-val" style="color:var(--red)">4</div><div class="ikc-sub">High risk · 11 medium</div></div>
      </div>
      <div class="dash-card">
        <div class="pol-tab-bar">
          <button class="pol-tab active" data-tab="active" onclick="polSwitchTab('active')">Active Policies</button>
          <button class="pol-tab" data-tab="renewals" onclick="polSwitchTab('renewals')">Renewals <span class="nav-badge alert" style="margin-left:4px">23</span></button>
          <button class="pol-tab" data-tab="alerts" onclick="polSwitchTab('alerts')">Lapse & Alerts <span class="nav-badge alert" style="margin-left:4px">4</span></button>
          <button class="pol-tab" data-tab="claims-link" onclick="navigateTo('claims')">Claims <span class="nav-badge alert" style="margin-left:4px">7</span></button>
        </div>
        <div id="pol-pane-active">
          <div style="overflow-x:auto">
            <table class="policies-table">
              <thead><tr><th>Policy ID</th><th>Client</th><th>Type</th><th>Face Value</th><th>Premium</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                ${policies.map(p => `
                  <tr>
                    <td><span style="font-family:monospace;font-weight:700;color:var(--nyl-blue)">${p.id}</span></td>
                    <td style="font-weight:600">${p.client}</td>
                    <td><span class="act-domain-pill ins">${p.type}</span></td>
                    <td style="font-weight:600">${p.faceValue}</td>
                    <td>${p.premium}</td>
                    <td><span class="status-pill ${p.status}">${p.statusLabel}</span></td>
                    <td><div style="display:flex;gap:6px"><button class="btn-icon" onclick="navigateTo('clients')"><i class="fas fa-user"></i></button><button class="btn-icon ai-btn" onclick="navigateTo('ai-agents')"><i class="fas fa-robot"></i></button></div></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
        <div id="pol-pane-renewals" style="display:none">
          <div class="dash-card" style="margin:0;border:none;box-shadow:none;padding:0">
            <p style="color:var(--gray-500);padding:20px">23 policies due for renewal in next 90 days. 5 marked urgent. Review the Active Policies tab and filter by "Renewal Due" status.</p>
          </div>
        </div>
        <div id="pol-pane-alerts" style="display:none">
          <div style="padding:16px 0">
            ${[
              { name: 'Patricia Nguyen', risk: 87, level: 'HIGH', color: 'var(--red)', desc: 'UL under-funded · Lapse ~Jun 20' },
              { name: 'Sandra Williams', risk: 79, level: 'HIGH', color: 'var(--orange)', desc: 'Term expiry Sep 2026 · 153 days' },
              { name: 'Kevin Park', risk: 61, level: 'MED', color: 'var(--gold)', desc: 'E-sign pending · No contact 12 days' },
              { name: 'David Thompson', risk: 54, level: 'MED', color: 'var(--gold)', desc: 'Single policy · Under-insured' },
            ].map(a => `
              <div class="ri-row ri-${a.level === 'HIGH' ? 'high' : 'med'}" style="margin-bottom:8px">
                <div class="ri-risk-badge ${a.level === 'HIGH' ? 'high' : 'med'}">${a.level}</div>
                <div class="ri-info"><div class="ri-name">${a.name}</div><div class="ri-trigger">${a.desc}</div></div>
                <div class="ri-score-wrap"><div class="ri-score ${a.level === 'HIGH' ? 'high' : 'med'}">${a.risk}</div><div class="ri-score-lbl">Risk</div></div>
                <button class="ri-action-btn ${a.level === 'MED' ? 'med' : ''}" onclick="navigateTo('ai-agents')"><i class="fas fa-bolt"></i> Act</button>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderClaimsPage() {
  const claims = [
    { id: 'CLM-2026-0041', client: 'Robert Chen', type: 'WL Death Benefit', amount: '$45,000', filed: 'Mar 28', status: 'active', statusLabel: 'In Review' },
    { id: 'CLM-2026-0035', client: 'Maria Gonzalez', type: 'Disability', amount: '$12,000', filed: 'Mar 15', status: 'pending', statusLabel: 'Awaiting Docs' },
    { id: 'CLM-2026-0028', client: 'James Whitfield', type: 'LTC', amount: '$8,500/mo', filed: 'Mar 1', status: 'active', statusLabel: 'Approved' },
    { id: 'CLM-2026-0019', client: 'Linda Morrison', type: 'WL Loan', amount: '$50,000', filed: 'Feb 20', status: 'active', statusLabel: 'Processing' },
  ];

  return `
    <div class="fade-in-up">
      <div class="inner-page-kpi-row">
        <div class="inner-kpi-card"><div class="ikc-label">Open Claims</div><div class="ikc-val" style="color:var(--red)">7</div><div class="ikc-sub">4 in review · 3 pending</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">Total Claim Value</div><div class="ikc-val">$248K</div><div class="ikc-sub">This quarter</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">Avg Resolution</div><div class="ikc-val">8.2 days</div><div class="ikc-sub">Industry avg: 12 days</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">Client Satisfaction</div><div class="ikc-val">96%</div><div class="ikc-sub">Claims resolution score</div></div>
      </div>
      <div class="dash-card">
        <div class="card-header"><h3><i class="fas fa-file-medical-alt"></i> Claims Management</h3>
          <button class="btn btn-primary" style="font-size:12px;padding:6px 14px" onclick="navigateTo('ai-agents')"><i class="fas fa-robot"></i> AI Claims Review</button>
        </div>
        <div style="overflow-x:auto">
          <table class="policies-table">
            <thead><tr><th>Claim ID</th><th>Client</th><th>Type</th><th>Amount</th><th>Filed</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${claims.map(c => `
                <tr>
                  <td><span style="font-family:monospace;font-weight:700;color:var(--red)">${c.id}</span></td>
                  <td style="font-weight:600">${c.client}</td>
                  <td>${c.type}</td>
                  <td style="font-weight:600">${c.amount}</td>
                  <td>${c.filed}, 2026</td>
                  <td><span class="status-pill ${c.status}">${c.statusLabel}</span></td>
                  <td><button class="btn-icon" onclick="navigateTo('ai-agents')"><i class="fas fa-robot"></i></button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderReportsPage() {
  return `
    <div class="fade-in-up">
      <div class="inner-page-kpi-row">
        <div class="inner-kpi-card"><div class="ikc-label">YTD Revenue</div><div class="ikc-val">$1.87M</div><div class="ikc-sub">+14% vs prior year</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">YTD Commissions</div><div class="ikc-val">$187K</div><div class="ikc-sub">78% to annual target</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">New Policies YTD</div><div class="ikc-val">38</div><div class="ikc-sub">+22% vs prior year</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">Client Retention</div><div class="ikc-val">96.2%</div><div class="ikc-sub">+1.2% QoQ</div></div>
      </div>
      <div class="mybook-charts-row">
        <div class="dash-card" style="flex:2">
          <div class="card-header"><h3><i class="fas fa-chart-bar"></i> Revenue by Line of Business — YTD 2026</h3></div>
          <div style="height:280px;position:relative"><canvas id="reportRevenueChart"></canvas></div>
        </div>
        <div class="dash-card" style="flex:1">
          <div class="card-header"><h3><i class="fas fa-chart-pie"></i> Book Composition</h3></div>
          <div style="height:200px;position:relative"><canvas id="reportBookChart"></canvas></div>
          <div class="donut-legend">
            ${[['#003087','Insurance','38%'],['#059669','Investments','26%'],['#d97706','Retirement','22%'],['#7c3aed','Advisory','14%']].map(([c,l,p])=>`<div class="legend-item"><span class="legend-dot" style="background:${c}"></span><span class="legend-label">${l}</span><span class="legend-pct">${p}</span></div>`).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function initReportCharts() {
  if (typeof Chart === 'undefined') return;

  const revEl = document.getElementById('reportRevenueChart');
  if (revEl) {
    if (revEl._chartInstance) revEl._chartInstance.destroy();
    revEl._chartInstance = new Chart(revEl, {
      type: 'bar',
      data: {
        labels: ['Jan','Feb','Mar','Apr'],
        datasets: [
          { label: 'Insurance', data: [248,258,271,312], backgroundColor: '#003087', borderRadius: 4, stack: 'a' },
          { label: 'Investments', data: [62,67,72,76], backgroundColor: '#059669', borderRadius: 4, stack: 'a' },
          { label: 'Retirement', data: [38,40,43,46], backgroundColor: '#d97706', borderRadius: 4, stack: 'a' },
          { label: 'Advisory', data: [32,30,34,53], backgroundColor: '#7c3aed', borderRadius: 4, stack: 'a' },
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: true, position: 'top' } }, scales: { x: { stacked: true }, y: { stacked: true, ticks: { callback: v => `$${v}K` } } } }
    });
  }

  const bookEl = document.getElementById('reportBookChart');
  if (bookEl) {
    if (bookEl._chartInstance) bookEl._chartInstance.destroy();
    bookEl._chartInstance = new Chart(bookEl, {
      type: 'doughnut',
      data: { labels: ['Insurance','Investments','Retirement','Advisory'], datasets: [{ data: [38,26,22,14], backgroundColor: ['#003087','#059669','#d97706','#7c3aed'], borderWidth: 2, borderColor: '#fff' }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '65%' }
    });
  }
}

function renderCalendarPage() {
  const appointments = [
    { time: '10:30 AM', client: 'Kevin Park', type: 'Insurance', mode: 'Phone', duration: '30 min', status: 'now', color: 'var(--red)' },
    { time: '12:00 PM', client: 'Patricia Nguyen', type: 'Insurance', mode: 'Phone', duration: '20 min', status: 'urgent', color: 'var(--gold)' },
    { time: '2:00 PM', client: 'Robert Chen', type: 'Insurance', mode: 'Video', duration: '45 min', status: 'scheduled', color: 'var(--nyl-blue)' },
    { time: '4:30 PM', client: 'Alex Rivera', type: 'Investments', mode: 'In Person', duration: '60 min', status: 'scheduled', color: 'var(--green)' },
  ];

  return `
    <div class="fade-in-up">
      <div class="inner-page-kpi-row">
        <div class="inner-kpi-card"><div class="ikc-label">Today's Appointments</div><div class="ikc-val">4</div><div class="ikc-sub">3 urgent priority</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">This Week</div><div class="ikc-val">8</div><div class="ikc-sub">Including follow-ups</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">AI Recommended</div><div class="ikc-val" style="color:var(--purple)">3</div><div class="ikc-sub">High-value meetings</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">Pipeline Meetings</div><div class="ikc-val">14</div><div class="ikc-sub">Next 30 days</div></div>
      </div>
      <div class="dash-row-2col">
        <div class="dash-card">
          <div class="card-header"><h3><i class="fas fa-calendar-check"></i> Today — April 10, 2026</h3>
            <button class="btn btn-primary" style="font-size:12px;padding:6px 14px" onclick="navigateTo('ai-agents')"><i class="fas fa-robot"></i> AI Schedule</button>
          </div>
          <div class="appt-list">
            ${appointments.map(a => `
              <div class="appt-item${a.status === 'now' ? ' appt-now' : ''}">
                <div class="appt-time"><span class="appt-hr">${a.time.split(' ')[0]}</span><span class="appt-ampm">${a.time.split(' ')[1]}</span></div>
                <div class="appt-bar" style="background:${a.color}"></div>
                <div class="appt-detail">
                  <div class="appt-title">${a.client} · ${a.mode}</div>
                  <div class="appt-sub"><span class="act-domain-pill ins">${a.type}</span> ${a.duration}</div>
                </div>
                ${a.status === 'now' ? '<span class="appt-now-chip">Now</span>' : a.status === 'urgent' ? '<span class="appt-now-chip" style="background:var(--gold)">Urgent</span>' : ''}
              </div>
            `).join('')}
          </div>
        </div>
        <div class="dash-card">
          <div class="card-header"><h3><i class="fas fa-calendar-alt"></i> Upcoming This Month</h3></div>
          <div class="appt-list">
            ${[
              { date: 'Apr 11', client: 'Sandra Williams', type: 'Renewal Review', color: 'var(--purple)' },
              { date: 'Apr 12', client: 'Maria Gonzalez', type: 'Annuity Illustration', color: 'var(--gold)' },
              { date: 'Apr 15', client: 'Linda Morrison', type: 'Annual Review', color: 'var(--purple)' },
              { date: 'Apr 18', client: 'James Whitfield', type: 'Retirement Planning', color: 'var(--green)' },
              { date: 'Apr 20', client: 'David Thompson', type: '529 Plan Intro', color: 'var(--nyl-blue)' },
              { date: 'Apr 22', client: 'Team Review — Roger Putnam', type: 'Q1 Results', color: 'var(--nyl-blue)' },
            ].map(a => `
              <div class="appt-item">
                <div class="appt-time"><span class="appt-hr">${a.date.split(' ')[0]}</span><span class="appt-ampm">${a.date.split(' ')[1]}</span></div>
                <div class="appt-bar" style="background:${a.color}"></div>
                <div class="appt-detail">
                  <div class="appt-title">${a.client}</div>
                  <div class="appt-sub">${a.type}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderUpsellPage() {
  return `
    <div class="fade-in-up">
      <div class="inner-page-kpi-row">
        <div class="inner-kpi-card"><div class="ikc-label">Total Opportunities</div><div class="ikc-val">7</div><div class="ikc-sub">AI-identified</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">Annual Potential</div><div class="ikc-val" style="color:var(--green)">$35.2K</div><div class="ikc-sub">Across 4 domains</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">Domains</div><div class="ikc-val">4</div><div class="ikc-sub">Ins · Inv · Ret · Adv</div></div>
        <div class="inner-kpi-card"><div class="ikc-label">Conversion Rate</div><div class="ikc-val">68%</div><div class="ikc-sub">AI-recommended leads</div></div>
      </div>
      <div class="dash-card">
        <div class="card-header"><h3><i class="fas fa-arrow-trend-up"></i> Growth Opportunities — AI Detected</h3>
          <button class="btn btn-ai" style="font-size:12px;padding:6px 14px" onclick="navigateTo('ai-agents')"><i class="fas fa-robot"></i> Full Analysis</button>
        </div>
        <div class="opp-list">
          ${[
            { id: 'annuity-james', icon: 'fa-umbrella-beach', domain: 'ret', title: 'Income Annuity — James Whitfield', meta: 'Age 52 · retirement in ~13 yrs', value: '$12K/yr', priority: 'HIGHEST' },
            { id: 'estate-robert', icon: 'fa-landmark', domain: 'adv', title: 'Estate Review — Robert Chen', meta: 'Business owner · succession + NQDC gap', value: '$8K/yr', priority: 'HIGH' },
            { id: 'uma-linda', icon: 'fa-network-wired', domain: 'adv', title: 'UMA Account — Linda Morrison', meta: '$500K+ assets · Unified Managed Account', value: '$5K/yr', priority: 'HIGH' },
            { id: '401k-alex', icon: 'fa-piggy-bank', domain: 'ret', title: '401(k) Rollover — Alex Rivera', meta: 'Prospect · prior employer plan · $85K', value: '$4K/yr', priority: 'HIGH' },
            { id: 'annuity-patricia', icon: 'fa-lock', domain: 'inv', title: 'Annuity Conversion — Patricia Nguyen', meta: 'Deferred annuity · age 38 · lock in rates now', value: '$3K/yr', priority: 'MEDIUM' },
            { id: 'disability-patricia', icon: 'fa-user-shield', domain: 'ins', title: 'Disability Insurance — Patricia Nguyen', meta: 'No disability coverage · age 38', value: '$2K/yr', priority: 'MEDIUM' },
            { id: '529-david', icon: 'fa-graduation-cap', domain: 'inv', title: '529 Plan — David Thompson', meta: 'New parent · child college savings', value: '$1.2K/yr', priority: 'LOW' },
          ].map(o => `
            <div class="opp-item" onclick="openOpportunityModal('${o.id}')" style="cursor:pointer">
              <div class="opp-domain-icon ${o.domain}-bg"><i class="fas ${o.icon}"></i></div>
              <div class="opp-info">
                <div class="opp-title">${o.title} <span style="font-size:10px;background:var(--purple-light);color:var(--purple);padding:1px 6px;border-radius:20px;margin-left:6px">${o.priority}</span></div>
                <div class="opp-meta"><span class="act-domain-pill ${o.domain}">${o.domain === 'ins' ? 'Insurance' : o.domain === 'inv' ? 'Investments' : o.domain === 'ret' ? 'Retirement' : 'Advisory'}</span> ${o.meta}</div>
              </div>
              <div class="opp-value">${o.value}</div>
            </div>
          `).join('')}
        </div>
        <div class="comm-stats-row" style="margin-top:16px">
          <div class="comm-stat"><div class="cs-num green-text">$35.2K</div><div class="cs-lbl2">Total Potential/yr</div></div>
          <div class="comm-stat"><div class="cs-num">7</div><div class="cs-lbl2">Opportunities</div></div>
          <div class="comm-stat"><div class="cs-num" style="color:var(--purple)">4 Domains</div><div class="cs-lbl2">All Lines</div></div>
          <div class="comm-stat"><div class="cs-num" style="color:var(--gold)">68%</div><div class="cs-lbl2">Est. Close Rate</div></div>
        </div>
      </div>
    </div>
  `;
}

function renderProspectsPage() { return renderGenericPage('prospects', 'Prospect Pipeline'); }
function renderLeadsPage() { return renderGenericPage('leads', 'Leads — Pre-Qualification'); }
function renderCampaignsPage() { return renderGenericPage('campaigns', 'Marketing Campaigns'); }
function renderInvAccountsPage() { return renderGenericPage('inv-accounts', 'Investment Accounts'); }
function renderRetAccountsPage() { return renderGenericPage('ret-accounts', 'Annuity Accounts'); }
function renderAdvAccountsPage() { return renderGenericPage('adv-accounts', 'Advisory Accounts'); }
function renderAdvEstatePage() { return renderGenericPage('adv-estate', 'Estate Planning'); }
function renderAdvSmallBizPage() { return renderGenericPage('adv-smallbiz', 'Small Business Advisory'); }
function renderUnderwritingPage() { return renderGenericPage('underwriting', 'Underwriting Pipeline'); }
function renderFNAPage() { return renderGenericPage('fna', 'FNA Discovery'); }
function renderDeliveryPage() { return renderGenericPage('delivery', 'Policy Delivery'); }
function renderProductsPage() { return renderGenericPage('products', 'Product Intelligence Hub'); }
function renderSalesPage() { return renderGenericPage('sales', 'Sales Pipeline'); }
function renderEAppPage() { return renderGenericPage('eapp-submissions', 'E-App & Submissions'); }
function renderInvProposalsPage() { return renderGenericPage('inv-proposals', 'Investment Proposals'); }
function renderAnnApplicationPage() { return renderGenericPage('ann-application', 'Annuity Application'); }
function renderSuitabilityPage() { return renderGenericPage('suitability-review', 'Suitability Review'); }
function renderContractDeliveryPage() { return renderGenericPage('contract-delivery', 'Contract Delivery'); }
function renderAIInsightsPage() { return renderGenericPage('ai-insights', 'AI Insights'); }
function renderSettingsPage() {
  return `
    <div class="fade-in-up">
      <div class="dash-card">
        <div class="card-header"><h3><i class="fas fa-cog"></i> Settings</h3></div>
        <div style="display:flex;flex-direction:column;gap:20px;max-width:600px">
          ${[['Agent Profile','Sridhar R · Senior Agent · Eagle Platinum'],['Notification Preferences','Email · SMS · In-app alerts enabled'],['AI Copilot Settings','NOVA AI active · Daily briefings at 7:00 AM'],['Data & Privacy','GDPR compliant · Data encryption enabled'],['Integration Settings','CRM · Email · Calendar connected']].map(([t,d]) => `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:16px;background:var(--gray-50);border-radius:8px;border:1px solid var(--gray-200)">
              <div><div style="font-weight:600;color:var(--gray-900)">${t}</div><div style="font-size:12px;color:var(--gray-500);margin-top:2px">${d}</div></div>
              <button class="btn btn-outline" style="font-size:12px;padding:6px 14px">Configure</button>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderHelpPage() {
  return `
    <div class="fade-in-up">
      <div class="dash-card">
        <div class="card-header"><h3><i class="fas fa-question-circle"></i> Help & Support</h3></div>
        <div class="page-grid-3">
          ${[
            { icon: 'fa-book', title: 'Documentation', desc: 'Full platform guides and tutorials' },
            { icon: 'fa-robot', title: 'AI Copilot Help', desc: 'Learn to use NOVA AI effectively' },
            { icon: 'fa-headset', title: 'Support Contact', desc: 'Reach our support team 24/7' },
            { icon: 'fa-video', title: 'Training Videos', desc: 'Video walkthroughs for all features' },
            { icon: 'fa-bug', title: 'Report an Issue', desc: 'Submit a bug or feature request' },
            { icon: 'fa-shield-alt', title: 'Compliance Help', desc: 'Regulatory and compliance resources' },
          ].map(h => `
            <div class="dash-card" style="cursor:pointer;transition:all 0.2s" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform=''">
              <div style="font-size:24px;color:var(--nyl-blue);margin-bottom:12px"><i class="fas ${h.icon}"></i></div>
              <div style="font-weight:700;margin-bottom:4px">${h.title}</div>
              <div style="font-size:13px;color:var(--gray-500)">${h.desc}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// ─── CONTEXT MESSAGES ─────────────────────────────────────────────────────────
function sendContextMessage(msg, context) {
  navigateTo('ai-agents');
  setTimeout(() => aiSendMessage(msg), 300);
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  animateKPICards();
  console.log('🚀 NOVA Analytics Agent 360 — Loaded');
  console.log('   Platform: Azure Web App · Hono.js v4+');
  console.log('   Version: 1.0.0 · Build: Azure Static Web App');
});
