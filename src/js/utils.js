const BLOQUE_LABELS = {
  redes: "Redes Sociales",
  visitas: "Visitas",
  llamadas: "Llamadas",
  seguimiento: "Seguimiento",
};

/**
 * Escapa texto para insertarlo dentro de HTML.
 */
export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Devuelve el nombre visible de un bloque (redes, visitas, llamadas, seguimiento).
 */
export function getBloqueLabel(bloque) {
  return BLOQUE_LABELS[bloque] || "Sin bloque";
}

function formatMaterial(material) {
  const amount = [material.cantidad, material.unidad].filter(Boolean).join(" ");
  return amount ? `${amount} de ${material.nombre}` : material.nombre;
}

/**
 * Muestra el detalle de una actividad de marketing en un modal.
 */
export function showActivityDetailsModal(activity) {
  const materiales = (activity.materiales || [])
    .map((material) => `<li>${escapeHtml(formatMaterial(material))}</li>`)
    .join("");
  const pasos = (activity.pasos || [])
    .map((paso) => `<li>${escapeHtml(paso)}</li>`)
    .join("");

  const detailsHtml = `
    <div class="modal-activity-info">
      <div><b>Bloque:</b> ${escapeHtml(getBloqueLabel(activity.bloque))}</div>
      <div><b>Objetivo:</b> ${escapeHtml(activity.objetivo || "Sin definir")}</div>
      <div><b>Duración:</b> ${escapeHtml(activity.duracionMin ?? "—")} min</div>
      <div><b>Descripción:</b> ${activity.descripcion ? `<p>${escapeHtml(activity.descripcion)}</p>` : "<em>Sin descripción.</em>"}</div>
      <div><b>Materiales:</b> ${materiales ? `<ul>${materiales}</ul>` : "<em>Ninguno.</em>"}</div>
      <div><b>Pasos:</b> ${pasos ? `<ol>${pasos}</ol>` : "<em>Sin pasos.</em>"}</div>
    </div>
  `;

  return showModal({
    title: "Detalle de la actividad",
    content: detailsHtml,
    onClose: null,
    modalClass: "activity-details-modal",
  });
}

/**
 * Muestra un modal con el contenido dado. Devuelve una función para cerrarlo.
 */
export function showModal({
  title = "",
  content = "",
  onClose = null,
  modalClass = "",
}) {
  // Remove any existing modal
  const existing = document.getElementById("global-modal");
  if (existing) existing.remove();

  // Modal overlay
  const overlay = document.createElement("div");
  overlay.id = "global-modal";
  overlay.className = "modal-overlay";

  // Modal box
  const modal = document.createElement("div");
  modal.className = "modal-box" + (modalClass ? ` ${modalClass}` : "");

  // Title (optional)
  if (title) {
    const titleEl = document.createElement("h2");
    titleEl.className = "modal-title";
    titleEl.textContent = title;
    modal.appendChild(titleEl);
  }

  // Content
  const contentEl = document.createElement("div");
  contentEl.className = "modal-content";
  if (typeof content === "string") {
    contentEl.innerHTML = content;
  } else {
    contentEl.appendChild(content);
  }
  modal.appendChild(contentEl);

  // Button row
  const btnRow = document.createElement("div");
  btnRow.className = "modal-btn-row";
  const closeBtn = document.createElement("button");
  closeBtn.className = "btn btn-light";
  closeBtn.textContent = "Cerrar";
  closeBtn.onclick = () => {
    overlay.remove();
    if (typeof onClose === "function") onClose();
  };
  btnRow.appendChild(closeBtn);
  modal.appendChild(btnRow);

  overlay.appendChild(modal);
  document.body.appendChild(overlay);
  return () => overlay.remove();
}

export async function loadTemplate(path) {
  const res = await fetch(path);
  const template = await res.text();
  return template;
}

// Load an HTML template from a file
export function renderWithTemplate(template, parentElement, data, callback) {
  parentElement.innerHTML = template;
  if (callback) {
    callback(data);
  }
}

// Load Partials
export async function loadHeaderFooter() {
  const headerTemplate = await loadTemplate("../partials/header.html");
  const footerTemplate = await loadTemplate("../partials/footer.html");

  const headerElement = document.querySelector("#site-header");
  const footerElement = document.querySelector("#site-footer");
  renderWithTemplate(headerTemplate, headerElement);
  renderWithTemplate(footerTemplate, footerElement);

  // Highlight active nav link by moving 'nav-active' class
  // Run after header is rendered
  const navLinks = headerElement.querySelectorAll(".desktop-nav a");
  const currentPath = location.pathname.replace(/\/index\.html$/, "/");
  navLinks.forEach((link) => {
    let linkPath = link.getAttribute("href").replace(/\/index\.html$/, "/");
    if (linkPath === currentPath) {
      link.classList.add("nav-active");
      link.classList.remove("nav-inactive");
    } else {
      link.classList.remove("nav-active");
      link.classList.add("nav-inactive");
    }
  });

  // Mobile menu toggle functionality
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenuDropdown = document.getElementById("mobile-menu-dropdown");

  if (mobileMenuButton && mobileMenuDropdown) {
    // Toggle menu on button click
    mobileMenuButton.addEventListener("click", (e) => {
      e.stopPropagation();
      mobileMenuDropdown.classList.toggle("open");
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (
        !mobileMenuButton.contains(e.target) &&
        !mobileMenuDropdown.contains(e.target)
      ) {
        mobileMenuDropdown.classList.remove("open");
      }
    });

    // Close menu when clicking a nav link
    const mobileNavLinks =
      mobileMenuDropdown.querySelectorAll(".mobile-nav-btn");
    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenuDropdown.classList.remove("open");
      });
    });
  }
}

// Week helpers: llave AÑO-Wnn (semana ISO)
export function getWeekKey(date = new Date()) {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

// LocalStorage utilities
export const storage = {
  getFavorites: () => {
    try {
      const saved = localStorage.getItem("marketingWeekFavorites");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  },

  setFavorites: (favorites) => {
    try {
      localStorage.setItem(
        "marketingWeekFavorites",
        JSON.stringify(favorites)
      );
    } catch (_error) {
      // ignore storage write errors
    }
  },

  getCurrentWeekKey: () => {
    try {
      return localStorage.getItem("marketingWeekCurrentWeek") || getWeekKey();
    } catch {
      return getWeekKey();
    }
  },

  setCurrentWeekKey: (weekKey) => {
    try {
      localStorage.setItem("marketingWeekCurrentWeek", weekKey);
    } catch (_error) {
      // ignore storage write errors
    }
  },

  getWeekPlans: () => {
    try {
      const saved = localStorage.getItem("marketingWeekWeekPlans");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  },

  setWeekPlans: (weekPlans) => {
    try {
      localStorage.setItem(
        "marketingWeekWeekPlans",
        JSON.stringify(weekPlans)
      );
    } catch (_error) {
      // ignore storage write errors
    }
  },

  // Years hidden after deleting them
  getDeletedYears: () => {
    try {
      const saved = localStorage.getItem("marketingWeekDeletedYears");
      const years = saved ? JSON.parse(saved) : [];
      return Array.isArray(years) ? years : [];
    } catch {
      return [];
    }
  },

  setDeletedYears: (years) => {
    try {
      localStorage.setItem("marketingWeekDeletedYears", JSON.stringify(years));
    } catch (_error) {
      // ignore storage write errors
    }
  },

  addDeletedYear: (year) => {
    const years = storage.getDeletedYears();
    if (!years.includes(year)) {
      years.push(year);
      storage.setDeletedYears(years);
    }
  },

  removeDeletedYear: (year) => {
    const years = storage.getDeletedYears().filter((y) => y !== year);
    storage.setDeletedYears(years);
  },

  getPlanForWeek: (weekKey) => {
    const plans = storage.getWeekPlans();
    return plans[weekKey] || {};
  },

  setPlanForWeek: (weekKey, plan) => {
    const plans = storage.getWeekPlans();
    plans[weekKey] = plan;
    storage.setWeekPlans(plans);
  },

  // Reads/writes the selected week
  getPlan: () => {
    const weekKey = storage.getCurrentWeekKey();
    return storage.getPlanForWeek(weekKey);
  },

  setPlan: (plan) => {
    const weekKey = storage.getCurrentWeekKey();
    storage.setPlanForWeek(weekKey, plan);
  },

  // Actividades propias (F7)
  getCustomActivities: () => {
    try {
      const saved = localStorage.getItem("marketingWeekCustomActivities");
      const activities = saved ? JSON.parse(saved) : [];
      return Array.isArray(activities) ? activities : [];
    } catch {
      return [];
    }
  },

  setCustomActivities: (activities) => {
    try {
      localStorage.setItem(
        "marketingWeekCustomActivities",
        JSON.stringify(activities)
      );
    } catch (_error) {
      // ignore storage write errors
    }
  },
};

// Simple toast notification system
export function showToast(message, type = "success") {
  const toastContainer = document.getElementById("toast-container");

  const toastEl = document.createElement("div");
  toastEl.className = `toast ${type === "success" ? "toast-success" : type === "error" ? "toast-error" : "toast-info"}`;

  toastEl.textContent = message;
  toastContainer.appendChild(toastEl);

  // Animate in
  setTimeout(() => {
    toastEl.classList.add("toast-enter");
  }, 10);

  // Auto remove after 3 seconds
  setTimeout(() => {
    toastEl.classList.remove("toast-enter");
    toastEl.classList.add("toast-exit");
    setTimeout(() => {
      if (toastEl.parentNode) {
        toastEl.parentNode.removeChild(toastEl);
      }
    }, 300);
  }, 3000);
}

export const toast = {
  success: (message) => showToast(message, "success"),
  error: (message) => showToast(message, "error"),
  info: (message) => showToast(message, "info"),
};
