'use strict';

const routes = [
  {
    name: 'media-assets', type: 'Объектное хранилище',
    source: 'Франкфурт', target: 'Стокгольм',
    policy: 'Каждые 15 минут', size: '1,20 ТБ', progress: 100
  },
  {
    name: 'db-snapshots', type: 'Снимки томов',
    source: 'Франкфурт', target: 'Варшава',
    policy: 'Каждый час', size: '280 ГБ', progress: 74
  },
  {
    name: 'config-bundles', type: 'Набор конфигураций',
    source: 'Стокгольм', target: 'Варшава',
    policy: 'При обновлении версии', size: '1,8 ГБ', progress: 100
  }
];

const buttons = [...document.querySelectorAll('#routes button')];
const fields = Object.fromEntries(
  ['type', 'name', 'state', 'route', 'policy', 'size']
    .map(key => [key, document.getElementById('detail-' + key)])
);
const progress = document.getElementById('progress');
const progressLabel = document.getElementById('progress-text');
let selected = routes[0];

function routeStatus(route) {
  return route.progress === 100 ? 'Готово' : 'В процессе';
}

function showRoute(index) {
  selected = routes[index];
  const values = {
    type: selected.type,
    name: selected.name,
    state: routeStatus(selected),
    route: selected.source + ' → ' + selected.target,
    policy: selected.policy,
    size: selected.size
  };
  for (const [key, value] of Object.entries(values)) {
    fields[key].textContent = value;
  }
  fields.state.className = 'state ' + (selected.progress === 100 ? 'ready' : 'running');
  progress.value = selected.progress;
  progress.textContent = selected.progress + '%';
  progressLabel.textContent = 'Передано ' + selected.progress + '%';
  buttons.forEach((button, position) => button.setAttribute('aria-pressed', position === index));
}

buttons.forEach((button, index) => {
  button.addEventListener('click', () => showRoute(index));
});

document.getElementById('export').addEventListener('click', () => {
  const summary = { demo: true, ...selected, status: routeStatus(selected) };
  const file = new Blob([JSON.stringify(summary, null, 2) + '\n'], { type: 'application/json' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = selected.name + '-replication.json';
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
});
