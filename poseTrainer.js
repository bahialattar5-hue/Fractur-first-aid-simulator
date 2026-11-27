// AI Pose Trainer Module using @mediapipe/tasks-vision
// Measures elbow flexion angle (target ~90° for arm-sling immobilization)

const VISION_BUNDLE_URL = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs";
const WASM_ROOT_URL = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm";
const MODEL_ASSET_URL = "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/latest/pose_landmarker_lite.task";

const HOLD_TARGET_SECONDS = 5.0;
const OPTIMAL_MIN_DEG = 80;
const OPTIMAL_MAX_DEG = 100;

/**
 * Computes the interior angle (in degrees) at vertex B formed by points A -> B -> C.
 */
export function calculateAngleDegrees(a, b, c) {
  const abX = a.x - b.x;
  const abY = a.y - b.y;
  const cbX = c.x - b.x;
  const cbY = c.y - b.y;

  const dot = abX * cbX + abY * cbY;
  const magAB = Math.hypot(abX, abY);
  const magCB = Math.hypot(cbX, cbY);
  if (magAB === 0 || magCB === 0) return null;

  const cosTheta = Math.min(1, Math.max(-1, dot / (magAB * magCB)));
  return Math.round((Math.acos(cosTheta) * 180) / Math.PI);
}

export class PoseTrainerController {
  constructor({
    videoEl,
    canvasEl,
    placeholderEl,
    angleHudEl,
    holdHudEl,
    holdFillEl,
    coachingCardEl,
    statusPillEl,
    headlineEl,
    subEl,
    getStrings
  }) {
    this.videoEl = videoEl;
    this.canvasEl = canvasEl;
    this.ctx = canvasEl.getContext("2d");
    this.placeholderEl = placeholderEl;
    this.angleHudEl = angleHudEl;
    this.holdHudEl = holdHudEl;
    this.holdFillEl = holdFillEl;
    this.coachingCardEl = coachingCardEl;
    this.statusPillEl = statusPillEl;
    this.headlineEl = headlineEl;
    this.subEl = subEl;
    this.getStrings = getStrings;

    this.poseLandmarker = null;
    this.stream = null;
    this.running = false;
    this.demoMode = false;
    this.demoAngle = 135;
    this.mirror = true;
    this.armChoice = "auto";
    this.rafId = null;
    this.lastVideoTime = -1;

    this.holdSeconds = 0;
    this.lastTickMs = null;
    this.lastState = {
      mode: "idle", // idle | loading | optimal | tooOpen | tooTight | lowVis | error
      angle: null,
      armUsed: null,
      errorMsg: ""
    };
  }

  setMirror(enabled) {
    this.mirror = Boolean(enabled);
    if (this.demoMode) this.renderDemoFrame();
  }

  setArmChoice(choice) {
    this.armChoice = choice;
  }

  setDemoAngle(angleDeg) {
    this.demoAngle = Number(angleDeg);
    if (this.demoMode) {
      this.renderDemoFrame();
    }
  }

  async setDemoMode(enabled) {
    this.demoMode = Boolean(enabled);
    if (this.demoMode) {
      await this.stopCamera(false);
      this.placeholderEl.hidden = true;
      this.holdSeconds = 0;
      this.lastTickMs = performance.now();
      this.startDemoLoop();
    } else {
      this.stopLoop();
      this.resetToIdle();
    }
  }

  async ensureLandmarker() {
    if (this.poseLandmarker) return this.poseLandmarker;
    const visionModule = await import(VISION_BUNDLE_URL);
    const { FilesetResolver, PoseLandmarker } = visionModule;
    const vision = await FilesetResolver.forVisionTasks(WASM_ROOT_URL);
    this.poseLandmarker = await PoseLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath: MODEL_ASSET_URL,
        delegate: "GPU"
      },
      runningMode: "VIDEO",
      numPoses: 1,
      minPoseDetectionConfidence: 0.5,
      minPosePresenceConfidence: 0.5,
      minTrackingConfidence: 0.5
    });
    return this.poseLandmarker;
  }

  async startCamera() {
    if (this.demoMode) return false;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.updateCoaching("error", null, null, this.getStrings().trainerNoWebcam);
      return false;
    }

    this.updateCoaching("loading", null, null);

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 960 }, height: { ideal: 600 } },
        audio: false
      });
      this.videoEl.srcObject = this.stream;
      await this.videoEl.play();

      await this.ensureLandmarker();

      this.placeholderEl.hidden = true;
      this.running = true;
      this.holdSeconds = 0;
      this.lastTickMs = performance.now();
      this.lastVideoTime = -1;
      this.loopCamera();
      return true;
    } catch (err) {
      await this.stopCamera(false);
      const reason = err && err.name === "NotAllowedError"
        ? this.getStrings().trainerCamDenied
        : this.getStrings().trainerCamError;
      this.updateCoaching("error", null, null, reason);
      return false;
    }
  }

  async stopCamera(resetUI = true) {
    this.running = false;
    this.stopLoop();
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    this.videoEl.srcObject = null;
    if (resetUI && !this.demoMode) {
      this.resetToIdle();
    }
  }

  stopLoop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  resetToIdle() {
    this.ctx.clearRect(0, 0, this.canvasEl.width, this.canvasEl.height);
    this.placeholderEl.hidden = false;
    this.holdSeconds = 0;
    this.lastTickMs = null;
    this.angleHudEl.textContent = "--°";
    this.holdHudEl.textContent = `0.0s / ${HOLD_TARGET_SECONDS.toFixed(1)}s`;
    this.holdFillEl.style.inlineSize = "0%";
    this.updateCoaching("idle", null, null);
  }

  loopCamera() {
    if (!this.running) return;
    const now = performance.now();

    if (this.videoEl.readyState >= 2) {
      const vw = this.videoEl.videoWidth || 640;
      const vh = this.videoEl.videoHeight || 400;
      if (this.canvasEl.width !== vw || this.canvasEl.height !== vh) {
        this.canvasEl.width = vw;
        this.canvasEl.height = vh;
      }

      if (this.videoEl.currentTime !== this.lastVideoTime) {
        this.lastVideoTime = this.videoEl.currentTime;
        const result = this.poseLandmarker.detectForVideo(this.videoEl, now);
        this.drawCameraFrame(result, now);
      }
    }

    this.rafId = requestAnimationFrame(() => this.loopCamera());
  }

  startDemoLoop() {
    const tick = (now) => {
      if (!this.demoMode) return;
      this.renderDemoFrame(now);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  renderDemoFrame(now = performance.now()) {
    const w = 640;
    const h = 400;
    if (this.canvasEl.width !== w || this.canvasEl.height !== h) {
      this.canvasEl.width = w;
      this.canvasEl.height = h;
    }
    const ctx = this.ctx;
    ctx.clearRect(0, 0, w, h);

    // Background grid for synthetic demo mode
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
    ctx.lineWidth = 1;
    for (let x = 40; x < w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 40; y < h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Synthetic shoulder -> elbow -> wrist points matching demoAngle
    const shoulder = { x: 250, y: 120 };
    const upperArmLen = 135;
    const forearmLen = 130;
    const elbow = { x: shoulder.x, y: shoulder.y + upperArmLen };

    // Upper arm points straight up from elbow to shoulder (angle = -PI/2).
    // Forearm rotates by demoAngle from upper arm vector.
    const rad = (this.demoAngle * Math.PI) / 180;
    const dir = this.mirror ? -1 : 1;
    const wrist = {
      x: elbow.x + dir * forearmLen * Math.sin(rad),
      y: elbow.y - forearmLen * Math.cos(rad)
    };

    const angle = calculateAngleDegrees(shoulder, elbow, wrist);
    const status = this.evaluateAngle(angle, now);
    this.drawArmOverlay(shoulder, elbow, wrist, angle, status);
  }

  drawCameraFrame(result, now) {
    const ctx = this.ctx;
    const w = this.canvasEl.width;
    const h = this.canvasEl.height;

    ctx.save();
    if (this.mirror) {
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(this.videoEl, 0, 0, w, h);
    ctx.restore();

    const landmarks = result && result.landmarks && result.landmarks[0];
    if (!landmarks) {
      this.evaluateAngle(null, now);
      return;
    }

    const pick = this.selectArmLandmarks(landmarks);
    if (!pick) {
      this.evaluateAngle(null, now);
      return;
    }

    const mapPoint = (pt) => ({
      x: (this.mirror ? 1 - pt.x : pt.x) * w,
      y: pt.y * h
    });

    const shoulder = mapPoint(pick.shoulder);
    const elbow = mapPoint(pick.elbow);
    const wrist = mapPoint(pick.wrist);
    const angle = calculateAngleDegrees(shoulder, elbow, wrist);

    const status = this.evaluateAngle(angle, now, pick.side);
    this.drawArmOverlay(shoulder, elbow, wrist, angle, status);
  }

  selectArmLandmarks(landmarks) {
    // MediaPipe Pose indices: Left (11=shoulder, 13=elbow, 15=wrist), Right (12, 14, 16)
    const getArm = (side, sIdx, eIdx, wIdx) => {
      const s = landmarks[sIdx];
      const e = landmarks[eIdx];
      const w = landmarks[wIdx];
      if (!s || !e || !w) return null;
      const minVis = Math.min(s.visibility ?? 1, e.visibility ?? 1, w.visibility ?? 1);
      return { side, shoulder: s, elbow: e, wrist: w, minVis };
    };

    const left = getArm("left", 11, 13, 15);
    const right = getArm("right", 12, 14, 16);

    if (this.armChoice === "left") {
      return left && left.minVis >= 0.45 ? left : null;
    }
    if (this.armChoice === "right") {
      return right && right.minVis >= 0.45 ? right : null;
    }

    const candidates = [left, right].filter((a) => a && a.minVis >= 0.45);
    if (candidates.length === 0) return null;
    candidates.sort((a, b) => b.minVis - a.minVis);
    return candidates[0];
  }

  evaluateAngle(angle, now, armUsed = null) {
    const dt = this.lastTickMs ? Math.min(0.25, (now - this.lastTickMs) / 1000) : 0;
    this.lastTickMs = now;

    if (angle === null) {
      this.holdSeconds = Math.max(0, this.holdSeconds - dt * 1.5);
      this.angleHudEl.textContent = "--°";
      this.updateHoldDisplay();
      this.updateCoaching("lowVis", null, armUsed);
      return "lowVis";
    }

    this.angleHudEl.textContent = `${angle}°`;

    let mode = "optimal";
    if (angle >= OPTIMAL_MIN_DEG && angle <= OPTIMAL_MAX_DEG) {
      this.holdSeconds = Math.min(HOLD_TARGET_SECONDS, this.holdSeconds + dt);
      mode = "optimal";
    } else if (angle > OPTIMAL_MAX_DEG) {
      this.holdSeconds = Math.max(0, this.holdSeconds - dt * 0.8);
      mode = "tooOpen";
    } else {
      this.holdSeconds = Math.max(0, this.holdSeconds - dt * 0.8);
      mode = "tooTight";
    }

    this.updateHoldDisplay();
    this.updateCoaching(mode, angle, armUsed);
    return mode;
  }

  updateHoldDisplay() {
    this.holdHudEl.textContent = `${this.holdSeconds.toFixed(1)}s / ${HOLD_TARGET_SECONDS.toFixed(1)}s`;
    const pct = Math.min(100, Math.round((this.holdSeconds / HOLD_TARGET_SECONDS) * 100));
    this.holdFillEl.style.inlineSize = `${pct}%`;
  }

  drawArmOverlay(shoulder, elbow, wrist, angle, status) {
    const ctx = this.ctx;
    const color =
      status === "optimal" ? "#22c55e" : status === "tooOpen" || status === "tooTight" ? "#f59e0b" : "#94a3b8";

    // Draw bones
    ctx.lineCap = "round";
    ctx.lineWidth = 8;
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(shoulder.x, shoulder.y);
    ctx.lineTo(elbow.x, elbow.y);
    ctx.lineTo(wrist.x, wrist.y);
    ctx.stroke();

    // Draw joints
    [shoulder, elbow, wrist].forEach((pt, idx) => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, idx === 1 ? 11 : 8, 0, Math.PI * 2);
      ctx.fillStyle = idx === 1 ? "#ffffff" : color;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = color;
      ctx.stroke();
    });

    // Draw angle badge near elbow
    if (angle !== null) {
      const label = `${angle}°`;
      ctx.font = "bold 18px Inter, Cairo, sans-serif";
      const textW = ctx.measureText(label).width;
      const bx = Math.min(this.canvasEl.width - textW - 24, Math.max(12, elbow.x + 16));
      const by = Math.max(36, elbow.y - 14);
      ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
      ctx.beginPath();
      ctx.roundRect(bx - 8, by - 22, textW + 16, 30, 8);
      ctx.fill();
      ctx.fillStyle = color;
      ctx.fillText(label, bx, by);
    }
  }

  updateCoaching(mode, angle, armUsed, errorMsg = "") {
    this.lastState = { mode, angle, armUsed, errorMsg };
    this.refreshLanguage();
  }

  refreshLanguage() {
    const t = this.getStrings();
    const { mode, angle, errorMsg } = this.lastState;
    const card = this.coachingCardEl;

    card.classList.remove("status-optimal", "status-adjust", "status-error");

    if (mode === "idle") {
      this.statusPillEl.textContent = t.coachIdleTitle;
      this.headlineEl.textContent = t.coachIdleMsg;
      this.subEl.textContent = t.coachIdleSub;
    } else if (mode === "loading") {
      this.statusPillEl.textContent = t.coachLoadingTitle;
      this.headlineEl.textContent = t.coachLoadingMsg;
      this.subEl.textContent = t.coachLoadingSub;
    } else if (mode === "error") {
      card.classList.add("status-error");
      this.statusPillEl.textContent = t.coachErrorTitle;
      this.headlineEl.textContent = errorMsg || t.trainerCamError;
      this.subEl.textContent = t.coachErrorSub;
    } else if (mode === "lowVis") {
      card.classList.add("status-adjust");
      this.statusPillEl.textContent = t.coachLowVisTitle;
      this.headlineEl.textContent = t.coachLowVisMsg;
      this.subEl.textContent = t.coachLowVisSub;
    } else if (mode === "optimal") {
      card.classList.add("status-optimal");
      if (this.holdSeconds >= HOLD_TARGET_SECONDS) {
        this.statusPillEl.textContent = t.coachDoneTitle;
        this.headlineEl.textContent = `${t.coachDoneMsg} (${angle}°)`;
        this.subEl.textContent = t.coachDoneSub;
      } else {
        this.statusPillEl.textContent = t.coachOptimalTitle;
        this.headlineEl.textContent = `${t.coachOptimalMsg} (${angle}°)`;
        this.subEl.textContent = `${t.coachOptimalSub} (${this.holdSeconds.toFixed(1)}s / ${HOLD_TARGET_SECONDS.toFixed(1)}s)`;
      }
    } else if (mode === "tooOpen") {
      card.classList.add("status-adjust");
      this.statusPillEl.textContent = t.coachAdjustTitle;
      this.headlineEl.textContent = `${t.coachTooOpenMsg} (${angle}°)`;
      this.subEl.textContent = t.coachTooOpenSub;
    } else if (mode === "tooTight") {
      card.classList.add("status-adjust");
      this.statusPillEl.textContent = t.coachAdjustTitle;
      this.headlineEl.textContent = `${t.coachTooTightMsg} (${angle}°)`;
      this.subEl.textContent = t.coachTooTightSub;
    }
  }
}
