const form = document.querySelector('[data-auth-form]');
const toast = document.querySelector('#toast');
const endpoint = form?.dataset.mode === 'register' ? '/api/auth/register' : '/api/auth/login';

function showToast(message, type = 'success') {
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => { toast.className = 'toast'; }, 3500);
}

function setFieldError(name, message = '') {
  const input = form.elements[name];
  const help = document.querySelector(`[data-error="${name}"]`);
  input?.setAttribute('aria-invalid', Boolean(message));
  if (help) help.textContent = message;
}

document.querySelectorAll('[data-password-toggle]').forEach((button) => {
  button.addEventListener('click', () => {
    const input = document.querySelector(button.dataset.passwordToggle);
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    button.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
    button.textContent = isPassword ? 'Hide' : 'Show';
  });
});

form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  form.querySelectorAll('[data-error]').forEach((item) => { item.textContent = ''; });
  form.querySelectorAll('input').forEach((item) => item.removeAttribute('aria-invalid'));
  const button = form.querySelector('button[type="submit"]');
  const values = Object.fromEntries(new FormData(form));
  if (form.dataset.mode === 'register' && values.password !== values.confirmPassword) {
    setFieldError('confirmPassword', 'Passwords do not match.'); return;
  }
  button.disabled = true;
  button.textContent = form.dataset.mode === 'register' ? 'Creating account…' : 'Signing in…';
  try {
    const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) });
    const body = await response.json();
    if (!response.ok) {
      Object.entries(body.fields || {}).forEach(([name, message]) => setFieldError(name, message));
      throw new Error(body.error || 'Unable to continue.');
    }
    const storage = form.elements.remember?.checked ? localStorage : sessionStorage;
    localStorage.removeItem('accessToken'); sessionStorage.removeItem('accessToken');
    storage.setItem('accessToken', body.token);
    showToast(body.message);
    window.setTimeout(() => { window.location.href = '/dashboard.html'; }, 500);
  } catch (error) { showToast(error.message, 'error'); }
  finally {
    button.disabled = false;
    button.textContent = form.dataset.mode === 'register' ? 'Create account' : 'Sign in';
  }
});
