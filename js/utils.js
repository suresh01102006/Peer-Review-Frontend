// Toast notifications
function showToast(msg, type = 'info') {
  const container = document.getElementById('toastContainer') || createToastContainer();
  const toast = document.createElement('div');
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.style.opacity = '0', 3000);
  setTimeout(() => toast.remove(), 3400);
}

function createToastContainer() {
  const el = document.createElement('div');
  el.id = 'toastContainer'; el.className = 'toast-container';
  document.body.appendChild(el); return el;
}

// Format relative time
function timeAgo(dateStr) {
  if (!dateStr) return '';
  const diff = Date.now() - new Date(dateStr).getTime();
  const s = Math.floor(diff / 1000), m = Math.floor(s / 60),
        h = Math.floor(m / 60), d = Math.floor(h / 24);
  if (d > 0) return `${d}d ago`;
  if (h > 0) return `${h}h ago`;
  if (m > 0) return `${m}m ago`;
  return 'just now';
}

// Format date
function fmtDate(str) {
  if (!str) return 'N/A';
  return new Date(str).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
}

// Render stars (display only)
function renderStars(rating, max = 5) {
  const full = Math.floor(rating || 0);
  let html = '';
  for (let i = 1; i <= max; i++) {
    html += `<span class="star ${i <= full ? 'filled' : ''}">★</span>`;
  }
  return `<span class="stars">${html}</span>`;
}

// Render badge
function statusBadge(status) {
  const map = { PENDING: 'badge-pending', APPROVED: 'badge-approved', REJECTED: 'badge-rejected' };
  return `<span class="badge ${map[status] || ''}">${status}</span>`;
}

// User avatar initials
function avatarHtml(user, size = 32) {
  const initials = (user?.name || '?').split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase() || '?';
  return `<div class="author-avatar avatar-initial" style="width:${size}px;height:${size}px;font-size:${size * 0.35}px;border-radius:50%;flex-shrink:0">${initials}</div>`;
}

// Confetti burst
function confetti() {
  const colors = ['#7c5cbf', '#f5c842', '#22c55e', '#3db9d4', '#ef4444'];
  for (let i = 0; i < 50; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.cssText = `left:${Math.random()*100}vw;top:-10px;background:${colors[Math.floor(Math.random()*colors.length)]};transform:rotate(${Math.random()*360}deg);animation-duration:${1 + Math.random()}s;`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 2000);
  }
}

// Animate counter
function animateCount(el, target) {
  let current = 0;
  const step = target / 40;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.round(current);
    if (current >= target) clearInterval(timer);
  }, 25);
}

// Modal helpers
function openModal(id) { document.getElementById(id)?.classList.add('open'); }
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); }

// Click outside modal to close
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) e.target.classList.remove('open');
});
