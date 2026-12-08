
const app = document.getElementById("app");
const navigation = document.getElementById("navigation");
const currentPage = document.getElementById("currentPage");

const readData = (key, fallback = []) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const saveData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

let tasks = readData("nexoraTasks");
let notes = readData("nexoraNotes");
let plans = readData("nexoraPlans");

const subjects = [
  ["📐", "Mathématiques", "Fonctions, géométrie, algèbre"],
  ["⚛️", "Physique-Chimie", "Mécanique, électricité, chimie"],
  ["🧬", "SVT", "Biologie et géologie"],
  ["📖", "Français", "Langue et littérature"],
  ["🌍", "English", "Grammar and vocabulary"],
  ["💭", "Philosophie", "Logique et raisonnement"]
];

const pageNames = {
  dashboard: "Dashboard",
  subjects: "Mes matières",
  planning: "Planning",
  tasks: "Mes tâches",
  notes: "Mes notes",
  toolkit: "Student Toolkit",
  settings: "Paramètres"
};

function openPage(page) {
  if (!pageNames[page]) return;

  currentPage.textContent = pageNames[page];

  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  renderPage(page);
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navigation.addEventListener("click", event => {
  const button = event.target.closest(".nav-link");
  if (button) openPage(button.dataset.page);
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

function renderPage(page) {
  const pages = {
    dashboard: dashboardPage,
    subjects: subjectsPage,
    planning: planningPage,
    tasks: tasksPage,
    notes: notesPage,
    toolkit: toolkitPage,
    settings: settingsPage
  };

  app.innerHTML = pages[page]();
  if (page === "tasks") renderTasks();
  if (page === "notes") renderNotes();
  if (page === "planning") renderPlans();
}

function dashboardPage() {
  return `
    <div class="page-title">
      <p class="eyebrow">NEXORA WORKSPACE</p>
      <h1>Bonjour, bienvenue ! 👋</h1>
    </div>

    <section class="welcome-card">
      <span class="tag">1ÈRE BAC • SCIENCES EXPÉRIMENTALES</span>
      <h2>Bienvenue sur NEXORA</h2>
      <p>Organise tes études, apprends et progresse chaque jour.</p>
      <button class="action-btn" data-go="subjects">
        Découvrir mes matières →
      </button>
    </section>

    <div class="stats">
      <div class="card">
        <span class="stat-icon">📚</span>
        <p>Matières</p>
        <h2 class="stat-number">6</h2>
      </div>
      <div class="card">
        <span class="stat-icon">✓</span>
        <p>Tâches terminées</p>
        <h2 class="stat-number">${tasks.filter(t => t.done).length}</h2>
      </div>
      <div class="card">
        <span class="stat-icon">📝</span>
        <p>Mes notes</p>
        <h2 class="stat-number">${notes.length}</h2>
      </div>
    </div>

    <h2 class="section-heading">Accès rapide</h2>
    <div class="cards-grid">
      <div class="card subject-card" data-go="planning">
        <span class="stat-icon">📅</span>
        <h3>Planning</h3>
        <p>Organise ta semaine.</p>
      </div>
      <div class="card subject-card" data-go="tasks">
        <span class="stat-icon">✓</span>
        <h3>Mes tâches</h3>
        <p>Gère tes objectifs.</p>
      </div>
      <div class="card subject-card" data-go="notes">
        <span class="stat-icon">🗒️</span>
        <h3>Mes notes</h3>
        <p>Garde tes idées.</p>
      </div>
    </div>
  `;
}

function subjectsPage() {
  return `
    <div class="page-title">
      <p class="eyebrow">APPRENTISSAGE</p>
      <h1>Mes matières</h1>
      <p class="muted">Les matières de la 1ère année Bac.</p>
    </div>

    <div class="cards-grid">
      ${subjects.map((subject, index) => `
        <div class="card subject-card" data-subject="${index}">
          <span class="subject-icon">${subject[0]}</span>
          <h3>${subject[1]}</h3>
          <p>${subject[2]}</p>
          <p class="tool-result">Ouvrir la matière →</p>
        </div>
      `).join("")}
    </div>

    <div id="subjectDetails"></div>
  `;
}

function planningPage() {
  return `
    <div class="page-title">
      <p class="eyebrow">ORGANISATION</p>
      <h1>Mon Planning</h1>
      <p class="muted">Ajoute tes séances de révision.</p>
    </div>

    <div class="panel">
      <form id="planForm">
        <div class="form-row">
          <input id="planSubject" placeholder="Matière ou activité" required>
          <select id="planDay">
            <option>Lundi</option><option>Mardi</option>
            <option>Mercredi</option><option>Jeudi</option>
            <option>Vendredi</option><option>Samedi</option>
            <option>Dimanche</option>
          </select>
        </div>
        <div class="form-row">
          <input id="planTime" type="time" required>
          <button class="action-btn" type="submit">+ Ajouter</button>
        </div>
      </form>
    </div>

    <div class="panel">
      <h3>Mes séances</h3>
      <ul class="item-list" id="planList"></ul>
    </div>
  `;
}

function tasksPage() {
  return `
    <div class="page-title">
      <p class="eyebrow">PRODUCTIVITÉ</p>
      <h1>Mes tâches</h1>
      <p class="muted">Organise ton travail et coche ce que tu termines.</p>
    </div>

    <div class="panel">
      <form id="taskForm" class="form-row">
        <input id="taskInput" placeholder="Exemple : Réviser les mathématiques" required>
        <button class="action-btn" type="submit">+ Ajouter</button>
      </form>
      <p class="muted" id="taskSummary"></p>
      <ul class="item-list" id="taskList"></ul>
    </div>
  `;
}

function notesPage() {
  return `
    <div class="page-title">
      <p class="eyebrow">MES DOCUMENTS</p>
      <h1>Mes notes</h1>
      <p class="muted">Écris et conserve tes idées.</p>
    </div>

    <div class="panel">
      <form id="noteForm">
        <input id="noteTitle" placeholder="Titre de la note" required>
        <textarea id="noteContent" placeholder="Écris ta note ici..." required style="margin:12px 0"></textarea>
        <button class="action-btn" type="submit">Enregistrer la note</button>
      </form>
    </div>

    <div class="cards-grid" id="notesList"></div>
  `;
}

function toolkitPage() {
  return `
    <div class="page-title">
      <p class="eyebrow">NEXORA WORKSPACE</p>
      <h1>Student Toolkit</h1>
      <p class="muted">Des outils pratiques pour tes études.</p>
    </div>

    <div class="cards-grid">
      <div class="card">
        <span class="stat-icon">⏱️</span>
        <h3>Pomodoro Timer</h3>
        <p>Concentre-toi pendant 25 minutes.</p>
        <div class="timer" id="timerDisplay">25:00</div>
        <div class="timer-controls">
          <button class="action-btn" id="timerStart">Démarrer</button>
          <button class="small-btn" id="timerReset">Réinitialiser</button>
        </div>
      </div>

      <div class="card">
        <span class="stat-icon">🧮</span>
        <h3>Calculatrice</h3>
        <p>Effectue un calcul simple.</p>
        <input id="calcInput" placeholder="Exemple : (12+8)*3">
        <button class="action-btn" id="calcButton" style="margin-top:10px">Calculer</button>
        <p class="tool-result" id="calcResult"></p>
      </div>

      <div class="card">
        <span class="stat-icon">📏</span>
        <h3>Convertisseur</h3>
        <p>Convertis les mètres en kilomètres.</p>
        <input id="meterInput" type="number" min="0" placeholder="Valeur en mètres">
        <button class="action-btn" id="convertButton" style="margin-top:10px">Convertir</button>
        <p class="tool-result" id="convertResult"></p>
      </div>
    </div>
  `;
}

function settingsPage() {
  return `
    <div class="page-title">
      <p class="eyebrow">PERSONNALISATION</p>
      <h1>Paramètres</h1>
    </div>

    <div class="panel">
      <h3>Apparence</h3>
      <p class="muted">Choisis le thème de ton espace.</p>
      <button class="action-btn" id="themeToggle" style="margin-top:15px">
        Changer le thème clair / sombre
      </button>
    </div>

    <div class="panel">
      <h3>Données</h3>
      <p class="muted">Tes tâches, notes et séances sont conservées dans ce navigateur.</p>
      <button class="small-btn" id="exportData" style="margin-top:15px">
        Exporter mes données
      </button>
    </div>
  `;
}

// TASKS

function renderTasks() {
  const list = document.getElementById("taskList");
  const summary = document.getElementById("taskSummary");

  summary.textContent =
    `${tasks.filter(t => t.done).length} / ${tasks.length} tâches terminées`;

  list.innerHTML = tasks.map((task, index) => `
    <li>
      <span style="${task.done ? "text-decoration:line-through;opacity:.55" : ""}">
        ${escapeHTML(task.text)}
      </span>
      <div class="item-actions">
        <button class="small-btn" data-task-done="${index}">
          ${task.done ? "Annuler" : "Terminer"}
        </button>
        <button class="small-btn delete-btn" data-task-delete="${index}">Supprimer</button>
      </div>
    </li>
  `).join("") || '<li class="muted">Aucune tâche pour le moment.</li>';

  document.getElementById("taskForm").addEventListener("submit", event => {
    event.preventDefault();
    const input = document.getElementById("taskInput");
    tasks.push({ text: input.value.trim(), done: false });
    saveData("nexoraTasks", tasks);
    renderPage("tasks");
  });
}

// NOTES

function renderNotes() {
  const list = document.getElementById("notesList");

  list.innerHTML = notes.map((note, index) => `
    <div class="card">
      <h3>${escapeHTML(note.title)}</h3>
      <p>${escapeHTML(note.content).replace(/\n/g, "<br>")}</p>
      <button class="small-btn delete-btn" data-note-delete="${index}" style="margin-top:15px">
        Supprimer
      </button>
    </div>
  `).join("") || '<p class="muted">Aucune note enregistrée.</p>';

  document.getElementById("noteForm").addEventListener("submit", event => {
    event.preventDefault();

    notes.push({
      title: document.getElementById("noteTitle").value.trim(),
      content: document.getElementById("noteContent").value.trim()
    });

    saveData("nexoraNotes", notes);
    renderPage("notes");
  });
}

// PLANNING

function renderPlans() {
  const list = document.getElementById("planList");

  list.innerHTML = plans.map((plan, index) => `
    <li>
      <span><strong>${escapeHTML(plan.day)}</strong> — ${escapeHTML(plan.time)} : ${escapeHTML(plan.subject)}</span>
      <button class="small-btn delete-btn" data-plan-delete="${index}">Supprimer</button>
    </li>
  `).join("") || '<li class="muted">Aucune séance programmée.</li>';

  document.getElementById("planForm").addEventListener("submit", event => {
    event.preventDefault();

    plans.push({
      subject: document.getElementById("planSubject").value.trim(),
      day: document.getElementById("planDay").value,
      time: document.getElementById("planTime").value
    });

    saveData("nexoraPlans", plans);
    renderPage("planning");
  });
}

// CLICK ACTIONS

app.addEventListener("click", event => {
  const goButton = event.target.closest("[data-go]");
  if (goButton) openPage(goButton.dataset.go);

  const doneButton = event.target.closest("[data-task-done]");
  if (doneButton) {
    const index = Number(doneButton.dataset.taskDone);
    tasks[index].done = !tasks[index].done;
    saveData("nexoraTasks", tasks);
    renderPage("tasks");
  }

  const deleteTask = event.target.closest("[data-task-delete]");
  if (deleteTask) {
    tasks.splice(Number(deleteTask.dataset.taskDelete), 1);
    saveData("nexoraTasks", tasks);
    renderPage("tasks");
  }

  const deleteNote = event.target.closest("[data-note-delete]");
  if (deleteNote) {
    notes.splice(Number(deleteNote.dataset.noteDelete), 1);
    saveData("nexoraNotes", notes);
    renderPage("notes");
  }

  const deletePlan = event.target.closest("[data-plan-delete]");
  if (deletePlan) {
    plans.splice(Number(deletePlan.dataset.planDelete), 1);
    saveData("nexoraPlans", plans);
    renderPage("planning");
  }

  const subjectCard = event.target.closest("[data-subject]");
  if (subjectCard) {
    const subject = subjects[Number(subjectCard.dataset.subject)];
    document.getElementById("subjectDetails").innerHTML = `
      <div class="panel">
        <h2>${subject[0]} ${subject[1]}</h2>
        <p class="muted">${subject[2]}</p>
        <p style="margin-top:15px">قريباً: الدروس والملخصات والتمارين الخاصة بهذه المادة.</p>
      </div>
    `;
  }

  if (event.target.id === "themeToggle") toggleTheme();

  if (event.target.id === "exportData") exportData();
});

// TOOLKIT

app.addEventListener("click", event => {
  if (event.target.id === "calcButton") calculate();
  if (event.target.id === "convertButton") convertMeters();
  if (event.target.id === "timerStart") startTimer();
  if (event.target.id === "timerReset") resetTimer();
});

function calculate() {
  const input = document.getElementById("calcInput").value.trim();
  const result = document.getElementById("calcResult");

  if (!/^[0-9+\-*/().%\s]+$/.test(input) || !input) {
    result.textContent = "Expression non valide.";
    return;
  }

  try {
    const value = Function('"use strict"; return (' + input + ')')();
    result.textContent = Number.isFinite(value)
      ? "Résultat : " + value
      : "Calcul non valide.";
  } catch {
    result.textContent = "Vérifie ton calcul.";
  }
}

function convertMeters() {
  const value = Number(document.getElementById("meterInput").value);
  const result = document.getElementById("convertResult");

  if (!Number.isFinite(value) || value < 0) {
    result.textContent = "Entre une valeur valide.";
    return;
  }

  result.textContent = `${value} m = ${value / 1000} km`;
}

// POMODORO

let timerSeconds = 25 * 60;
let timerInterval = null;

function updateTimer() {
  const display = document.getElementById("timerDisplay");
  if (!display) return;

  const minutes = Math.floor(timerSeconds / 60);
  const seconds = timerSeconds % 60;

  display.textContent =
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0");
}

function startTimer() {
  if (timerInterval) return;

  timerInterval = setInterval(() => {
    if (!document.getElementById("timerDisplay")) {
      clearInterval(timerInterval);
      timerInterval = null;
      return;
    }

    if (timerSeconds > 0) {
      timerSeconds--;
      updateTimer();
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
      alert("Bravo ! Ta séance est terminée.");
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerSeconds = 25 * 60;
  updateTimer();
}

// SETTINGS

function toggleTheme() {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "nexoraDark",
    document.body.classList.contains("dark") ? "yes" : "no"
  );
}

function exportData() {
  const data = {
    tasks,
    notes,
    plans
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "nexora-backup.json";
  link.click();
  URL.revokeObjectURL(url);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// INITIALISATION

if (localStorage.getItem("nexoraDark") === "yes") {
  document.body.classList.add("dark");
}

openPage("dashboard");
