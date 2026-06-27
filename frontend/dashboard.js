const token = localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken');
const welcome = document.querySelector('#welcome');
const admin = document.querySelector('#admin');
if (!token) window.location.replace('/login.html');

async function load() {
  const response = await fetch('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } });
  if (!response.ok) { localStorage.removeItem('accessToken'); sessionStorage.removeItem('accessToken'); window.location.replace('/login.html'); return; }
  const { user } = await response.json();
  welcome.textContent = `Hello, ${user.firstName}. You’re signed in as ${user.role}.`;
  if (user.role === 'admin') admin.hidden = false;
}
document.querySelector('#logout').addEventListener('click', async () => {
  await fetch('/api/auth/logout', { method: 'POST', headers: { Authorization: `Bearer ${token}` } });
  localStorage.removeItem('accessToken'); sessionStorage.removeItem('accessToken'); window.location.replace('/login.html');
});
load();
