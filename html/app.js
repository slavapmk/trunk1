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
const catalogSearch = document.querySelector('#catalog-search');
if (catalogSearch) {
  const items = [...document.querySelectorAll('#catalog-list .directory-item')];
  const count = document.querySelector('#catalog-count');
  const normalize = value => value.toLocaleLowerCase('ru').replaceAll('ё', 'е').trim();
  catalogSearch.addEventListener('input', () => {
    const query = normalize(catalogSearch.value);
    let visible = 0;
    for (const item of items) {
      item.hidden = !normalize(item.textContent + " " + (item.dataset.keywords || "")).includes(query);
      if (!item.hidden) visible++;
    }
    count.textContent = query ? (visible ? `Найдено разделов: ${visible}` : 'Ничего не найдено. Попробуйте другой запрос.') : 'Все разделы';
  });
}
const systemTabs = [...document.querySelectorAll('.systems-selector [role="tab"]')];
function activateSystem(tab, moveFocus = false) {
  for (const item of systemTabs) {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  }
  if (moveFocus) tab.focus();
}
for (const tab of systemTabs) {
  tab.addEventListener('click', () => activateSystem(tab));
  tab.addEventListener('keydown', event => {
    const index = systemTabs.indexOf(tab);
    let next;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % systemTabs.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + systemTabs.length) % systemTabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = systemTabs.length - 1;
    else return;
    event.preventDefault();
    activateSystem(systemTabs[next], true);
  });
}
const rackPlanner = document.querySelector('#rack-planner');
if (rackPlanner) {
  const result = document.querySelector('#rack-result');
  const detail = document.querySelector('#rack-message');
  function updateRack() {
    const inputs = [...rackPlanner.querySelectorAll('input')];
    if (inputs.some(input => !input.validity.valid || input.value === '')) {
      result.textContent = '—';
      detail.textContent = 'Высота: 1–100 U; занято и резерв: 0–100 U';
      return;
    }
    const total = Number(rackPlanner.elements.total.value);
    const used = Number(rackPlanner.elements.used.value);
    const reserved = Number(rackPlanner.elements.reserved.value);
    const free = total - used - reserved;
    if (free < 0) {
      result.textContent = 'Не хватает места';
      detail.textContent = `Превышение: ${Math.abs(free)} U`;
    } else {
      result.textContent = `${free} U`;
      detail.textContent = 'Для дальнейшего размещения';
    }
  }
  rackPlanner.addEventListener('input', updateRack);
  rackPlanner.addEventListener('submit', event => event.preventDefault());
  updateRack();
}
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!motionPreference.matches) entry.target.animate([
        { opacity: 0.65, transform: 'translateY(12px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' });
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  document.querySelectorAll('.guide-card, .article-section, .faq-list details, .systems-layout, .planner-layout').forEach(element => revealObserver.observe(element));
}
