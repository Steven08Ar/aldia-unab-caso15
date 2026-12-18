const STORAGE_KEY = "aldia_unab_caso15_v1";

const DEFAULT_NOTICES = [
  {
    id: 1,
    course: "Interacción Digital",
    type: "Cambio de fecha",
    title: "Entrega RAE 3.2 cierra hoy 23:59",
    body: "El docente confirmó en clase que el único archivo válido es el PDF certificado generado por la ficha SCORM.",
    date: "2026-12-17",
    confirmations: 6,
    confirmedByMe: false,
    done: false
  },
  {
    id: 2,
    course: "Interacción Digital",
    type: "Resumen de clase",
    title: "Resumen en 60s — Sesión Unidad 3",
    body: "1) Prototipo móvil + MVP con IA. 2) Agregar a jbarrios212@unab.edu.co como editor en todo. 3) Probar con mín. 2 usuarios reales.",
    date: "",
    confirmations: 4,
    confirmedByMe: false,
    done: false
  },
  {
    id: 3,
    course: "Analítica Digital",
    type: "Cambio de fecha",
    title: "Quiz de Pandas habilitado hasta mañana",
    body: "Se amplió la ventana de intento único (20 min). Revisar DataFrames, groupby y gráficos con matplotlib.",
    date: "2026-12-18",
    confirmations: 5,
    confirmedByMe: true,
    done: true
  }
];

let notices = loadNotices();
let missedModeOnly = false;

const feedEl = document.getElementById("feed-container");
const filterCourseEl = document.getElementById("filter-course");
const btnMissedMode = document.getElementById("btn-missed-mode");
const modalOverlay = document.getElementById("modal-overlay");
const noticeForm = document.getElementById("notice-form");

function loadNotices() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : structuredClone(DEFAULT_NOTICES);
  } catch {
    return structuredClone(DEFAULT_NOTICES);
  }
}

function saveNotices() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notices));
}

function render() {
  const courseFilter = filterCourseEl.value;
  const filtered = notices.filter((item) => {
    if (courseFilter !== "ALL" && item.course !== courseFilter) return false;
    if (missedModeOnly && item.done) return false;
    return true;
  });

  document.getElementById("stat-pending").textContent = notices.filter((n) => !n.done).length;
  document.getElementById("stat-urgent").textContent = notices.filter(
    (n) => !n.done && n.type === "Cambio de fecha"
  ).length;
  document.getElementById("stat-done").textContent = notices.filter((n) => n.done).length;

  if (filtered.length === 0) {
    feedEl.innerHTML = `<div class="empty-state">No tienes novedades pendientes en esta vista. ¡Estás al día!</div>`;
    return;
  }

  feedEl.innerHTML = filtered
    .map((item) => {
      const isUrgent = item.type === "Cambio de fecha";
      return `
        <article class="card ${item.done ? "is-done" : ""}">
          <div class="card-top">
            <span class="tag ${isUrgent ? "tag-urgent" : "tag-summary"}">${escapeHtml(item.type)}</span>
            <span class="tag-course">${escapeHtml(item.course)}</span>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.body)}</p>
          ${item.date ? `<div class="card-meta">Fecha clave: ${escapeHtml(item.date)}</div>` : ""}
          <div class="card-actions">
            <button class="btn-confirm ${item.confirmedByMe ? "active" : ""}" data-action="confirm" data-id="${item.id}" type="button">
              ✓ Confirmado (${item.confirmations})
            </button>
            <button class="btn-done ${item.done ? "active" : ""}" data-action="done" data-id="${item.id}" type="button">
              ${item.done ? "Puesto al día ✓" : "Marcar al día"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

feedEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const item = notices.find((n) => n.id === id);
  if (!item) return;

  if (btn.dataset.action === "confirm") {
    item.confirmedByMe = !item.confirmedByMe;
    item.confirmations += item.confirmedByMe ? 1 : -1;
  } else if (btn.dataset.action === "done") {
    item.done = !item.done;
  }
  saveNotices();
  render();
});

filterCourseEl.addEventListener("change", render);

btnMissedMode.addEventListener("click", () => {
  missedModeOnly = !missedModeOnly;
  btnMissedMode.setAttribute("aria-pressed", String(missedModeOnly));
  btnMissedMode.textContent = missedModeOnly ? "Viendo solo pendientes" : "Me perdí la clase";
  render();
});

document.getElementById("btn-open-form").addEventListener("click", () => {
  modalOverlay.classList.remove("hidden");
});

const closeModal = () => modalOverlay.classList.add("hidden");
document.getElementById("btn-close-modal").addEventListener("click", closeModal);
document.getElementById("btn-cancel-modal").addEventListener("click", closeModal);

noticeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const newItem = {
    id: Date.now(),
    course: document.getElementById("input-course").value,
    type: document.getElementById("input-type").value,
    title: document.getElementById("input-title").value.trim(),
    body: document.getElementById("input-body").value.trim(),
    date: document.getElementById("input-date").value,
    confirmations: 1,
    confirmedByMe: true,
    done: false
  };
  notices.unshift(newItem);
  saveNotices();
  noticeForm.reset();
  closeModal();
  render();
});

document.getElementById("btn-reset-demo").addEventListener("click", () => {
  notices = structuredClone(DEFAULT_NOTICES);
  saveNotices();
  render();
});

render();
