let subjects = loadKey('subjects', DEFAULT_SUBJECTS);
let lessons = loadKey('lessons', DEFAULT_LESSONS);
let selectedWeek = currentWeek();

function loadKey(key, def) {
  const saved = localStorage.getItem(key);
  if (saved) return JSON.parse(saved);
  return def.slice();
}

function save() {
  localStorage.setItem('subjects', JSON.stringify(subjects));
  localStorage.setItem('lessons', JSON.stringify(lessons));
}

function subjectName(id) {
  const s = subjects.find((x) => x.id === id);
  return s ? s.name : '???';
}

function nextId(arr) {
  return arr.length ? Math.max(...arr.map((x) => x.id)) + 1 : 1;
}

function currentWeek() {
  const start = new Date(SEMESTER_START);
  const startMonday = new Date(start);
  startMonday.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  const diff = Math.floor((new Date() - startMonday) / (1000 * 60 * 60 * 24 * 7));
  return (diff % 2) + 1;
}

function lessonsFor(day, week) {
  return lessons
    .filter((l) => l.day === day && (l.week === 0 || l.week === week))
    .sort((a, b) => a.num - b.num);
}

function lessonHtml(l) {
  return `
    <div class="lesson">
      <span class="num">${l.num}</span>
      <span class="time">${TIMES[l.num - 1]}</span>
      <span class="name">${subjectName(l.subject)}
        <span class="teacher">${l.teacher}</span>
      </span>
      <span class="type ${l.type}">${TYPES[l.type]}</span>
      <button onclick="removeLesson(${l.id})" title="Видалити">✕</button>
    </div>`;
}

function dayHtml(day, week) {
  const list = lessonsFor(day, week);
  let html = `<div class="day"><h2>${DAYS[day]}</h2>`;
  if (list.length === 0) html += '<p class="empty">Пар немає</p>';
  for (const l of list) html += lessonHtml(l);
  return html + '</div>';
}

function weekSwitch() {
  return `
    <div class="week-switch">
      <button class="${selectedWeek === 1 ? 'active' : ''}" onclick="setWeek(1)">1 тиждень</button>
      <button class="${selectedWeek === 2 ? 'active' : ''}" onclick="setWeek(2)">2 тиждень</button>
    </div>`;
}

function renderWeek() {
  let html = `<p class="info">Зараз ${currentWeek()}-й тиждень.</p>` + weekSwitch();
  for (let d = 0; d < DAYS.length; d++) {
    html += dayHtml(d, selectedWeek);
  }
  return html;
}

function renderAdd() {
  const subjOptions = subjects.map((s) => `<option value="${s.id}">${s.name}</option>`).join('');
  const days = DAYS.map((d, i) => `<option value="${i}">${d}</option>`).join('');
  const nums = TIMES.map((t, i) => `<option value="${i + 1}">${i + 1} (${t})</option>`).join('');
  const types = Object.keys(TYPES).map((k) => `<option value="${k}">${TYPES[k]}</option>`).join('');
  const subjList = subjects.map((s) => `
    <div class="lesson">
      <span class="name">${s.name}</span>
      <button onclick="removeSubject(${s.id})" title="Видалити">✕</button>
    </div>`).join('');
  return `
    <div class="day">
      <h2>1. Предмети</h2>
      ${subjList || '<p class="empty">Предметів немає</p>'}
      <form onsubmit="addSubject(event)">
        <label>Новий предмет <input id="subjName" required></label>
        <button type="submit">Додати предмет</button>
      </form>
    </div>
    <div class="day">
      <h2>2. Нова пара</h2>
      <form onsubmit="addLesson(event)">
        <label>Предмет <select id="subject" required>${subjOptions}</select></label>
        <label>Тип <select id="type">${types}</select></label>
        <label>Викладач <input id="teacher" required></label>
        <label>День <select id="day">${days}</select></label>
        <label>Номер пари <select id="num">${nums}</select></label>
        <label>Тиждень
          <select id="week">
            <option value="0">Кожен тиждень</option>
            <option value="1">1 тиждень</option>
            <option value="2">2 тиждень</option>
          </select>
        </label>
        <button type="submit">Додати пару</button>
      </form>
      <form onsubmit="resetLessons(event)">
        <button type="submit">Скинути до стандартного розкладу</button>
      </form>
    </div>`;
}

function addSubject(e) {
  e.preventDefault();
  const name = document.getElementById('subjName').value.trim();
  if (!name) return;
  subjects.push({ id: nextId(subjects), name });
  save();
  render();
}

function removeSubject(id) {
  subjects = subjects.filter((s) => s.id !== id);
  lessons = lessons.filter((l) => l.subject !== id);
  save();
  render();
}

function addLesson(e) {
  e.preventDefault();
  if (subjects.length === 0) return;
  lessons.push({
    id: nextId(lessons),
    subject: Number(document.getElementById('subject').value),
    type: document.getElementById('type').value,
    teacher: document.getElementById('teacher').value.trim(),
    day: Number(document.getElementById('day').value),
    num: Number(document.getElementById('num').value),
    week: Number(document.getElementById('week').value),
  });
  save();
  location.hash = '#/week';
}

function removeLesson(id) {
  lessons = lessons.filter((l) => l.id !== id);
  save();
  render();
}

function resetLessons(e) {
  e.preventDefault();
  subjects = DEFAULT_SUBJECTS.slice();
  lessons = DEFAULT_LESSONS.slice();
  save();
  location.hash = '#/week';
}

function setWeek(w) {
  selectedWeek = w;
  render();
}

const routes = {
  '#/week': renderWeek,
  '#/add': renderAdd,
};

function render() {
  const hash = routes[location.hash] ? location.hash : '#/week';
  document.getElementById('app').innerHTML = routes[hash]();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === hash);
  });
}

window.addEventListener('hashchange', render);
render();
