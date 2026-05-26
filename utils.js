// =============================================
//  FREELANCER HUB — SHARED UTILITIES
// =============================================

// Auth guard — redirect to login if not authenticated
function requireAuth() {
  if (sessionStorage.getItem('fh_auth') !== 'true') {
    window.location.href = 'login.html';
  }
}

// Logout
function logout() {
  sessionStorage.removeItem('fh_auth');
  window.location.href = 'login.html';
}

// Toast notification
function showToast(msg, type = 'success') {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    document.body.appendChild(t);
  }
  t.className = type;
  t.innerHTML = (type === 'success' ? '✅' : '❌') + ' ' + msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// Format currency
function formatINR(n) {
  return '₹' + Number(n).toLocaleString('en-IN');
}

// Format date
function formatDate(d) {
  if (!d) return '—';
  const dt = new Date(d);
  return dt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

// Status class helper
function statusClass(s) {
  const map = {
    'In Progress': 's-inprogress',
    'Testing': 's-testing',
    'Completed': 's-completed',
    'Not Started': 's-notstarted',
    'On Hold': 's-onhold',
    'Overdue': 's-overdue',
    'Pending': 's-pending',
    'Paid': 's-paid',
    'Active': 's-active',
    'New': 's-new',
    'In Review': 's-testing',
    'To Do': 's-notstarted'
  };
  return map[s] || 's-notstarted';
}

// Priority class helper
function priorityClass(p) {
  const map = { 'High': 'p-high', 'Medium': 'p-medium', 'Low': 'p-low' };
  return map[p] || 'p-low';
}

// Set active nav link based on current page
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page) a.classList.add('active');
    else a.classList.remove('active');
  });
}

// Build sidebar HTML
function buildSidebar() {
  return `
  <div class="sidebar" id="sidebar">
    <div class="sidebar-logo">
      <div class="icon">🚀</div>
      <div class="name">Freelancer<span>Hub</span></div>
    </div>
    <nav class="nav">
      <div class="nav-section">
        <div class="nav-section-label">Main</div>
        <a href="index.html"><span class="nav-icon">📊</span> Dashboard</a>
        <a href="projects.html"><span class="nav-icon">📁</span> Projects</a>
        <a href="clients.html"><span class="nav-icon">👥</span> Clients</a>
        <a href="tasks.html"><span class="nav-icon">✅</span> Tasks</a>
        <a href="payments.html"><span class="nav-icon">💰</span> Payments</a>
      </div>
      <div class="nav-section">
        <div class="nav-section-label">More</div>
        <a href="reports.html"><span class="nav-icon">📈</span> Reports</a>
        <a href="settings.html"><span class="nav-icon">⚙️</span> Settings</a>
      </div>
    </nav>
    <div class="sidebar-user">
      <div class="user-avatar">A</div>
      <div class="user-info">
        <div class="user-name">Admin</div>
        <div class="user-email">admin@freelancerhub.com</div>
      </div>
      <div class="user-dot"></div>
      <button class="logout-btn" onclick="logout()" title="Logout">⬡</button>
    </div>
  </div>`;
}

// Build topbar HTML
function buildTopbar(title, subtitle) {
  return `
  <div class="topbar">
    <div class="topbar-title">
      <h1>${title}</h1>
      ${subtitle ? `<p>${subtitle}</p>` : ''}
    </div>
    <div class="topbar-actions">
      <div class="search-box">
        <span>🔍</span>
        <input type="text" placeholder="Search..."/>
      </div>
      <a href="settings.html" class="icon-btn" title="Settings">⚙️</a>
      <button class="icon-btn" title="Logout" onclick="logout()">🚪</button>
    </div>
  </div>`;
}

// Inject shared elements
function initPage(title, subtitle) {
  requireAuth();
  document.getElementById('sidebar-container').innerHTML = buildSidebar();
  document.getElementById('topbar-container').innerHTML = buildTopbar(title, subtitle);
  setActiveNav();
}

// Modal helpers
function openModal(id) {
  document.getElementById(id).classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// Confirm delete
function confirmDelete(msg, onConfirm) {
  if (window.confirm(msg)) onConfirm();
}

// Generate unique ID
function genId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

// Avatar color from name
function avatarColor(name) {
  const colors = ['#4f7cff','#7c5cff','#22c984','#ff8c42','#ff4f6a','#ffc542'];
  let hash = 0;
  for (let c of name) hash = (hash + c.charCodeAt(0)) % colors.length;
  return colors[hash];
}
