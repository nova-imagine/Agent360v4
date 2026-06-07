import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children, title }) => {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title || 'NOVA Analytics Agent 360 | New York Life'}</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="stylesheet" href="/static/style.css" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"
        />
        <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
      </head>
      <body>
        {children}
        <script src="/static/app.js"></script>
      </body>
    </html>
  )
})

// ─── App Shell Component ──────────────────────────────────────────────────────
export function AppShell() {
  return (
    <div id="app-root">
      <Sidebar />
      <div class="main-content" id="main-content">
        <TopBar />
        <div class="page-content" id="page-content">
          <DashboardPage />
        </div>
      </div>

      {/* Modal Overlays */}
      <div id="modal-overlay" class="modal-overlay" onclick="closeModal()" style="display:none"></div>
      <div id="modal-container" class="modal-container" style="display:none"></div>

      {/* Spotlight Search */}
      <div id="spotlight-overlay" class="spotlight-overlay" style="display:none" onclick="closeSpotlight()">
        <div class="spotlight-box" onclick="event.stopPropagation()">
          <div class="spotlight-input-row">
            <i class="fas fa-search spotlight-icon"></i>
            <input
              id="spotlight-input"
              type="text"
              class="spotlight-input"
              placeholder="Search clients, policies, claims…"
              oninput="spotlightSearch(this.value)"
              onkeydown="spotlightKeyDown(event)"
            />
            <kbd class="spotlight-esc">ESC</kbd>
          </div>
          <div id="spotlight-results" class="spotlight-results"></div>
        </div>
      </div>

      {/* Notification Panel */}
      <div id="notif-panel" class="notif-panel" style="display:none">
        <NotificationPanel />
      </div>

      {/* Profile Dropdown */}
      <div id="profile-dropdown" class="profile-dropdown" style="display:none">
        <ProfileMenu />
      </div>

      {/* Page Templates (hidden, loaded by JS) */}
      <PageTemplates />
    </div>
  )
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────
function Sidebar() {
  return (
    <nav class="sidebar" id="sidebar">
      <div class="sidebar-brand">
        <div class="brand-logo">
          <i class="fas fa-shield-alt"></i>
        </div>
        <div class="brand-text">
          <span class="brand-nova">NOVA</span>
          <span class="brand-analytics">ANALYTICS</span>
          <span class="brand-tagline">Agent 360</span>
        </div>
      </div>

      <nav class="sidebar-nav">
        <div class="nav-section-label">HOME</div>
        <a class="nav-item active" onclick="navigateTo('dashboard')" href="#">
          <i class="fas fa-th-large"></i><span>Dashboard</span>
        </a>
        <a class="nav-item" onclick="navigateTo('clients')" href="#">
          <i class="fas fa-users"></i><span>Clients</span>
          <span class="nav-badge">247</span>
        </a>
        <a class="nav-item" onclick="navigateTo('calendar')" href="#">
          <i class="fas fa-calendar-alt"></i><span>AI Planner</span>
          <span class="nav-badge alert">3</span>
        </a>

        <div class="nav-section-label">MARKETING</div>
        <a class="nav-item leads-nav" onclick="navigateTo('leads')" href="#">
          <i class="fas fa-user-plus"></i><span>Leads</span>
          <span class="nav-badge" style="background:#f59e0b;color:#fff" id="leads-nav-badge">6</span>
        </a>
        <a class="nav-item campaigns-nav" onclick="navigateTo('campaigns')" href="#">
          <i class="fas fa-bullhorn"></i><span>Campaigns</span>
          <span class="nav-badge" style="background:#0891b2;color:#fff">5</span>
        </a>

        <div class="nav-section-label">SALES</div>
        <a class="nav-item" onclick="navigateTo('fna')" href="#">
          <i class="fas fa-clipboard-list"></i><span>FNA Discovery</span>
          <span class="nav-badge" style="background:#059669;color:#fff">3</span>
        </a>
        <a class="nav-item prospects-nav" onclick="navigateTo('prospects')" href="#">
          <i class="fas fa-user-clock"></i><span>Prospects</span>
          <span class="nav-badge" style="background:#7c3aed;color:#fff">14</span>
        </a>
        <a class="nav-item" onclick="navigateTo('products')" href="#">
          <i class="fas fa-file-contract"></i><span>Product Proposals</span>
        </a>
        <a class="nav-item" onclick="navigateTo('sales')" href="#">
          <i class="fas fa-route"></i><span>Sales Pipeline</span>
          <span class="nav-badge" style="background:#003087;color:#fff">2</span>
        </a>
        <a class="nav-item upsell-nav" onclick="navigateTo('upsell')" href="#">
          <i class="fas fa-arrow-trend-up"></i><span>Growth Opportunities</span>
          <span class="nav-badge" style="background:#059669;color:#fff">8</span>
        </a>

        <div class="nav-section-label">INSURANCE</div>
        <a class="nav-item eapp-submissions-nav" onclick="navigateTo('eapp-submissions')" href="#">
          <i class="fas fa-file-signature"></i><span>E-App &amp; Submissions</span>
          <span class="nav-badge" style="background:#0891b2;color:#fff">2</span>
        </a>
        <a class="nav-item" onclick="navigateTo('underwriting')" href="#">
          <i class="fas fa-microscope"></i><span>Underwriting</span>
          <span class="nav-badge" style="background:#0891b2;color:white">4</span>
        </a>
        <a class="nav-item delivery-nav" onclick="navigateTo('delivery')" href="#">
          <i class="fas fa-box-open"></i><span>Policy Delivery</span>
          <span class="nav-badge" style="background:#059669;color:#fff">2</span>
        </a>
        <a class="nav-item policies-nav" onclick="navigateTo('policies')" href="#">
          <i class="fas fa-file-contract"></i><span>Policies</span>
          <span class="nav-badge">1.8K</span>
          <span class="nav-badge alert pol-alert-nav-badge" id="pol-alert-nav-badge" title="4 active alerts">4</span>
        </a>
        <a class="nav-item claims-nav" onclick="navigateTo('claims')" href="#">
          <i class="fas fa-file-medical-alt"></i><span>Claims</span>
          <span class="nav-badge alert">7</span>
        </a>

        <div class="nav-section-label">INVESTMENTS</div>
        <a class="nav-item inv-accounts-nav" onclick="navigateTo('inv-accounts')" href="#">
          <i class="fas fa-chart-line"></i><span>Investment Accounts</span>
          <span class="nav-badge" style="background:#059669;color:#fff">12</span>
          <span class="nav-badge" style="background:#7c3aed;color:#fff;margin-left:2px">3 SR</span>
          <span class="nav-badge" style="background:#0d9488;color:#fff;margin-left:2px">5 IPS</span>
        </a>
        <a class="nav-item inv-proposals-nav" onclick="navigateTo('inv-proposals')" href="#">
          <i class="fas fa-file-invoice-dollar"></i><span>Investment Proposals</span>
          <span class="nav-badge" style="background:#003087;color:#fff">4</span>
          <span class="nav-badge" style="background:#f59e0b;color:#fff;margin-left:2px">AI</span>
        </a>

        <div class="nav-section-label">RETIREMENT</div>
        <a class="nav-item ann-application-nav" onclick="navigateTo('ann-application')" href="#">
          <i class="fas fa-file-signature"></i><span>Annuity Application</span>
          <span class="nav-badge" style="background:#0891b2;color:#fff">3</span>
        </a>
        <a class="nav-item suitability-review-nav" onclick="navigateTo('suitability-review')" href="#">
          <i class="fas fa-balance-scale"></i><span>Suitability Review</span>
          <span class="nav-badge" style="background:#d97706;color:#fff">2</span>
        </a>
        <a class="nav-item contract-delivery-nav" onclick="navigateTo('contract-delivery')" href="#">
          <i class="fas fa-hand-holding-usd"></i><span>Contract Delivery</span>
          <span class="nav-badge" style="background:#059669;color:#fff">1</span>
        </a>
        <a class="nav-item ret-accounts-nav" onclick="navigateTo('ret-accounts')" href="#">
          <i class="fas fa-umbrella-beach"></i><span>Annuity Accounts</span>
          <span class="nav-badge" style="background:#0891b2;color:#fff">6</span>
        </a>

        <div class="nav-section-label">ADVISORY</div>
        <a class="nav-item adv-accounts-nav" onclick="navigateTo('adv-accounts')" href="#">
          <i class="fas fa-gem"></i><span>Advisory Accounts</span>
          <span class="nav-badge" style="background:#7c3aed;color:#fff">4</span>
        </a>
        <a class="nav-item adv-estate-nav" onclick="navigateTo('adv-estate')" href="#">
          <i class="fas fa-gavel"></i><span>Estate Planning</span>
          <span class="nav-badge" style="background:#7c3aed;color:#fff">4</span>
        </a>
        <a class="nav-item adv-smallbiz-nav" onclick="navigateTo('adv-smallbiz')" href="#">
          <i class="fas fa-briefcase"></i><span>Small Business</span>
          <span class="nav-badge" style="background:#7c3aed;color:#fff">2</span>
        </a>

        <div class="nav-section-label">ANALYTICS</div>
        <a class="nav-item" onclick="navigateTo('reports')" href="#">
          <i class="fas fa-chart-bar"></i><span>Business Intelligence</span>
        </a>
        <a class="nav-item ai-insights-nav" onclick="navigateTo('ai-insights')" href="#">
          <i class="fas fa-brain"></i><span>AI Insights</span>
          <span class="nav-badge ai-pulse">NEW</span>
        </a>
        <a class="nav-item ai-nav" onclick="navigateTo('ai-agents')" href="#">
          <i class="fas fa-robot"></i><span>Agentic AI</span>
          <span class="nav-badge ai-pulse">AI</span>
        </a>
      </nav>

      <div class="sidebar-footer">
        <a href="#" class="nav-item small" onclick="navigateTo('settings');return false;">
          <i class="fas fa-cog"></i><span>Settings</span>
        </a>
        <a href="#" class="nav-item small" onclick="navigateTo('help');return false;">
          <i class="fas fa-question-circle"></i><span>Help</span>
        </a>
      </div>
    </nav>
  )
}

// ─── Top Bar ─────────────────────────────────────────────────────────────────
function TopBar() {
  return (
    <header class="topbar">
      <div class="topbar-left">
        <div class="page-title-area">
          <h1 class="page-title" id="page-title">Dashboard</h1>
          <div class="breadcrumb" id="page-breadcrumb">Home / Dashboard</div>
        </div>
      </div>
      <div class="topbar-right">
        <div class="search-box spotlight-trigger" onclick="openSpotlight()" title="Search (⌘K)">
          <i class="fas fa-search"></i>
          <span class="search-placeholder-text">Search clients, policies…</span>
          <kbd class="search-kbd">⌘K</kbd>
        </div>
        <button class="topbar-btn" title="AI Quick Actions" onclick="navigateTo('ai-agents')">
          <i class="fas fa-robot"></i>
          <span class="ai-indicator"></span>
        </button>
        <button class="topbar-btn notification-btn" title="Notifications" onclick="toggleNotifPanel()">
          <i class="fas fa-bell"></i>
          <span class="notif-count">5</span>
        </button>
        <div class="topbar-avatar-wrap">
          <div class="topbar-avatar" id="topbar-avatar" onclick="toggleProfileMenu()" title="Sridhar R — click to open profile">SR</div>
          <div class="topbar-online-dot"></div>
        </div>
      </div>
    </header>
  )
}

// ─── Notification Panel ───────────────────────────────────────────────────────
function NotificationPanel() {
  return (
    <div class="notif-panel-inner">
      <div class="notif-panel-header">
        <span><i class="fas fa-bell"></i> Notifications</span>
        <button onclick="toggleNotifPanel()" style="background:none;border:none;cursor:pointer;font-size:18px;color:var(--gray-500)">×</button>
      </div>
      <div class="notif-list">
        <div class="notif-item urgent">
          <div class="notif-icon"><i class="fas fa-exclamation-circle"></i></div>
          <div class="notif-body">
            <div class="notif-title">Patricia Nguyen — UL lapse risk</div>
            <div class="notif-desc">Policy under-funded. Lapse in ~68 days. Call today.</div>
            <div class="notif-time">7:02 AM · Today</div>
          </div>
        </div>
        <div class="notif-item high">
          <div class="notif-icon"><i class="fas fa-calendar-times"></i></div>
          <div class="notif-body">
            <div class="notif-title">Sandra Williams — Term renewal approaching</div>
            <div class="notif-desc">Policy expires Sep 2026. Conversion window closing.</div>
            <div class="notif-time">Yesterday · 3:15 PM</div>
          </div>
        </div>
        <div class="notif-item medium">
          <div class="notif-icon"><i class="fas fa-bolt"></i></div>
          <div class="notif-body">
            <div class="notif-title">Fed Rate +0.25% — Annuity Opportunity</div>
            <div class="notif-desc">38 clients now eligible for favorable annuity pricing.</div>
            <div class="notif-time">Apr 9, 2026 · 9:00 AM</div>
          </div>
        </div>
        <div class="notif-item medium">
          <div class="notif-icon"><i class="fas fa-file-alt"></i></div>
          <div class="notif-body">
            <div class="notif-title">Kevin Park — E-signature pending</div>
            <div class="notif-desc">Application awaiting client signature. 2 days overdue.</div>
            <div class="notif-time">Apr 8, 2026 · 11:30 AM</div>
          </div>
        </div>
        <div class="notif-item low">
          <div class="notif-icon"><i class="fas fa-chart-line"></i></div>
          <div class="notif-body">
            <div class="notif-title">S&amp;P 500 +2.3% — Portfolio Review</div>
            <div class="notif-desc">VUL sub-account performance up. 3 clients need rebalance.</div>
            <div class="notif-time">Apr 7, 2026 · 4:00 PM</div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Profile Menu ────────────────────────────────────────────────────────────
function ProfileMenu() {
  return (
    <div class="profile-menu-inner">
      <div class="profile-menu-header">
        <div class="profile-avatar-lg">SR</div>
        <div>
          <div class="profile-name">Sridhar R</div>
          <div class="profile-role">Senior Agent · New York Life</div>
          <div class="profile-level"><i class="fas fa-star" style="color:var(--nyl-gold)"></i> Eagle Agent — Platinum Level</div>
        </div>
      </div>
      <div class="profile-menu-items">
        <a href="#" class="profile-menu-item" onclick="navigateTo('settings');toggleProfileMenu();return false;">
          <i class="fas fa-user-cog"></i> Profile &amp; Settings
        </a>
        <a href="#" class="profile-menu-item" onclick="navigateTo('reports');toggleProfileMenu();return false;">
          <i class="fas fa-chart-bar"></i> My Performance
        </a>
        <a href="#" class="profile-menu-item" onclick="navigateTo('help');toggleProfileMenu();return false;">
          <i class="fas fa-question-circle"></i> Help &amp; Support
        </a>
        <div class="profile-menu-divider"></div>
        <a href="#" class="profile-menu-item text-red">
          <i class="fas fa-sign-out-alt"></i> Sign Out
        </a>
      </div>
    </div>
  )
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────
function DashboardPage() {
  return (
    <div class="page dashboard-page" id="dashboard-page">
      {/* Welcome Banner */}
      <div class="welcome-banner">
        <div class="welcome-text">
          <h2>Good morning, Sridhar! 👋</h2>
          <p>You have <strong>18 pending actions</strong> and <strong>3 urgent items</strong> today. · <span class="date-chip">Friday, April 10, 2026</span></p>
        </div>
        <div class="welcome-actions">
          <button class="btn btn-primary" onclick="navigateTo('ai-agents')">
            <i class="fas fa-robot"></i> Ask AI Copilot
          </button>
        </div>
      </div>

      {/* Tab Bar */}
      <div class="home-tab-bar">
        <button class="home-tab active" id="home-tab-today" onclick="switchHomeTab('today',this)">
          <i class="fas fa-bolt"></i> Today
        </button>
        <button class="home-tab" id="home-tab-mybook" onclick="switchHomeTab('mybook',this)">
          <i class="fas fa-book-open"></i> My Book
        </button>
      </div>

      {/* Today Tab */}
      <div class="home-tab-pane active" id="home-pane-today">
        {/* Policy Alert Ribbon */}
        <div class="pol-alert-ribbon" id="pol-alert-ribbon">
          <div class="par-icon"><i class="fas fa-bell"></i></div>
          <div class="par-alerts">
            <div class="par-alert par-urgent" onclick="navigateTo('policies');polSwitchTab('alerts')" title="Click to open Lapse &amp; Alerts tab">
              <i class="fas fa-exclamation-circle"></i>
              <span><strong>Patricia Nguyen</strong> — UL under-funded, lapse in ~68 days</span>
              <span class="par-chip urgent">Urgent</span>
            </div>
            <div class="par-alert par-high" onclick="navigateTo('policies');polSwitchTab('alerts')" title="Click to open Lapse &amp; Alerts tab">
              <i class="fas fa-calendar-times"></i>
              <span><strong>Sandra Williams</strong> — Term expiry Sep 15 · conversion window closing</span>
              <span class="par-chip high">High</span>
            </div>
            <div class="par-alert par-med" onclick="navigateTo('policies');polSwitchTab('alerts')" title="Click to open Lapse &amp; Alerts tab">
              <i class="fas fa-heartbeat"></i>
              <span><strong>James Whitfield</strong> — LTC coverage gap $180/day · review due</span>
              <span class="par-chip med">Med</span>
            </div>
          </div>
          <div class="par-cta">
            <button class="par-view-btn" onclick="navigateTo('policies');polSwitchTab('alerts')">
              <i class="fas fa-arrow-right"></i> View All 4
            </button>
            <button class="par-dismiss-btn" onclick="document.getElementById('pol-alert-ribbon').style.display='none'" title="Dismiss">
              <i class="fas fa-times"></i>
            </button>
          </div>
        </div>

        {/* AI Briefing Strip */}
        <div class="ai-briefing-strip">
          <div class="aib-label">
            <i class="fas fa-robot"></i> AI Daily Brief <span class="aib-time">7:02 AM</span>
          </div>
          <div class="aib-items">
            <div class="aib-item urgent" onclick="openAIBriefAction('lapse-patricia')" style="cursor:pointer">
              <i class="fas fa-exclamation-circle"></i>
              <span><strong>Patricia Nguyen</strong> — UL policy under-funded, lapse risk in ~68 days. Schedule call today.</span>
              <span class="aib-action-chip"><i class="fas fa-bolt"></i> Act Now</span>
            </div>
            <div class="aib-item opportunity" onclick="openAIBriefAction('fed-rate')" style="cursor:pointer">
              <i class="fas fa-bolt"></i>
              <span><strong>Fed rate +0.25%</strong> — Annuity pricing now favorable for 38 clients. Reach out before window closes.</span>
              <span class="aib-action-chip opp"><i class="fas fa-arrow-right"></i> Review</span>
            </div>
            <div class="aib-item insight" onclick="openAIBriefAction('annuity-james')" style="cursor:pointer">
              <i class="fas fa-lightbulb"></i>
              <span><strong>James Whitfield (52)</strong> — Retirement planning window: income annuity conversation aligns with life-stage.</span>
              <span class="aib-action-chip ins"><i class="fas fa-arrow-right"></i> Review</span>
            </div>
          </div>
          <button class="aib-dismiss" onclick="this.closest('.ai-briefing-strip').style.display='none'" title="Dismiss">
            <i class="fas fa-times"></i>
          </button>
        </div>

        {/* KPI Grid */}
        <div class="kpi-grid">
          <div class="kpi-card" onclick="navigateTo('clients')" style="cursor:pointer">
            <div class="kpi-icon blue"><i class="fas fa-users"></i></div>
            <div class="kpi-data">
              <div class="kpi-value">247</div>
              <div class="kpi-label">Total Clients</div>
              <div class="kpi-trend up"><i class="fas fa-arrow-up"></i> +8 this month</div>
            </div>
          </div>
          <div class="kpi-card" onclick="navigateTo('reports')" style="cursor:pointer">
            <div class="kpi-icon gold"><i class="fas fa-dollar-sign"></i></div>
            <div class="kpi-data">
              <div class="kpi-value">$487K</div>
              <div class="kpi-label">Monthly Revenue</div>
              <div class="kpi-trend up"><i class="fas fa-arrow-up"></i> +12% MoM</div>
            </div>
          </div>
          <div class="kpi-card" onclick="navigateTo('reports')" style="cursor:pointer">
            <div class="kpi-icon green"><i class="fas fa-layer-group"></i></div>
            <div class="kpi-data">
              <div class="kpi-value">$8.1M</div>
              <div class="kpi-label">Total AUM + Premiums</div>
              <div class="kpi-trend up"><i class="fas fa-arrow-up"></i> +8% QoQ</div>
            </div>
          </div>
          <div class="kpi-card" onclick="navigateTo('policies')" style="cursor:pointer">
            <div class="kpi-icon orange"><i class="fas fa-sync-alt"></i></div>
            <div class="kpi-data">
              <div class="kpi-value">23</div>
              <div class="kpi-label">Renewals Due (90d)</div>
              <div class="kpi-trend warning"><i class="fas fa-exclamation-circle"></i> 5 urgent</div>
            </div>
          </div>
          <div class="kpi-card" onclick="navigateTo('prospects')" style="cursor:pointer">
            <div class="kpi-icon red"><i class="fas fa-user-clock"></i></div>
            <div class="kpi-data">
              <div class="kpi-value">14</div>
              <div class="kpi-label">Active Prospects</div>
              <div class="kpi-trend up"><i class="fas fa-arrow-up"></i> $142K pipeline</div>
            </div>
          </div>
          <div class="kpi-card" onclick="navigateTo('reports')" style="cursor:pointer">
            <div class="kpi-icon purple"><i class="fas fa-star"></i></div>
            <div class="kpi-data">
              <div class="kpi-value">94%</div>
              <div class="kpi-label">Client Satisfaction</div>
              <div class="kpi-trend up"><i class="fas fa-arrow-up"></i> +2% QoQ</div>
            </div>
          </div>
        </div>

        {/* Book Snapshot Strip */}
        <div class="book-snapshot-strip">
          <div class="bss-card bss-insurance" onclick="navigateTo('policies')" style="cursor:pointer">
            <div class="bss-icon"><i class="fas fa-shield-alt"></i></div>
            <div class="bss-body">
              <div class="bss-label">Insurance</div>
              <div class="bss-primary">$312K <span class="bss-sub">annual premium</span></div>
              <div class="bss-meta">1,842 policies · 23 renewals due</div>
            </div>
            <div class="bss-trend up"><i class="fas fa-arrow-up"></i>+9%</div>
          </div>
          <div class="bss-card bss-investments" onclick="navigateTo('inv-accounts')" style="cursor:pointer">
            <div class="bss-icon"><i class="fas fa-chart-line"></i></div>
            <div class="bss-body">
              <div class="bss-label">Investments</div>
              <div class="bss-primary">$4.2M <span class="bss-sub">AUM</span></div>
              <div class="bss-meta">Annuities · Mutual Funds · ETFs · 529s</div>
            </div>
            <div class="bss-trend up"><i class="fas fa-arrow-up"></i>+14%</div>
          </div>
          <div class="bss-card bss-retirement" onclick="navigateTo('ret-accounts')" style="cursor:pointer">
            <div class="bss-icon"><i class="fas fa-umbrella-beach"></i></div>
            <div class="bss-body">
              <div class="bss-label">Retirement</div>
              <div class="bss-primary">$1.8M <span class="bss-sub">income assets</span></div>
              <div class="bss-meta">38 clients in accumulation phase</div>
            </div>
            <div class="bss-trend up"><i class="fas fa-arrow-up"></i>+6%</div>
          </div>
          <div class="bss-card bss-advisory" onclick="navigateTo('adv-accounts')" style="cursor:pointer">
            <div class="bss-icon"><i class="fas fa-handshake"></i></div>
            <div class="bss-body">
              <div class="bss-label">Advisory Services</div>
              <div class="bss-primary">$2.1M <span class="bss-sub">managed assets</span></div>
              <div class="bss-meta">Wealth · Estate · Business Services</div>
            </div>
            <div class="bss-trend up"><i class="fas fa-arrow-up"></i>+11%</div>
          </div>
        </div>

        {/* 2-Column Row: Action Items + Quick Wins */}
        <div class="dash-row-2col">
          <div class="dash-card activity-card">
            <div class="card-header">
              <h3><i class="fas fa-bolt"></i> Action Items</h3>
              <span class="badge badge-red" onclick="navigateTo('clients')" style="cursor:pointer" title="View all clients">18</span>
            </div>
            <div class="activity-list">
              <div class="activity-item high" onclick="openActionItemModal('renewal-sandra')" style="cursor:pointer">
                <div class="act-icon ins-color"><i class="fas fa-sync-alt"></i></div>
                <div class="act-content">
                  <div class="act-title">Renewal Due — Sandra Williams</div>
                  <div class="act-desc"><span class="act-domain-pill ins">Insurance</span> Policy P-100320 expires Sep 2026</div>
                </div>
                <span class="act-badge high">Urgent</span>
              </div>
              <div class="activity-item high" onclick="openActionItemModal('annuity-patricia')" style="cursor:pointer">
                <div class="act-icon inv-color"><i class="fas fa-coins"></i></div>
                <div class="act-content">
                  <div class="act-title">Annuity Review — Patricia Nguyen</div>
                  <div class="act-desc"><span class="act-domain-pill inv">Investments</span> Deferred annuity illustration ready</div>
                </div>
                <span class="act-badge ai">AI Alert</span>
              </div>
              <div class="activity-item high" onclick="openActionItemModal('followup-kevin')" style="cursor:pointer">
                <div class="act-icon ins-color"><i class="fas fa-phone"></i></div>
                <div class="act-content">
                  <div class="act-title">Follow-up — Kevin Park</div>
                  <div class="act-desc"><span class="act-domain-pill ins">Insurance</span> Pending application needs response</div>
                </div>
                <span class="act-badge high">Urgent</span>
              </div>
              <div class="activity-item medium" onclick="openActionItemModal('retirement-james')" style="cursor:pointer">
                <div class="act-icon ret-color"><i class="fas fa-umbrella-beach"></i></div>
                <div class="act-content">
                  <div class="act-title">Retirement Planning — James Whitfield</div>
                  <div class="act-desc"><span class="act-domain-pill ret">Retirement</span> Income annuity conversation at age 52</div>
                </div>
                <span class="act-badge ai">AI Insight</span>
              </div>
              <div class="activity-item medium" onclick="openActionItemModal('estate-james')" style="cursor:pointer">
                <div class="act-icon adv-color"><i class="fas fa-landmark"></i></div>
                <div class="act-content">
                  <div class="act-title">Estate Planning — James Whitfield</div>
                  <div class="act-desc"><span class="act-domain-pill adv">Advisory</span> Trust review + will update recommended</div>
                </div>
                <span class="act-badge ai">AI Insight</span>
              </div>
              <div class="activity-item medium" onclick="openActionItemModal('wealth-linda')" style="cursor:pointer">
                <div class="act-icon adv-color"><i class="fas fa-gem"></i></div>
                <div class="act-content">
                  <div class="act-title">Wealth Management — Linda Morrison</div>
                  <div class="act-desc"><span class="act-domain-pill adv">Advisory</span> UMA account candidate — $500K+ assets</div>
                </div>
                <span class="act-badge medium">Scheduled</span>
              </div>
              <div class="activity-item medium" onclick="openActionItemModal('claim-robert')" style="cursor:pointer">
                <div class="act-icon ins-color"><i class="fas fa-file-alt"></i></div>
                <div class="act-content">
                  <div class="act-title">Claim Review — Robert Chen</div>
                  <div class="act-desc"><span class="act-domain-pill ins">Insurance</span> Policy P-100310 awaiting adjuster</div>
                </div>
                <span class="act-badge medium">In Progress</span>
              </div>
            </div>
            <div class="activity-footer">
              <button class="act-view-all-btn" onclick="navigateTo('clients')"><i class="fas fa-users"></i> All Clients</button>
              <button class="act-view-all-btn" onclick="navigateTo('policies')"><i class="fas fa-file-contract"></i> Policies</button>
              <button class="act-view-all-btn" onclick="navigateTo('claims')"><i class="fas fa-file-alt"></i> Claims</button>
              <button class="act-view-all-btn" onclick="navigateTo('calendar')"><i class="fas fa-calendar"></i> Calendar</button>
            </div>
          </div>

          <div class="dash-card">
            <div class="card-header">
              <h3><i class="fas fa-trophy"></i> Today's Quick Wins</h3>
              <span style="font-size:11px;color:var(--green);font-weight:700;background:var(--green-light);padding:3px 10px;border-radius:20px">2 of 5 done</span>
            </div>
            <div class="quick-wins-list">
              <div class="qw-item done" onclick="openQuickWinModal('qw-sandra-renewal')" style="cursor:pointer">
                <span class="qw-check done"><i class="fas fa-check"></i></span>
                <span class="qw-text">Sent renewal quote to Sandra Williams</span>
                <span class="qw-badge done-badge">Done</span>
              </div>
              <div class="qw-item done" onclick="openQuickWinModal('qw-robert-claim')" style="cursor:pointer">
                <span class="qw-check done"><i class="fas fa-check"></i></span>
                <span class="qw-text">Reviewed Robert Chen claim P-100310 documents</span>
                <span class="qw-badge done-badge">Done</span>
              </div>
              <div class="qw-item" onclick="openQuickWinModal('qw-patricia-call')" style="cursor:pointer">
                <span class="qw-check"><i class="fas fa-circle"></i></span>
                <span class="qw-text">Call Patricia Nguyen re: UL policy funding gap</span>
                <span class="qw-badge urgent">Urgent</span>
              </div>
              <div class="qw-item" onclick="openQuickWinModal('qw-kevin-brief')" style="cursor:pointer">
                <span class="qw-check"><i class="fas fa-circle"></i></span>
                <span class="qw-text">Prepare Kevin Park follow-up call brief</span>
                <span class="qw-badge">Today</span>
              </div>
              <div class="qw-item" onclick="openQuickWinModal('qw-annuity-review')" style="cursor:pointer">
                <span class="qw-check"><i class="fas fa-circle"></i></span>
                <span class="qw-text">Review annuity rate change impact (38 clients)</span>
                <span class="qw-badge">AI Rec</span>
              </div>
            </div>

            <div class="comm-widget-divider"></div>
            <div class="comm-widget">
              <div class="comm-widget-header">
                <span><i class="fas fa-wallet"></i> Commissions This Month</span>
                <button class="btn-link" onclick="switchHomeTab('mybook', document.getElementById('home-tab-mybook'))">Full View →</button>
              </div>
              <div class="comm-widget-total" onclick="openCommissionModal('monthly')" style="cursor:pointer">$42,180</div>
              <div class="comm-widget-meta">
                <span class="cwm-ytd">$187K YTD</span>
                <span class="cwm-sep">·</span>
                <span class="cwm-pct green-text">78% to target</span>
                <span class="cwm-sep">·</span>
                <span class="cwm-pending"><i class="fas fa-clock"></i> $8.4K pending</span>
              </div>
              <div class="comm-widget-bars">
                <div class="cwb-row">
                  <span class="cwb-lbl"><i class="fas fa-circle" style="color:#003087;font-size:8px"></i> Ins</span>
                  <div class="cwb-outer"><div class="cwb-inner" style="width:55%;background:#003087"></div></div>
                  <span class="cwb-amt">$23.2K</span>
                </div>
                <div class="cwb-row">
                  <span class="cwb-lbl"><i class="fas fa-circle" style="color:#059669;font-size:8px"></i> Inv</span>
                  <div class="cwb-outer"><div class="cwb-inner" style="width:24%;background:#059669"></div></div>
                  <span class="cwb-amt">$10.1K</span>
                </div>
                <div class="cwb-row">
                  <span class="cwb-lbl"><i class="fas fa-circle" style="color:#d97706;font-size:8px"></i> Ret</span>
                  <div class="cwb-outer"><div class="cwb-inner" style="width:13%;background:#d97706"></div></div>
                  <span class="cwb-amt">$5.5K</span>
                </div>
                <div class="cwb-row">
                  <span class="cwb-lbl"><i class="fas fa-circle" style="color:#7c3aed;font-size:8px"></i> Adv</span>
                  <div class="cwb-outer"><div class="cwb-inner" style="width:8%;background:#7c3aed"></div></div>
                  <span class="cwb-amt">$3.4K</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Row: Calendar + Lapse Risk Monitor */}
        <div class="dash-row-2col">
          <div class="dash-card appt-card">
            <div class="card-header">
              <h3><i class="fas fa-calendar-check"></i> Today &amp; Upcoming</h3>
              <button class="btn-link" onclick="navigateTo('calendar')">Full Calendar →</button>
            </div>
            <div class="appt-date-header">Today — Friday, April 10, 2026</div>
            <div class="appt-list">
              <div class="appt-item appt-now">
                <div class="appt-time"><span class="appt-hr">10:30</span><span class="appt-ampm">AM</span></div>
                <div class="appt-bar appt-bar-red"></div>
                <div class="appt-detail">
                  <div class="appt-title">Kevin Park — Policy Follow-up Call</div>
                  <div class="appt-sub"><span class="act-domain-pill ins">Insurance</span> Phone · 30 min · Pending app response</div>
                </div>
                <span class="appt-now-chip">Now</span>
              </div>
              <div class="appt-item">
                <div class="appt-time"><span class="appt-hr">12:00</span><span class="appt-ampm">PM</span></div>
                <div class="appt-bar appt-bar-gold"></div>
                <div class="appt-detail">
                  <div class="appt-title">Patricia Nguyen — UL Policy Review</div>
                  <div class="appt-sub"><span class="act-domain-pill ins">Insurance</span> Phone · 20 min · Funding gap urgent</div>
                </div>
                <span class="appt-now-chip" style="background:#d97706">Urgent</span>
              </div>
              <div class="appt-item">
                <div class="appt-time"><span class="appt-hr">2:00</span><span class="appt-ampm">PM</span></div>
                <div class="appt-bar appt-bar-blue"></div>
                <div class="appt-detail">
                  <div class="appt-title">Robert Chen — Claim Status Update</div>
                  <div class="appt-sub"><span class="act-domain-pill ins">Insurance</span> Video · 45 min · CLM-2026-0041</div>
                </div>
              </div>
              <div class="appt-item">
                <div class="appt-time"><span class="appt-hr">4:30</span><span class="appt-ampm">PM</span></div>
                <div class="appt-bar appt-bar-green"></div>
                <div class="appt-detail">
                  <div class="appt-title">Alex Rivera — New Prospect Meeting</div>
                  <div class="appt-sub"><span class="act-domain-pill inv">Investments</span> In Person · 60 min · 401k rollover $85K</div>
                </div>
              </div>
            </div>
            <div class="appt-date-header" style="margin-top:12px">This Week</div>
            <div class="appt-list">
              <div class="appt-item">
                <div class="appt-time"><span class="appt-hr">Apr</span><span class="appt-ampm">11</span></div>
                <div class="appt-bar appt-bar-purple"></div>
                <div class="appt-detail">
                  <div class="appt-title">Sandra Williams — Renewal Quote Review</div>
                  <div class="appt-sub"><span class="act-domain-pill ins">Insurance</span> Phone · 30 min · Term expiry Sep 2026</div>
                </div>
              </div>
              <div class="appt-item">
                <div class="appt-time"><span class="appt-hr">Apr</span><span class="appt-ampm">12</span></div>
                <div class="appt-bar appt-bar-gold"></div>
                <div class="appt-detail">
                  <div class="appt-title">Maria Gonzalez — Annuity Illustration</div>
                  <div class="appt-sub"><span class="act-domain-pill ret">Retirement</span> Video · 45 min · Income annuity options</div>
                </div>
              </div>
            </div>
            <div class="appt-date-header" style="margin-top:12px">Upcoming</div>
            <div class="appt-list">
              <div class="appt-item">
                <div class="appt-time"><span class="appt-hr">Apr</span><span class="appt-ampm">15</span></div>
                <div class="appt-bar appt-bar-purple"></div>
                <div class="appt-detail">
                  <div class="appt-title">Linda Morrison — Annual Review</div>
                  <div class="appt-sub"><span class="act-domain-pill adv">Advisory</span> UMA + Estate planning · 90 min</div>
                </div>
              </div>
              <div class="appt-item">
                <div class="appt-time"><span class="appt-hr">Apr</span><span class="appt-ampm">18</span></div>
                <div class="appt-bar appt-bar-green"></div>
                <div class="appt-detail">
                  <div class="appt-title">James Whitfield — Retirement Planning</div>
                  <div class="appt-sub"><span class="act-domain-pill ret">Retirement</span> Deferred annuity illustration · 60 min</div>
                </div>
              </div>
              <div class="appt-item">
                <div class="appt-time"><span class="appt-hr">Apr</span><span class="appt-ampm">20</span></div>
                <div class="appt-bar appt-bar-blue"></div>
                <div class="appt-detail">
                  <div class="appt-title">David Thompson — 529 Plan Introduction</div>
                  <div class="appt-sub"><span class="act-domain-pill inv">Investments</span> In Person · 30 min · College savings</div>
                </div>
              </div>
              <div class="appt-item">
                <div class="appt-time"><span class="appt-hr">Apr</span><span class="appt-ampm">22</span></div>
                <div class="appt-bar appt-bar-blue"></div>
                <div class="appt-detail">
                  <div class="appt-title">Team Review — Roger Putnam</div>
                  <div class="appt-sub"><span class="act-domain-pill ins">Insurance</span> Q1 Results · All product lines · 90 min</div>
                </div>
              </div>
            </div>
          </div>

          <div class="dash-card">
            <div class="card-header">
              <h3><i class="fas fa-exclamation-triangle"></i> Lapse Risk Monitor</h3>
              <button class="btn-link" onclick="navigateTo('policies');polSwitchTab('alerts')">View All →</button>
            </div>
            <div class="lapse-summary-bar">
              <div class="lapse-seg high-risk"><span class="lapse-count">4</span><span class="lapse-lbl">High Risk</span></div>
              <div class="lapse-seg med-risk"><span class="lapse-count">11</span><span class="lapse-lbl">Medium Risk</span></div>
              <div class="lapse-seg low-risk"><span class="lapse-count">232</span><span class="lapse-lbl">Low Risk</span></div>
            </div>
            <div class="ri-rows">
              <div class="ri-row ri-high" onclick="openRetentionModal('ret-patricia')">
                <div class="ri-risk-badge high">HIGH</div>
                <div class="ri-info">
                  <div class="ri-name">Patricia Nguyen</div>
                  <div class="ri-trigger"><i class="fas fa-battery-quarter"></i> UL Under-funded · Lapse ~Jun 20</div>
                </div>
                <div class="ri-score-wrap"><div class="ri-score high">87</div><div class="ri-score-lbl">Risk</div></div>
                <button class="ri-action-btn" onclick="event.stopPropagation();openRetentionModal('ret-patricia')"><i class="fas fa-bolt"></i> Act</button>
              </div>
              <div class="ri-row ri-high" onclick="openRetentionModal('ret-sandra')">
                <div class="ri-risk-badge high">HIGH</div>
                <div class="ri-info">
                  <div class="ri-name">Sandra Williams</div>
                  <div class="ri-trigger"><i class="fas fa-calendar-times"></i> Term Renewal · Sep 2026 · 153 days</div>
                </div>
                <div class="ri-score-wrap"><div class="ri-score high">79</div><div class="ri-score-lbl">Risk</div></div>
                <button class="ri-action-btn" onclick="event.stopPropagation();openRetentionModal('ret-sandra')"><i class="fas fa-bolt"></i> Act</button>
              </div>
              <div class="ri-row ri-med" onclick="openRetentionModal('ret-kevin')">
                <div class="ri-risk-badge med">MED</div>
                <div class="ri-info">
                  <div class="ri-name">Kevin Park</div>
                  <div class="ri-trigger"><i class="fas fa-pause-circle"></i> Policy Pending · No contact 12 days</div>
                </div>
                <div class="ri-score-wrap"><div class="ri-score med">61</div><div class="ri-score-lbl">Risk</div></div>
                <button class="ri-action-btn med" onclick="event.stopPropagation();openRetentionModal('ret-kevin')"><i class="fas fa-phone"></i> Call</button>
              </div>
              <div class="ri-row ri-med" onclick="openRetentionModal('ret-david')">
                <div class="ri-risk-badge med">MED</div>
                <div class="ri-info">
                  <div class="ri-name">David Thompson</div>
                  <div class="ri-trigger"><i class="fas fa-shield-alt"></i> Single policy · Under-insured · Age 33</div>
                </div>
                <div class="ri-score-wrap"><div class="ri-score med">54</div><div class="ri-score-lbl">Risk</div></div>
                <button class="ri-action-btn med" onclick="event.stopPropagation();openRetentionModal('ret-david')"><i class="fas fa-phone"></i> Call</button>
              </div>
            </div>
            <div class="ri-forecast-strip" style="margin-top:12px">
              <div class="ri-fc-card urgent">
                <div class="ri-fc-icon"><i class="fas fa-battery-quarter"></i></div>
                <div class="ri-fc-body">
                  <div class="ri-fc-label">Patricia Nguyen</div>
                  <div class="ri-fc-val red">Lapse in ~68d</div>
                  <div class="ri-fc-bar-outer"><div class="ri-fc-bar red" style="width:87%"></div></div>
                </div>
              </div>
              <div class="ri-fc-card high">
                <div class="ri-fc-icon"><i class="fas fa-calendar-times"></i></div>
                <div class="ri-fc-body">
                  <div class="ri-fc-label">Sandra Williams</div>
                  <div class="ri-fc-val orange">Term Expiry 153d</div>
                  <div class="ri-fc-bar-outer"><div class="ri-fc-bar orange" style="width:79%"></div></div>
                </div>
              </div>
              <div class="ri-fc-card med">
                <div class="ri-fc-icon"><i class="fas fa-coins"></i></div>
                <div class="ri-fc-body">
                  <div class="ri-fc-label">James Whitfield</div>
                  <div class="ri-fc-val purple">LTC Gap — Review</div>
                  <div class="ri-fc-bar-outer"><div class="ri-fc-bar purple" style="width:48%"></div></div>
                </div>
              </div>
            </div>
            <button class="ri-view-all-btn" onclick="navigateTo('policies')"><i class="fas fa-heartbeat"></i> Lapse Prevention Dashboard →</button>
          </div>
        </div>

        {/* 2-Column Row: Opportunity Radar + Monthly Goals */}
        <div class="dash-row-2col">
          <div class="dash-card commission-card">
            <div class="card-header">
              <h3><i class="fas fa-crosshairs"></i> Opportunity Radar</h3>
              <span class="comm-ytd-badge">AI Detected</span>
            </div>
            <div class="opp-list">
              {[
                { id: 'annuity-patricia', icon: 'fa-lock', domain: 'inv', title: 'Annuity Conversion — Patricia Nguyen', meta: 'Deferred annuity · age 38 · lock in rates now', value: '$3K/yr' },
                { id: 'annuity-james', icon: 'fa-umbrella-beach', domain: 'ret', title: 'Income Annuity — James Whitfield', meta: 'Age 52 · retirement in ~13 yrs', value: '$12K/yr' },
                { id: 'uma-linda', icon: 'fa-network-wired', domain: 'adv', title: 'UMA Account — Linda Morrison', meta: '$500K+ assets · Unified Managed Account', value: '$5K/yr' },
                { id: 'estate-robert', icon: 'fa-landmark', domain: 'adv', title: 'Estate Review — Robert Chen', meta: 'Business owner · succession + NQDC gap', value: '$8K/yr' },
                { id: '529-david', icon: 'fa-graduation-cap', domain: 'inv', title: '529 Plan — David Thompson', meta: 'New parent · child college savings', value: '$1.2K/yr' },
                { id: 'disability-patricia', icon: 'fa-user-shield', domain: 'ins', title: 'Disability Insurance — Patricia Nguyen', meta: 'No disability coverage · age 38', value: '$2K/yr' },
                { id: '401k-alex', icon: 'fa-piggy-bank', domain: 'ret', title: '401(k) Rollover — Alex Rivera', meta: 'Prospect · prior employer plan · $85K', value: '$4K/yr' },
              ].map(opp => (
                <div class="opp-item" onclick={`openOpportunityModal('${opp.id}')`} style="cursor:pointer">
                  <div class={`opp-domain-icon ${opp.domain}-bg`}><i class={`fas ${opp.icon}`}></i></div>
                  <div class="opp-info">
                    <div class="opp-title">{opp.title}</div>
                    <div class="opp-meta"><span class={`act-domain-pill ${opp.domain}`}>{opp.domain === 'ins' ? 'Insurance' : opp.domain === 'inv' ? 'Investments' : opp.domain === 'ret' ? 'Retirement' : 'Advisory'}</span> {opp.meta}</div>
                  </div>
                  <div class="opp-value">{opp.value}</div>
                </div>
              ))}
            </div>
            <div class="comm-stats-row" style="margin-top:12px">
              <div class="comm-stat"><div class="cs-num green-text">$35.2K</div><div class="cs-lbl2">Total Potential</div></div>
              <div class="comm-stat"><div class="cs-num">7</div><div class="cs-lbl2">Opportunities</div></div>
              <div class="comm-stat"><div class="cs-num" style="color:#7c3aed">4 Domains</div><div class="cs-lbl2">All Lines</div></div>
            </div>
            <button class="btn btn-ai" style="width:100%;margin-top:10px" onclick="navigateTo('upsell')">
              <i class="fas fa-robot"></i> Full AI Opportunity Analysis
            </button>
          </div>

          <div class="dash-card donut-card">
            <div class="card-header">
              <h3><i class="fas fa-chart-bar"></i> Monthly Goals</h3>
              <span class="goal-days-left">21 days left</span>
            </div>
            <div class="goal-list">
              {[
                { id: 'insurance-premium', icon: 'fa-shield-alt', color: '#003087', label: 'Insurance Premium', val: '$312K', target: '$360K', pct: 87, gap: '$48K to target' },
                { id: 'investment-aum', icon: 'fa-chart-line', color: '#059669', label: 'Investment AUM', val: '$4.2M', target: '$5M', pct: 84, gap: '$800K to target', barClass: 'green' },
                { id: 'retirement-clients', icon: 'fa-umbrella-beach', color: '#d97706', label: 'Retirement Clients', val: '38', target: '45', pct: 84, gap: '7 more needed', barClass: 'gold' },
                { id: 'advisory-clients', icon: 'fa-handshake', color: '#7c3aed', label: 'Advisory Clients', val: '59', target: '80', pct: 74, gap: '21 more needed', barClass: 'purple' },
                { id: 'multi-product', icon: 'fa-layer-group', color: '#dc2626', label: 'Multi-Product Clients', val: '1.8', target: '2.5 avg', pct: 72, gap: 'Cross-sell gap', barClass: 'orange' },
                { id: 'new-appointments', icon: 'fa-calendar-check', color: '#0891b2', label: 'New Appointments', val: '14', target: '20', pct: 70, gap: '6 more needed', barStyle: 'background:#0891b2' },
              ].map(g => (
                <div class="goal-item" onclick={`openGoalModal('${g.id}')`} style="cursor:pointer">
                  <div class="goal-meta">
                    <span class="goal-name"><i class={`fas ${g.icon}`} style={`color:${g.color};width:14px;margin-right:4px`}></i>{g.label}</span>
                    <span class="goal-val">{g.val}<span class="goal-target"> / {g.target}</span></span>
                  </div>
                  <div class="goal-bar-outer">
                    <div class={`goal-bar-inner ${g.barClass || ''}`} style={`width:${g.pct}%;${g.barStyle || ''}`}></div>
                  </div>
                  <div class="goal-footer">
                    <span class="goal-pct" style={g.barStyle ? `color:${g.color}` : ''}>{g.pct}%</span>
                    <span class="goal-gap">{g.gap}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Market Intelligence */}
        <div class="dash-card market-intel-card" style="margin-top:20px">
          <div class="card-header">
            <h3><i class="fas fa-globe"></i> Market Intelligence</h3>
            <span class="badge" style="background:var(--purple-light);color:var(--purple);font-size:11px;padding:3px 10px;border-radius:20px">AI Monitored</span>
          </div>
          <div class="market-intel-grid">
            <div class="mi-card mi-high">
              <div class="mi-badge high">HIGH IMPACT</div>
              <div class="mi-title"><i class="fas fa-percentage"></i> Fed Rate Hike +0.25% — Apr 9, 2026</div>
              <div class="mi-desc">Annuity pricing favorable · 38 clients affected · $4.2M AUM rebalance opportunity</div>
            </div>
            <div class="mi-card mi-watch">
              <div class="mi-badge watch">WATCH</div>
              <div class="mi-title"><i class="fas fa-cloud-rain"></i> Northeast Storm Event — Catastrophic Flooding Risk</div>
              <div class="mi-desc">4 client properties in affected zone · Check LTC &amp; disability riders · Claims spike likely</div>
            </div>
            <div class="mi-card mi-opp">
              <div class="mi-badge opp">OPPORTUNITY</div>
              <div class="mi-title"><i class="fas fa-chart-line"></i> S&amp;P 500 +2.3% WTD — Equity markets rally</div>
              <div class="mi-desc">VUL sub-account performance up · 3 portfolio rebalance clients · Investment review opportunity</div>
            </div>
          </div>
          <div class="sentiment-row">
            <div class="sent-card">
              <div class="sent-label">Insurance Sentiment</div>
              <div class="sent-score positive">72 / 100</div>
              <div class="sent-desc">Positive</div>
            </div>
            <div class="sent-card">
              <div class="sent-label">Market Volatility Index</div>
              <div class="sent-score moderate">38 / 100</div>
              <div class="sent-desc">Moderate</div>
            </div>
            <div class="sent-card">
              <div class="sent-label">Claims Risk Index</div>
              <div class="sent-score elevated">54 / 100</div>
              <div class="sent-desc">Elevated</div>
            </div>
            <div class="sent-card">
              <div class="sent-label">Renewal Opportunity</div>
              <div class="sent-score strong">81 / 100</div>
              <div class="sent-desc">Strong</div>
            </div>
          </div>
        </div>

        {/* Smart Outreach Queue */}
        <div class="dash-card" style="margin-top:20px">
          <div class="card-header">
            <h3><i class="fas fa-paper-plane"></i> Smart Outreach Queue</h3>
            <button class="btn-link" onclick="navigateTo('campaigns')">All Campaigns →</button>
          </div>
          <div class="outreach-table-wrap">
            <table class="outreach-table">
              <thead>
                <tr>
                  <th>#</th><th>Client</th><th>Segment</th><th>Action</th><th>Next Step</th><th>Channel</th><th>Value</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { rank: 1, initials: 'PN', name: 'Patricia Nguyen', segment: 'Mid Market UL + VUL', action: 'Lapse Risk 94%', next: 'Retention Save', channel: 'Email', value: '$5,800/yr', color: 'var(--red)' },
                  { rank: 2, initials: 'SW', name: 'Sandra Williams', segment: 'Term expiring 153d', action: 'Term Renewal 153 days', next: 'Conversion Upsell', channel: 'Email + SMS', value: '$8,200/yr', color: 'var(--orange)' },
                  { rank: 3, initials: 'KP', name: 'Kevin Park', segment: 'Emerging Term pending', action: 'E-Signature Pending 2 days', next: 'Close Deal', channel: 'SMS', value: '$1,800/yr', color: 'var(--gold)' },
                  { rank: 4, initials: 'LM', name: 'Linda Morrison', segment: 'Premium $812K portfolio', action: 'UMA Transfer + Estate Review', next: 'Cross-Sell', channel: 'Email', value: '$2,800/yr fee', color: 'var(--purple)' },
                  { rank: 5, initials: 'RC', name: 'Robert Chen', segment: 'High Value Business owner', action: 'Estate Plan + NQDC Review', next: 'Advisory', channel: 'Call', value: '$2,000/yr', color: 'var(--nyl-blue)' },
                  { rank: 6, initials: 'JW', name: 'James Whitfield', segment: 'High Value Retirement gap', action: 'Retirement Income Gap $8,500/mo', next: 'Retirement', channel: 'Email', value: '$4,800/yr', color: 'var(--green)' },
                  { rank: 7, initials: 'MG', name: 'Maria Gonzalez', segment: 'High Value No Advisory', action: 'No Advisory Services Gap', next: 'Cross-Sell', channel: 'Email', value: '$2,400/yr', color: 'var(--nyl-gold)' },
                  { rank: 8, initials: 'DT', name: 'David Thompson', segment: 'Emerging Single policy only', action: 'No Investments or Retirement', next: 'Upsell', channel: 'SMS', value: '$1,200/yr', color: 'var(--gray-500)' },
                  { rank: 9, initials: 'AR', name: 'Alex Rivera', segment: 'Prospect WL $500K', action: 'Meeting Apr 12 Pre-brief ready', next: 'Meeting Prep', channel: 'Email', value: '$4,800/yr', color: 'var(--nyl-blue)' },
                  { rank: 10, initials: 'MS', name: 'Michael Santos', segment: 'Prospect UL $750K hot deal', action: 'Lab Results Apr 14 Follow-up', next: 'Close Deal', channel: 'Call + Email', value: '$6,400/yr', color: 'var(--red)' },
                ].map(r => (
                  <tr onclick="navigateTo('clients')" style="cursor:pointer">
                    <td><span class="oq-rank">{r.rank}</span></td>
                    <td>
                      <div class="oq-client-cell">
                        <span class="oq-avatar" style={`background:${r.color}`}>{r.initials}</span>
                        <span class="oq-name">{r.name}</span>
                      </div>
                    </td>
                    <td><span class="oq-segment">{r.segment}</span></td>
                    <td><span class="oq-action">{r.action}</span></td>
                    <td><span class="oq-next-step">{r.next}</span></td>
                    <td><span class="oq-channel">{r.channel}</span></td>
                    <td><strong style="color:var(--green)">{r.value}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* My Book Tab */}
      <div class="home-tab-pane" id="home-pane-mybook" style="display:none">
        <div class="mybook-charts-row">
          <div class="dash-card" style="flex:2">
            <div class="card-header">
              <h3><i class="fas fa-chart-bar"></i> Revenue by Line of Business</h3>
              <div style="display:flex;gap:8px">
                <button class="btn-tiny active" id="rb-ytd">YTD</button>
                <button class="btn-tiny" id="rb-qtr">QTR</button>
                <button class="btn-tiny" id="rb-mom">MoM</button>
              </div>
            </div>
            <div style="height:260px;position:relative">
              <canvas id="revenueChart"></canvas>
            </div>
          </div>
          <div class="dash-card" style="flex:1">
            <div class="card-header">
              <h3><i class="fas fa-chart-pie"></i> Book Composition</h3>
            </div>
            <div style="height:200px;position:relative">
              <canvas id="bookCompositionChart"></canvas>
            </div>
            <div class="donut-legend">
              {[
                { color: '#003087', label: 'Insurance', pct: '38%' },
                { color: '#059669', label: 'Investments', pct: '26%' },
                { color: '#d97706', label: 'Retirement', pct: '22%' },
                { color: '#7c3aed', label: 'Advisory', pct: '14%' },
              ].map(l => (
                <div class="legend-item">
                  <span class="legend-dot" style={`background:${l.color}`}></span>
                  <span class="legend-label">{l.label}</span>
                  <span class="legend-pct">{l.pct}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Page Templates ───────────────────────────────────────────────────────────
function PageTemplates() {
  return (
    <div style="display:none" id="page-templates">
      {/* Templates loaded by JavaScript navigateTo() function */}
    </div>
  )
}
