const pages = [
  {
    "url": "/",
    "title": "Обзор",
    "category": "Разделы",
    "keywords": ""
  },
  {
    "url": "/sites",
    "title": "Площадки",
    "category": "Разделы",
    "keywords": ""
  },
  {
    "url": "/fra-01",
    "title": "FRA-01",
    "category": "Площадки",
    "keywords": "Франкфурт EU-CENTRAL"
  },
  {
    "url": "/sto-01",
    "title": "STO-01",
    "category": "Площадки",
    "keywords": "Стокгольм EU-NORTH"
  },
  {
    "url": "/waw-01",
    "title": "WAW-01",
    "category": "Площадки",
    "keywords": "Варшава EU-EAST"
  },
  {
    "url": "/links",
    "title": "Каналы",
    "category": "Разделы",
    "keywords": ""
  },
  {
    "url": "/fra-sto",
    "title": "RF-L01",
    "category": "Каналы",
    "keywords": "FRA-01 → STO-01"
  },
  {
    "url": "/fra-waw",
    "title": "RF-L02",
    "category": "Каналы",
    "keywords": "FRA-01 → WAW-01"
  },
  {
    "url": "/sto-waw",
    "title": "RF-L03",
    "category": "Каналы",
    "keywords": "STO-01 → WAW-01"
  },
  {
    "url": "/replication",
    "title": "Репликация",
    "category": "Разделы",
    "keywords": ""
  },
  {
    "url": "/media-assets",
    "title": "media-assets",
    "category": "Репликация",
    "keywords": ""
  },
  {
    "url": "/db-snapshots",
    "title": "db-snapshots",
    "category": "Репликация",
    "keywords": ""
  },
  {
    "url": "/config-bundles",
    "title": "config-bundles",
    "category": "Репликация",
    "keywords": ""
  },
  {
    "url": "/archive-ledger",
    "title": "archive-ledger",
    "category": "Репликация",
    "keywords": ""
  },
  {
    "url": "/maintenance",
    "title": "Окна работ",
    "category": "Разделы",
    "keywords": ""
  },
  {
    "url": "/mw-104",
    "title": "MW-104",
    "category": "Окна работ",
    "keywords": "Обновление коммутаторов FRA-01 FRA-01 Запланировано"
  },
  {
    "url": "/mw-105",
    "title": "MW-105",
    "category": "Окна работ",
    "keywords": "Проверка восстановления STO-01 STO-01 Запланировано"
  },
  {
    "url": "/mw-103",
    "title": "MW-103",
    "category": "Окна работ",
    "keywords": "Инвентаризация оптики WAW-01 WAW-01 Завершено"
  },
  {
    "url": "/incidents",
    "title": "Инциденты",
    "category": "Разделы",
    "keywords": ""
  },
  {
    "url": "/inc-028",
    "title": "INC-028",
    "category": "Инциденты",
    "keywords": "Рост очереди снапшотов WAW-01 Наблюдение"
  },
  {
    "url": "/inc-027",
    "title": "INC-027",
    "category": "Инциденты",
    "keywords": "Повышенная задержка RF-L01 STO-01 Закрыт"
  },
  {
    "url": "/inc-026",
    "title": "INC-026",
    "category": "Инциденты",
    "keywords": "Неполный манифест архива WAW-01 Закрыт"
  },
  {
    "url": "/capacity",
    "title": "Ёмкость",
    "category": "Разделы",
    "keywords": ""
  },
  {
    "url": "/runbooks",
    "title": "Регламенты",
    "category": "Разделы",
    "keywords": ""
  },
  {
    "url": "/check-link",
    "title": "Контроль межплощадочного канала",
    "category": "Регламенты",
    "keywords": ""
  },
  {
    "url": "/restore-snapshot",
    "title": "Проверка восстановления снапшота",
    "category": "Регламенты",
    "keywords": ""
  },
  {
    "url": "/verify-replica",
    "title": "Сверка объектной реплики",
    "category": "Регламенты",
    "keywords": ""
  },
  {
    "url": "/handover",
    "title": "Передача дежурной смены",
    "category": "Регламенты",
    "keywords": ""
  },
  {
    "url": "/change-window",
    "title": "Подготовка окна обслуживания",
    "category": "Регламенты",
    "keywords": ""
  },
  {
    "url": "/glossary",
    "title": "Глоссарий",
    "category": "Разделы",
    "keywords": ""
  },
  {
    "url": "/observability",
    "title": "Наблюдаемость",
    "category": "Наблюдаемость",
    "keywords": ""
  },
  {
    "url": "/telemetry",
    "title": "История измерений",
    "category": "История измерений",
    "keywords": "rtt csv мониторинг телеметрия"
  },
  {
    "url": "/inventory",
    "title": "Инвентаризация",
    "category": "Инвентаризация",
    "keywords": ""
  },
  {
    "url": "/change-log",
    "title": "Журнал изменений",
    "category": "Журнал изменений",
    "keywords": ""
  },
  {
    "url": "/reports",
    "title": "Отчёты",
    "category": "Отчёты",
    "keywords": ""
  },
  {
    "url": "/dependencies",
    "title": "Карта зависимостей",
    "category": "Инженерные данные",
    "keywords": ""
  },
  {
    "url": "/shift",
    "title": "Передача смены",
    "category": "Инженерные данные",
    "keywords": ""
  },
  {
    "url": "/telemetry-nov-01",
    "title": "Телеметрия · 01 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-01 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-02",
    "title": "Телеметрия · 02 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-02 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-03",
    "title": "Телеметрия · 03 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-03 Фоновая сверка объектного каталога RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-04",
    "title": "Телеметрия · 04 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-04 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-05",
    "title": "Телеметрия · 05 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-05 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-06",
    "title": "Телеметрия · 06 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-06 Проверка резервной очереди RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-07",
    "title": "Телеметрия · 07 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-07 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-08",
    "title": "Телеметрия · 08 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-08 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-09",
    "title": "Телеметрия · 09 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-09 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-10",
    "title": "Телеметрия · 10 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-10 Пробная передача архивных блоков RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-11",
    "title": "Телеметрия · 11 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-11 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-12",
    "title": "Телеметрия · 12 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-12 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-13",
    "title": "Телеметрия · 13 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-13 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-14",
    "title": "Телеметрия · 14 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-14 Догоняющая репликация после окна работ RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-15",
    "title": "Телеметрия · 15 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-15 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-16",
    "title": "Телеметрия · 16 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-16 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-17",
    "title": "Телеметрия · 17 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-17 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-18",
    "title": "Телеметрия · 18 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-18 Пакетная выгрузка снимков RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-19",
    "title": "Телеметрия · 19 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-19 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-20",
    "title": "Телеметрия · 20 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-20 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-21",
    "title": "Телеметрия · 21 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-21 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-22",
    "title": "Телеметрия · 22 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-22 Испытание резервного направления RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-23",
    "title": "Телеметрия · 23 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-23 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-24",
    "title": "Телеметрия · 24 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-24 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-25",
    "title": "Телеметрия · 25 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-25 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-26",
    "title": "Телеметрия · 26 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-26 Пиковая нагрузка объектного хранилища RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-27",
    "title": "Телеметрия · 27 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-27 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-28",
    "title": "Телеметрия · 28 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-28 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-29",
    "title": "Телеметрия · 29 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-29 Сверка реплик перед закрытием периода RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/telemetry-nov-30",
    "title": "Телеметрия · 30 ноября",
    "category": "Телеметрия",
    "keywords": "2026-11-30 Штатная синтетическая нагрузка RF-L01 RF-L02 RF-L03"
  },
  {
    "url": "/november",
    "title": "Архив ноября",
    "category": "Инженерный центр",
    "keywords": ""
  },
  {
    "url": "/optical-paths",
    "title": "Оптические тракты",
    "category": "Инженерный центр",
    "keywords": ""
  },
  {
    "url": "/power-zones",
    "title": "Электропитание",
    "category": "Инженерный центр",
    "keywords": ""
  },
  {
    "url": "/thermal-zones",
    "title": "Тепловые зоны",
    "category": "Инженерный центр",
    "keywords": ""
  },
  {
    "url": "/rack-acceptance",
    "title": "Приёмка стоек",
    "category": "Инженерный центр",
    "keywords": ""
  },
  {
    "url": "/recovery-lab",
    "title": "Лаборатория восстановления",
    "category": "Инженерный центр",
    "keywords": ""
  },
  {
    "url": "/network-slo",
    "title": "Бюджет качества каналов",
    "category": "Инженерный центр",
    "keywords": ""
  },
  {
    "url": "/traffic-budget",
    "title": "Планирование резерва",
    "category": "Инженерный центр",
    "keywords": ""
  },
  {
    "url": "/interconnect-handover",
    "title": "Приёмка межплощадочной линии",
    "category": "Инженерный центр",
    "keywords": ""
  },
  {
    "url": "/infrastructure-gallery",
    "title": "Инфраструктура в деталях",
    "category": "Инженерный центр",
    "keywords": ""
  },
  {
    "url": "/engineering",
    "title": "Инженерный центр",
    "category": "Инженерный центр",
    "keywords": ""
  }
];

const searchDialog = document.querySelector('#search-dialog');
const searchInput = document.querySelector('#site-search');
const results = document.querySelector('#search-results');
const menu = document.querySelector('.menu');
const sidebar = document.querySelector('#sidebar');

function updateSearch() {
  const words = searchInput.value.trim().toLocaleLowerCase('ru').split(/\s+/);
  const matches = pages.filter(({title, category, url, keywords}) => {
    const text = [title, category, url, keywords].join(' ').toLocaleLowerCase('ru');
    return words.every(word => text.includes(word));
  });
  results.replaceChildren();
  if (matches.length === 0) {
    results.textContent = 'Страницы по этому запросу не найдены.';
    return;
  }
  for (const {url, title, category} of matches) {
    const link = document.createElement('a');
    const section = document.createElement('small');
    link.href = url;
    section.textContent = category;
    link.append(title, section);
    results.append(link);
  }
}

function openSearch() {
  if (searchDialog.open) return;
  searchInput.value = '';
  updateSearch();
  searchDialog.showModal();
  searchInput.focus();
}

document.querySelector('.search').addEventListener('click', openSearch);
searchInput.addEventListener('input', updateSearch);
searchInput.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    searchDialog.close();
  } else if (event.key === 'Enter') {
    results.querySelector('a')?.click();
  }
});
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    openSearch();
  }
  if (event.key === 'Escape' && sidebar.classList.contains('open')) menu.click();
});
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(sidebar.classList.toggle('open')));
});

for (const input of document.querySelectorAll('[data-filter]')) {
  const panel = input.closest('.table-panel');
  const rows = Array.from(panel.querySelectorAll('tbody tr'));
  const count = panel.querySelector('[data-count]');
  function filter() {
    const query = input.value.trim().toLocaleLowerCase('ru');
    for (const row of rows) {
      row.hidden = !row.textContent.toLocaleLowerCase('ru').includes(query);
    }
    count.textContent = 'Записей: ' + rows.filter(row => !row.hidden).length + ' / ' + rows.length;
  }
  input.addEventListener('input', filter);
  filter();
}

const sampleDate = document.querySelector('#sample-date');
if (sampleDate) {
  const sampleView = document.querySelector('#sample-view');
  sampleDate.addEventListener('change', () => {
    const template = document.getElementById('sample-' + sampleDate.value);
    if (template) sampleView.replaceChildren(template.content.cloneNode(true));
  });
}

const shiftList = document.querySelector('#shift-checklist');
if (shiftList) {
  const checks = [...shiftList.querySelectorAll('input')];
  const progress = document.querySelector('#shift-progress');
  const key = 'regionflow.shift.v1';
  let saved = [];
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(stored)) saved = stored;
  } catch {
    // The checklist remains usable if persistent storage is unavailable.
  }
  for (const check of checks) check.checked = saved.includes(check.value);
  function updateShift() {
    const checked = checks.filter(check => check.checked).map(check => check.value);
    progress.textContent = checked.length + ' / ' + checks.length;
    try {
      localStorage.setItem(key, JSON.stringify(checked));
    } catch {
      // Keep the current marks in memory when storage is unavailable.
    }
  }
  shiftList.addEventListener('change', updateShift);
  document.querySelector('.clear-shift').addEventListener('click', () => {
    for (const check of checks) check.checked = false;
    updateShift();
  });
  updateShift();
}
