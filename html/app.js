const dialog = document.querySelector('.auth-dialog');
const form = document.querySelector('.auth-form');
const message = document.querySelector('.auth-message');
const submit = document.querySelector('.auth-submit');
document.querySelector('[data-login-open]').addEventListener('click', () => {
  message.hidden = true;
  dialog.showModal();
  document.querySelector('#login-name').focus();
});
document.querySelector('[data-login-close]').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => { form.reset(); message.hidden = true; });
form.addEventListener('submit', async event => {
  event.preventDefault();
  message.hidden = true;
  submit.disabled = true;
  try {
    const response = await fetch('/api/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: form.elements.username.value, password: form.elements.password.value }),
      cache: 'no-store'
    });
    if (!response.ok) throw new Error('unavailable');
    message.textContent = 'Не удалось войти. Повторите попытку позже.';
  } catch {
    message.textContent = 'Сервис авторизации временно недоступен. Ошибка 503. Попробуйте позже.';
  } finally {
    form.elements.password.value = '';
    message.hidden = false;
    submit.disabled = false;
  }
});
function sendMetrics() {
  if (document.visibilityState !== 'visible') return;
  const sample = { latency_ms: Math.round(8 + Math.random() * 12), load_percent: Math.round(18 + Math.random() * 25) };
  fetch('/api/metrics/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(sample), cache: 'no-store', keepalive: true }).catch(() => {});
}
setInterval(sendMetrics, 60000);
