function initThemeAndTabs() {
  document.getElementById('year-now').textContent = new Date().getFullYear();

  const themeBtn = document.getElementById('theme-toggle');
  if (localStorage.getItem('qt_theme') === 'dark') {
    document.body.classList.add('dark');
    themeBtn.textContent = '☀️ Light Mode';
  }
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('qt_theme', isDark ? 'dark' : 'light');
    themeBtn.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
  });

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tool-card').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    });
  });
}

// 1. QR Code Generator
function generateQR() {
  const val = document.getElementById('qr-input').value.trim() || 'https://bananamilkpastri.github.io/quicktools/';
  const url = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(val)}`;
  document.getElementById('qr-img').src = url;
  document.getElementById('qr-download').href = url;
}

// 2. Password Generator
function generatePassword() {
  const len = parseInt(document.getElementById('pass-len').value, 10);
  const useUpper = document.getElementById('pass-upper').checked;
  const useNum = document.getElementById('pass-num').checked;
  const useSym = document.getElementById('pass-sym').checked;

  let chars = 'abcdefghijklmnopqrstuvwxyz';
  if (useUpper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (useNum) chars += '0123456789';
  if (useSym) chars += '!@#$%^&*()_+-=';

  let pass = '';
  for (let i = 0; i < len; i++) {
    pass += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  document.getElementById('pass-output').value = pass;
}

// 3. Word Counter
function updateWordStats() {
  const text = document.getElementById('word-input').value;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  const sentences = text.trim() ? text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length : 0;
  const readMin = Math.ceil(words / 200);

  document.getElementById('stat-words').textContent = words;
  document.getElementById('stat-chars').textContent = chars;
  document.getElementById('stat-sentences').textContent = sentences;
  document.getElementById('stat-read').textContent = `${readMin} min`;
}

document.addEventListener('DOMContentLoaded', () => {
  initThemeAndTabs();
  generateQR();
  generatePassword();

  document.getElementById('qr-btn').addEventListener('click', generateQR);
  document.getElementById('pass-len').addEventListener('input', (e) => {
    document.getElementById('pass-len-val').textContent = e.target.value;
    generatePassword();
  });
  document.getElementById('pass-gen').addEventListener('click', generatePassword);
  document.getElementById('pass-copy').addEventListener('click', () => {
    const out = document.getElementById('pass-output');
    navigator.clipboard.writeText(out.value);
    document.getElementById('pass-copy').textContent = 'Copied!';
    setTimeout(() => { document.getElementById('pass-copy').textContent = 'Copy'; }, 1500);
  });
  document.getElementById('word-input').addEventListener('input', updateWordStats);
});
