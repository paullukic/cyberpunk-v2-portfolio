// UI logic & navigation
lucide.createIcons();

function switchTab(tabId) {
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.section-content').forEach(section => section.classList.remove('active'));
  const btn = document.getElementById(`btn-${tabId}`);
  const section = document.getElementById(tabId);
  if (btn && section) {
    btn.classList.add('active');
    section.classList.add('active');
  }
}

// Optional: default active if hash present
window.addEventListener('load', () => {
  const hash = location.hash.replace('#','');
  if (hash && document.getElementById(hash)) {
    switchTab(hash);
  }
});