import { TRANSLATIONS } from "./i18n.js";
import { PoseTrainerController } from "./poseTrainer.js";

const THEME_STORAGE_KEY = "fractureAppTheme";

const state = {
  lang: "ar",
  theme: document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  activeSection: "basics",
  activeBasicsTab: "fractures",
  activeScenarioIdx: 0,
  kitChecked: {},
  scenariosProgress: {} // initialized per scenario id
};

let poseTrainer = null;

function t() {
  return TRANSLATIONS[state.lang];
}

function initScenarioProgress(forceReset = false) {
  TRANSLATIONS.ar.scenarios.forEach((sc, idx) => {
    if (forceReset || !state.scenariosProgress[sc.id]) {
      // Create deterministic shuffled order of step+trap ids once per session/reset
      const allActionIds = [
        ...sc.steps.map((s) => ({ kind: "step", id: s.id })),
        ...sc.trapSteps.map((tr) => ({ kind: "trap", id: tr.id }))
      ];
      // Deterministic mix so traps are interspersed naturally
      const shuffled = [...allActionIds].sort((a, b) => {
        const keyA = `${a.id}-${idx}`;
        const keyB = `${b.id}-${idx}`;
        return keyA.localeCompare(keyB);
      });

      state.scenariosProgress[sc.id] = {
        selectedTools: new Set(),
        hitTrapTools: new Set(),
        toolsVerified: false,
        completedStepIds: [],
        shuffledActionPool: shuffled,
        mistakes: 0,
        completed: false,
        feedback: null // { type: 'danger'|'warning'|'success', titleKey, bodyText }
      };
    }
  });
}

// ========================
// THEME (DARK / LIGHT MODE)
// ========================
function applyTheme(theme, persist = true) {
  state.theme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = state.theme;

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, state.theme);
    } catch (e) {}
  }

  updateThemeButtonA11y();
}

function updateThemeButtonA11y() {
  const themeBtn = document.getElementById("theme-toggle");
  if (!themeBtn) return;
  const dict = t();
  const isDark = state.theme === "dark";
  const label = isDark ? dict.themeToggleLightLabel : dict.themeToggleDarkLabel;
  themeBtn.setAttribute("aria-pressed", String(isDark));
  themeBtn.setAttribute("aria-label", label);
  themeBtn.setAttribute("title", label);
}

// ========================
// I18N & RTL/LTR ENGINE
// ========================
function setLanguage(lang) {
  state.lang = lang === "en" ? "en" : "ar";
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

  const dict = t();
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  updateThemeButtonA11y();

  // Update camera toggle button text accurately
  const camBtn = document.getElementById("btn-toggle-camera");
  if (camBtn && poseTrainer) {
    camBtn.textContent = poseTrainer.running ? dict.trainerStopCam : dict.trainerStartCam;
  }

  renderBasics();
  renderSimulator();
  renderTrainerRules();
  if (poseTrainer) {
    poseTrainer.refreshLanguage();
  }
}

// ========================
// NAVIGATION
// ========================
function switchSection(sectionId) {
  state.activeSection = sectionId;
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === sectionId);
  });
  document.querySelectorAll(".app-section").forEach((sec) => {
    sec.hidden = sec.id !== `section-${sectionId}`;
  });
}

// ========================
// SECTION 1: BASICS
// ========================
function renderBasics() {
  const container = document.getElementById("basics-content");
  const data = t().basicsData;
  const tab = state.activeBasicsTab;

  if (tab === "fractures") {
    container.innerHTML = `
      <div class="alert alert-info" style="margin-block-end: 1.25rem;">
        <strong>★</strong> ${data.goldenRule}
      </div>
      <h3 class="block-heading">${data.fracturesHeading}</h3>
      <div class="grid-3">
        ${data.fractureTypes
          .map(
            (ft) => `
          <article class="card card-accent-start">
            <h4 class="card-title">
              <span>${ft.title}</span>
              <span class="badge badge-${ft.badgeType}">${ft.badge}</span>
            </h4>
            <p class="card-subtitle">${ft.desc}</p>
            <ul class="clean-list">
              ${ft.points.map((p) => `<li>${p}</li>`).join("")}
            </ul>
          </article>
        `
          )
          .join("")}
      </div>

      <h3 class="block-heading">${data.symptomsHeading}</h3>
      <div class="grid-2">
        <article class="card card-warning-start">
          <h4 class="card-title">${state.lang === "ar" ? "الأعراض العامة للكسور" : "General Fracture Signs"}</h4>
          <ul class="clean-list">
            ${data.symptomsList.map((s) => `<li>${s}</li>`).join("")}
          </ul>
        </article>
        <article class="card card-danger-start">
          <h4 class="card-title">${state.lang === "ar" ? "علامات الخطر العاجلة (Red Flags)" : "Urgent Red Flags"}</h4>
          <ul class="clean-list">
            ${data.redFlagsList.map((r) => `<li>${r}</li>`).join("")}
          </ul>
        </article>
      </div>
    `;
  } else if (tab === "splinting") {
    const cap = data.slingDiagramCaptions;
    container.innerHTML = `
      <div class="alert alert-warning" style="margin-block-end: 1.25rem;">
        ${data.splintingNote}
      </div>
      <div class="grid-2">
        <article class="card card-accent-start">
          <h3 class="card-title">${data.splintingHeading}</h3>
          <ol class="clean-list">
            ${data.splintSteps.map((st) => `<li>${st}</li>`).join("")}
          </ol>
        </article>
        <article class="card card-success-start">
          <h3 class="card-title">${data.slingTitle}</h3>
          <div class="diagram-box" aria-label="${data.slingDiagramTitle}">
            <svg viewBox="0 0 360 190" width="340" height="180" role="img">
              <rect x="0" y="0" width="360" height="190" rx="12" fill="var(--surface)" />
              <!-- Torso & Head silhouette -->
              <circle cx="155" cy="34" r="18" fill="var(--surface-alt)" stroke="var(--text-muted)" stroke-width="2" />
              <path d="M120 62 Q155 54 190 62 L198 165 L112 165 Z" fill="var(--surface-alt)" stroke="var(--text-muted)" stroke-width="2" />
              <!-- Triangular Sling -->
              <polygon points="175,62 115,126 196,126" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.5" />
              <!-- Bent Arm at 90 degrees -->
              <path d="M122 72 L122 124 L196 124" fill="none" stroke="var(--accent)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
              <!-- Exposed Fingers -->
              <circle cx="204" cy="124" r="7" fill="var(--success)" />
              <!-- Knot on uninjured shoulder -->
              <circle cx="176" cy="60" r="5" fill="var(--danger)" />
              <!-- Labels -->
              <text x="15" y="148" font-size="11" font-weight="700" fill="var(--text)">${cap.elbow}</text>
              <text x="198" y="54" font-size="11" font-weight="700" fill="var(--danger)">${cap.knot}</text>
              <text x="195" y="148" font-size="11" font-weight="700" fill="var(--success)">${cap.fingers}</text>
            </svg>
          </div>
          <ol class="clean-list">
            ${data.slingSteps.map((st) => `<li>${st}</li>`).join("")}
          </ol>
        </article>
      </div>
    `;
  } else if (tab === "donts") {
    container.innerHTML = `
      <h3 class="block-heading">${data.dontsHeading}</h3>
      <div class="grid-3">
        ${data.dontsList
          .map(
            (d) => `
          <article class="card card-danger-start">
            <h4 class="card-title">
              <span>⛔ ${d.title}</span>
            </h4>
            <p class="card-subtitle" style="margin-block-end: 0;">${d.body}</p>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  } else if (tab === "general") {
    container.innerHTML = `
      <h3 class="block-heading">${data.abcdeHeading}</h3>
      <div class="abcde-grid">
        ${data.abcdeItems
          .map(
            (item) => `
          <article class="abcde-card">
            <div class="abcde-letter">${item.letter}</div>
            <h4 class="card-title" style="margin-block: 0;">${item.title}</h4>
            <p class="card-subtitle" style="margin-block-end: 0;">${item.text}</p>
          </article>
        `
          )
          .join("")}
      </div>

      <h3 class="block-heading">${data.emergencyHeading}</h3>
      <div class="grid-3">
        ${data.emergencyNumbers
          .map(
            (en) => `
          <div class="card" style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem;">
            <strong>${en.label}</strong>
            <span class="emergency-num-pill">${en.num}</span>
          </div>
        `
          )
          .join("")}
      </div>

      <h3 class="block-heading">${data.kitHeading}</h3>
      <div class="card">
        ${data.kitItems
          .map((item, idx) => {
            const checked = state.kitChecked[idx] ? "checked" : "";
            return `
            <label class="kit-item">
              <input type="checkbox" data-kit-idx="${idx}" ${checked} />
              <span>${item}</span>
            </label>
          `;
          })
          .join("")}
      </div>

      <h3 class="block-heading">${data.commonEmergenciesHeading}</h3>
      <div class="grid-2">
        ${data.commonEmergencies
          .map(
            (ce) => `
          <article class="card card-accent-start">
            <h4 class="card-title">${ce.title}</h4>
            <p class="card-subtitle" style="margin-block-end: 0;">${ce.body}</p>
          </article>
        `
          )
          .join("")}
      </div>
    `;

    container.querySelectorAll("[data-kit-idx]").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        state.kitChecked[e.target.dataset.kitIdx] = e.target.checked;
      });
    });
  }
}

// ========================
// SECTION 2: SIMULATOR
// ========================
function computeScenarioScore(sc, prog) {
  if (!prog.completed && prog.completedStepIds.length === 0 && !prog.toolsVerified) {
    return 0;
  }
  const maxPoints = 100;
  const penaltyPerMistake = 15;
  return Math.max(20, maxPoints - prog.mistakes * penaltyPerMistake);
}

function updateGlobalScoreSummary() {
  const dict = t();
  const scenarios = dict.scenarios;
  let completedCount = 0;
  let scoreSum = 0;

  scenarios.forEach((sc) => {
    const prog = state.scenariosProgress[sc.id];
    if (prog.completed) {
      completedCount += 1;
      scoreSum += computeScenarioScore(sc, prog);
    }
  });

  document.getElementById("sim-completed-count").textContent = `${completedCount} / ${scenarios.length}`;
  const avg = completedCount > 0 ? Math.round(scoreSum / scenarios.length) : 0;
  document.getElementById("sim-total-score").textContent = `${avg}%`;

  const reportPanel = document.getElementById("final-report-panel");
  if (completedCount === scenarios.length) {
    renderFinalReport();
  } else {
    reportPanel.hidden = true;
  }
}

function renderFinalReport() {
  const dict = t();
  const panel = document.getElementById("final-report-panel");
  const scenarios = dict.scenarios;
  const scores = scenarios.map((sc) => ({
    sc,
    prog: state.scenariosProgress[sc.id],
    score: computeScenarioScore(sc, state.scenariosProgress[sc.id])
  }));
  const overall = Math.round(scores.reduce((acc, item) => acc + item.score, 0) / scores.length);

  let masteryMsg = dict.simFinalMasteryMid;
  if (overall >= 85) masteryMsg = dict.simFinalMasteryHigh;
  else if (overall < 60) masteryMsg = dict.simFinalMasteryLow;

  panel.hidden = false;
  panel.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:1rem; margin-block-end:1rem;">
      <div>
        <h3 style="margin:0;">🏆 ${dict.simFinalTitle}</h3>
        <p class="card-subtitle" style="margin:0.25rem 0 0;">${dict.simFinalSubtitle}</p>
      </div>
      <div class="badge badge-success" style="font-size:1.2rem; padding:0.45rem 1rem;">${overall}%</div>
    </div>
    <div class="alert alert-info" style="margin-block-end:1rem;">${masteryMsg}</div>
    <div class="grid-2">
      ${scores
        .map(
          ({ sc, prog, score }) => `
        <div class="card">
          <div class="card-title">
            <span>${sc.shortTitle}</span>
            <span class="badge ${score >= 80 ? "badge-success" : "badge-warning"}">${score}%</span>
          </div>
          <p class="card-subtitle" style="margin:0;">${dict.simMistakesLabel} <strong>${prog.mistakes}</strong></p>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

function renderSimulator() {
  const dict = t();
  const scenarios = dict.scenarios;
  const selectorEl = document.getElementById("scenario-selector");
  const workspaceEl = document.getElementById("scenario-workspace");

  // Selector cards
  selectorEl.innerHTML = scenarios
    .map((sc, idx) => {
      const prog = state.scenariosProgress[sc.id];
      const activeCls = idx === state.activeScenarioIdx ? "active" : "";
      const doneCls = prog.completed ? "completed" : "";
      const statusBadge = prog.completed
        ? `<span class="badge badge-success">${dict.simDoneTag} (${computeScenarioScore(sc, prog)}%)</span>`
        : `<span class="badge badge-primary">${dict.simPendingTag}</span>`;

      return `
        <button type="button" class="scenario-tab-card ${activeCls} ${doneCls}" data-sc-idx="${idx}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem;">
            <span style="font-size:0.8rem; color:var(--text-muted); font-weight:700;">${dict.simCaseLabel} ${idx + 1}</span>
            ${statusBadge}
          </div>
          <strong style="font-size:0.98rem;">${sc.shortTitle}</strong>
        </button>
      `;
    })
    .join("");

  selectorEl.querySelectorAll("[data-sc-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeScenarioIdx = Number(btn.dataset.scIdx);
      renderSimulator();
    });
  });

  // Active scenario workspace
  const sc = scenarios[state.activeScenarioIdx];
  const prog = state.scenariosProgress[sc.id];
  const toolMap = Object.fromEntries(sc.tools.map((tl) => [tl.id, tl]));
  const stepMap = Object.fromEntries(sc.steps.map((st) => [st.id, st]));
  const trapMap = Object.fromEntries(sc.trapSteps.map((tr) => [tr.id, tr]));

  const nextExpectedOrder = prog.completedStepIds.length + 1;

  // Render dynamic localized feedback
  let feedbackHtml = "";
  if (prog.feedback) {
    const fb = prog.feedback;
    const cls = fb.type === "danger" ? "alert-danger" : fb.type === "warning" ? "alert-warning" : "alert-success";
    feedbackHtml = `
      <div class="alert ${cls} sim-feedback" role="alert">
        <strong>${fb.title}</strong>
        <div>${fb.body}</div>
      </div>
    `;
  }

  workspaceEl.innerHTML = `
    <div class="scenario-header">
      <div>
        <span class="badge badge-accent">${sc.badge}</span>
        <h3 style="margin:0.4rem 0 0; font-size:1.3rem;">${sc.title}</h3>
      </div>
      <div style="display:flex; gap:0.75rem; align-items:center;">
        <span class="badge badge-warning">${dict.simMistakesLabel} <strong>${prog.mistakes}</strong></span>
        <button type="button" class="btn btn-sm btn-outline" id="btn-retry-case">${dict.simRetryCaseBtn}</button>
      </div>
    </div>

    <div class="scenario-vignette">
      <p style="margin:0 0 0.75rem; font-weight:600;">${sc.vignette}</p>
      <div style="font-size:0.88rem; color:var(--text-muted);">
        <strong>${dict.simRedFlagsTitle}</strong>
        <ul class="clean-list" style="margin-block-start:0.35rem;">
          ${sc.redFlags.map((rf) => `<li>${rf}</li>`).join("")}
        </ul>
      </div>
    </div>

    <!-- Phase 1: Tool Selection -->
    <div class="phase-box">
      <h4 style="margin:0 0 0.25rem;">${dict.simPhase1Title}</h4>
      <p class="card-subtitle" style="margin:0;">${dict.simPhase1Hint}</p>
      <div class="tools-grid">
        ${sc.tools
          .map((tool) => {
            const isSelected = prog.selectedTools.has(tool.id);
            const isTrapHit = prog.hitTrapTools.has(tool.id);
            const cls = isSelected ? "selected" : isTrapHit ? "trap-hit" : "";
            return `
              <button type="button" class="tool-btn ${cls}" data-tool-id="${tool.id}" ${prog.toolsVerified ? "disabled" : ""}>
                <span aria-hidden="true">${tool.icon}</span>
                <span>${tool.label}</span>
              </button>
            `;
          })
          .join("")}
      </div>
      ${
        !prog.toolsVerified
          ? `<button type="button" class="btn btn-primary" id="btn-verify-tools">${dict.simVerifyToolsBtn}</button>`
          : `<div class="badge badge-success">✓ ${dict.simToolsVerifiedMsg}</div>`
      }
    </div>

    ${feedbackHtml}

    <!-- Phase 2: Step Sequencing -->
    <div class="phase-box ${prog.toolsVerified ? "" : "locked"}">
      <h4 style="margin:0 0 0.25rem;">${dict.simPhase2Title}</h4>
      <p class="card-subtitle" style="margin:0;">${dict.simPhase2Hint}</p>

      <div class="steps-split">
        <div>
          <strong style="display:block; margin-block-end:0.5rem; font-size:0.9rem;">${dict.simAvailableActions}</strong>
          <div class="steps-pool">
            ${prog.shuffledActionPool
              .map((entry) => {
                if (entry.kind === "step") {
                  const st = stepMap[entry.id];
                  const isDone = prog.completedStepIds.includes(st.id);
                  return `
                    <button type="button" class="step-choice-btn ${isDone ? "done" : ""}" data-action-kind="step" data-action-id="${st.id}" ${isDone || prog.completed ? "disabled" : ""}>
                      ${st.label}
                    </button>
                  `;
                }
                const tr = trapMap[entry.id];
                return `
                  <button type="button" class="step-choice-btn" data-action-kind="trap" data-action-id="${tr.id}" ${prog.completed ? "disabled" : ""}>
                    ${tr.label}
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>

        <div>
          <strong style="display:block; margin-block-end:0.5rem; font-size:0.9rem;">${dict.simYourSequence}</strong>
          <div class="steps-timeline">
            ${sc.steps
              .map((st, idx) => {
                const filledId = prog.completedStepIds[idx];
                if (filledId && stepMap[filledId]) {
                  return `
                    <div class="timeline-slot filled">
                      <span class="slot-num">${idx + 1}</span>
                      <span>${stepMap[filledId].label}</span>
                    </div>
                  `;
                }
                return `
                  <div class="timeline-slot">
                    <span class="slot-num">${idx + 1}</span>
                    <span>...</span>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      </div>
    </div>

    ${
      prog.completed
        ? `
      <div class="alert alert-success" style="margin-block-start:1.25rem;">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem;">
          <div>
            <strong>🎉 ${dict.simCompletedBannerTitle} (${dict.simCaseScoreLabel} ${computeScenarioScore(sc, prog)}%)</strong>
            <p style="margin:0.3rem 0 0;">${sc.summary}</p>
          </div>
          ${
            state.activeScenarioIdx < scenarios.length - 1
              ? `<button type="button" class="btn btn-success" id="btn-next-case">${dict.simNextCaseBtn}</button>`
              : `<button type="button" class="btn btn-success" id="btn-scroll-final">${dict.simViewFinalBtn}</button>`
          }
        </div>
      </div>
    `
        : ""
    }
  `;

  // Wire events
  workspaceEl.querySelectorAll("[data-tool-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (prog.toolsVerified) return;
      const tl = toolMap[btn.dataset.toolId];
      if (!tl.required) {
        prog.hitTrapTools.add(tl.id);
        prog.mistakes += 1;
        prog.feedback = {
          type: "danger",
          title: dict.simTrapToolAlertTitle,
          body: tl.trapReason
        };
      } else {
        if (prog.selectedTools.has(tl.id)) {
          prog.selectedTools.delete(tl.id);
        } else {
          prog.selectedTools.add(tl.id);
        }
        prog.feedback = null;
      }
      renderSimulator();
    });
  });

  const verifyBtn = workspaceEl.querySelector("#btn-verify-tools");
  if (verifyBtn) {
    verifyBtn.addEventListener("click", () => {
      const missing = sc.tools.filter((tl) => tl.required && !prog.selectedTools.has(tl.id));
      if (missing.length > 0) {
        prog.mistakes += 1;
        prog.feedback = {
          type: "warning",
          title: dict.simMissingToolsAlert,
          body: missing.map((m) => `${m.icon} ${m.label}`).join(" • ")
        };
      } else {
        prog.toolsVerified = true;
        prog.feedback = {
          type: "success",
          title: "✓",
          body: dict.simToolsVerifiedMsg
        };
      }
      renderSimulator();
    });
  }

  workspaceEl.querySelectorAll("[data-action-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!prog.toolsVerified || prog.completed) return;
      const kind = btn.dataset.actionKind;
      const id = btn.dataset.actionId;

      if (kind === "trap") {
        prog.mistakes += 1;
        prog.feedback = {
          type: "danger",
          title: dict.simTrapStepAlertTitle,
          body: trapMap[id].errorReason
        };
        renderSimulator();
        return;
      }

      const st = stepMap[id];
      if (st.order === nextExpectedOrder) {
        prog.completedStepIds.push(st.id);
        if (prog.completedStepIds.length === sc.steps.length) {
          prog.completed = true;
          prog.feedback = null;
        } else {
          prog.feedback = {
            type: "success",
            title: "✓",
            body: dict.simStepAddedMsg
          };
        }
      } else {
        prog.mistakes += 1;
        prog.feedback = {
          type: "warning",
          title: dict.simOrderAlertTitle,
          body: dict.simOrderAlertBody
        };
      }
      renderSimulator();
    });
  });

  const retryBtn = workspaceEl.querySelector("#btn-retry-case");
  if (retryBtn) {
    retryBtn.addEventListener("click", () => {
      delete state.scenariosProgress[sc.id];
      initScenarioProgress(false);
      renderSimulator();
    });
  }

  const nextBtn = workspaceEl.querySelector("#btn-next-case");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      state.activeScenarioIdx = Math.min(scenarios.length - 1, state.activeScenarioIdx + 1);
      renderSimulator();
    });
  }

  const scrollFinalBtn = workspaceEl.querySelector("#btn-scroll-final");
  if (scrollFinalBtn) {
    scrollFinalBtn.addEventListener("click", () => {
      const panel = document.getElementById("final-report-panel");
      if (panel) panel.scrollIntoView({ behavior: "smooth" });
    });
  }

  updateGlobalScoreSummary();
}

// ========================
// SECTION 3: POSE TRAINER
// ========================
function renderTrainerRules() {
  const list = document.getElementById("trainer-rules-list");
  if (!list) return;
  list.innerHTML = t().trainerRules.map((r) => `<li>${r}</li>`).join("");
}

function initPoseTrainer() {
  poseTrainer = new PoseTrainerController({
    videoEl: document.getElementById("pose-video"),
    canvasEl: document.getElementById("pose-canvas"),
    placeholderEl: document.getElementById("stage-placeholder"),
    angleHudEl: document.getElementById("hud-angle-value"),
    holdHudEl: document.getElementById("hud-hold-value"),
    holdFillEl: document.getElementById("hold-progress-fill"),
    coachingCardEl: document.getElementById("coaching-card"),
    statusPillEl: document.getElementById("coaching-status-pill"),
    headlineEl: document.getElementById("coaching-headline"),
    subEl: document.getElementById("coaching-sub"),
    getStrings: () => t()
  });

  const camBtn = document.getElementById("btn-toggle-camera");
  const armSelect = document.getElementById("trainer-arm-select");
  const mirrorToggle = document.getElementById("trainer-mirror-toggle");
  const demoToggle = document.getElementById("trainer-demo-toggle");
  const demoBar = document.getElementById("demo-slider-bar");
  const demoSlider = document.getElementById("demo-angle-slider");
  const demoReadout = document.getElementById("demo-angle-readout");

  camBtn.addEventListener("click", async () => {
    if (poseTrainer.running) {
      await poseTrainer.stopCamera(true);
      camBtn.textContent = t().trainerStartCam;
    } else {
      demoToggle.checked = false;
      demoBar.hidden = true;
      await poseTrainer.setDemoMode(false);
      camBtn.disabled = true;
      const started = await poseTrainer.startCamera();
      camBtn.disabled = false;
      camBtn.textContent = started ? t().trainerStopCam : t().trainerStartCam;
    }
  });

  armSelect.addEventListener("change", (e) => {
    poseTrainer.setArmChoice(e.target.value);
  });

  mirrorToggle.addEventListener("change", (e) => {
    poseTrainer.setMirror(e.target.checked);
  });

  demoToggle.addEventListener("change", async (e) => {
    const enabled = e.target.checked;
    demoBar.hidden = !enabled;
    camBtn.textContent = t().trainerStartCam;
    await poseTrainer.setDemoMode(enabled);
  });

  demoSlider.addEventListener("input", (e) => {
    demoReadout.textContent = `${e.target.value}°`;
    poseTrainer.setDemoAngle(e.target.value);
  });
}

// ========================
// BOOTSTRAP
// ========================
function initApp() {
  initScenarioProgress(true);
  initPoseTrainer();

  // Theme switcher
  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark", true);
  });

  // Language switcher
  document.getElementById("lang-toggle").addEventListener("click", () => {
    setLanguage(state.lang === "ar" ? "en" : "ar");
  });

  // Top nav
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchSection(btn.dataset.section));
  });

  // Hero CTAs
  document.getElementById("btn-goto-simulator").addEventListener("click", () => switchSection("simulator"));
  document.getElementById("btn-goto-trainer").addEventListener("click", () => switchSection("trainer"));

  // Basics sub-tabs
  document.querySelectorAll(".sub-tab").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      state.activeBasicsTab = tabBtn.dataset.tab;
      document.querySelectorAll(".sub-tab").forEach((b) => {
        const isActive = b === tabBtn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      renderBasics();
    });
  });

  // Reset all scenarios
  document.getElementById("btn-sim-reset-all").addEventListener("click", () => {
    initScenarioProgress(true);
    state.activeScenarioIdx = 0;
    renderSimulator();
  });

  // Initial render
  applyTheme(state.theme, false);
  setLanguage("ar");
}

document.addEventListener("DOMContentLoaded", initApp);
