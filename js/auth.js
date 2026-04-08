// Authentication helpers
function getToken()   { return localStorage.getItem('jwtToken'); }
function getUser()    { try { return JSON.parse(localStorage.getItem('currentUser')); } catch { return null; } }
function isAdmin()    { return getUser()?.role === 'ADMIN'; }
function isStudent()  { return getUser()?.role === 'STUDENT'; }
function isLoggedIn() { return !!getToken(); }

async function login(email, password) {
  const data = await API.post('/auth/login', { email, password });
  localStorage.setItem('jwtToken', data.token);
  localStorage.setItem('currentUser', JSON.stringify(data.user));
  return data;
}

async function signup(name, email, password, role) {
  const data = await API.post('/auth/signup', { name, email, password, role });
  localStorage.setItem('jwtToken', data.token);
  localStorage.setItem('currentUser', JSON.stringify(data.user));
  return data;
}

function logout() {
  localStorage.removeItem('jwtToken');
  localStorage.removeItem('currentUser');
  window.location.href = '/index';
}

function requireAuth() {
  if (!isLoggedIn()) { window.location.href = '/index'; return false; }
  return true;
}

function requireAdmin() {
  if (!requireAuth()) return false;
  if (!isAdmin()) { window.location.href = '/dashboard'; return false; }
  return true;
}

// Populate nav with current user info
function initNav() {
  const user = getUser();
  if (!user) return;

  // Set avatar initials
  const avatarEl = document.getElementById('navAvatar');
  if (avatarEl) avatarEl.textContent = user.name?.charAt(0)?.toUpperCase() || 'U';

  // Set user name in dropdown
  const nameEl = document.getElementById('navUserName');
  if (nameEl) nameEl.textContent = user.name;

  const emailEl = document.getElementById('navUserEmail');
  if (emailEl) emailEl.textContent = user.email;

  // Show admin links
  document.querySelectorAll('.admin-only').forEach(el => {
    el.style.display = isAdmin() ? '' : 'none';
  });
  document.querySelectorAll('.student-only').forEach(el => {
    el.style.display = isStudent() ? '' : 'none';
  });

  // Set active nav link
  const path = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });

  // Load unread notification count
  loadNotifCount();
}

// Toggle notification panel
function toggleNotifPanel() {
  const panel = document.getElementById('notifPanel');
  if (panel) {
    const isOpen = panel.classList.contains('open');
    closeAllDropdowns();
    if (!isOpen) { panel.classList.add('open'); loadNotifications(); }
  }
}

// Toggle avatar dropdown
function toggleAvatarDropdown() {
  const dd = document.getElementById('avatarDropdown');
  if (dd) {
    const isOpen = dd.classList.contains('open');
    closeAllDropdowns();
    if (!isOpen) dd.classList.add('open');
  }
}

function closeAllDropdowns() {
  document.querySelectorAll('.avatar-dropdown, .notif-panel').forEach(el => el.classList.remove('open'));
}

// Close dropdowns on outside click
document.addEventListener('click', e => {
  if (!e.target.closest('.avatar-wrapper') && !e.target.closest('.notif-btn') && !e.target.closest('.notif-panel')) {
    closeAllDropdowns();
  }
});

async function loadNotifCount() {
  try {
    const data = await API.get('/notifications/unread-count');
    const badge = document.getElementById('notifBadge');
    if (badge) {
      badge.textContent = data.count;
      badge.classList.toggle('show', data.count > 0);
    }
  } catch {}
}

async function loadNotifications() {
  const list = document.getElementById('notifList');
  if (!list) return;
  try {
    const notifs = await API.get('/notifications');
    if (!notifs.length) {
      list.innerHTML = '<div class="empty-state"><p>No notifications yet</p></div>';
      return;
    }
    list.innerHTML = notifs.map(n => `
      <div class="notif-item ${n.read ? '' : 'unread'}" onclick="markNotifRead(${n.id})">
        <strong style="font-size:.85rem">${n.type?.replace(/_/g,' ')}</strong>
        <p>${n.message}</p>
        <span class="notif-time">${timeAgo(n.createdAt)}</span>
      </div>
    `).join('');
  } catch {}
}

async function markNotifRead(id) {
  try { await API.patch(`/notifications/${id}/read`); await loadNotifCount(); loadNotifications(); } catch {}
}

async function markAllNotifRead() {
  try { await API.patch('/notifications/read-all'); await loadNotifCount(); loadNotifications(); } catch {}
}
