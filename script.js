(function () {
  const scenes = window.ARTIFICERS_CAVE_SCENES;
  const sceneEl = document.getElementById("scene");
  const painting = document.getElementById("painting");
  const caveFrame = document.getElementById("caveFrame");
  const eventLayer = document.getElementById("eventLayer");
  const effectsLayer = document.getElementById("effectsLayer");
  const choiceLayer = document.getElementById("choiceLayer");
  const sceneItems = document.getElementById("sceneItems");
  const cornerEditor = document.getElementById("cornerEditor");
  const sceneLabel = document.getElementById("sceneLabel");
  const gsapLib = window.gsap || null;
  const interactLib = window.interact || null;
  const editToggle = document.getElementById("editToggle");
  const editPanel = document.getElementById("editPanel");
  const editStatus = document.getElementById("editStatus");
  const editPanelHandle = document.getElementById("editPanelHandle");
  const editPanelBody = document.getElementById("editPanelBody");
  const editPanelCollapse = document.getElementById("editPanelCollapse");
  const saveLayoutButton = document.getElementById("saveLayoutButton");
  const addAreaButton = document.getElementById("addAreaButton");
  const addVisibleAreaButton = document.getElementById("addVisibleAreaButton");
  const removeAreaButton = document.getElementById("removeAreaButton");
  const resetSceneButton = document.getElementById("resetSceneButton");
  const editInspector = document.getElementById("editInspector");
  const editInspectorTitle = document.getElementById("editInspectorTitle");
  const effectTypeInput = document.getElementById("effectTypeInput");
  const effectStrengthInput = document.getElementById("effectStrengthInput");
  const effectStrengthValue = document.getElementById("effectStrengthValue");
  const glowColorInput = document.getElementById("glowColorInput");
  const effectTriggerInput = document.getElementById("effectTriggerInput");
  const effectDelayInput = document.getElementById("effectDelayInput");
  const effectHoldInput = document.getElementById("effectHoldInput");
  const effectHoldValue = document.getElementById("effectHoldValue");
  const glowSizeInput = document.getElementById("glowSizeInput");
  const glowSizeValue = document.getElementById("glowSizeValue");
  const twinkleLengthField = document.getElementById("twinkleLengthField");
  const twinkleLengthInput = document.getElementById("twinkleLengthInput");
  const twinkleLengthValue = document.getElementById("twinkleLengthValue");
  const glowBlurInput = document.getElementById("glowBlurInput");
  const glowBlurValue = document.getElementById("glowBlurValue");
  const areaNoteInput = document.getElementById("areaNoteInput");
  const navButtons = Array.from(document.querySelectorAll("[data-dir]"));

  let currentId = "entrance";
  let eventTimer = 0;
  let editMode = false;
  let dragState = null;
  let cornerDragState = null;
  let centerDragState = null;
  let panelDragState = null;
  let selectedArea = null;
  let panelCollapsed = false;
  const activeLightEffects = new Map();
  let editInteractables = [];
  let pointerPrimed = false;
  let localFocusTimer = 0;
  const ambientEventsEnabled = false;
  const layoutKey = "artificersCave.touchAreas.v3";
  const savedLayouts = JSON.parse(window.localStorage.getItem(layoutKey) || "{}");
  const glowSpreadActualMin = 5;
  const glowSpreadActualMax = 45;
  const twinkleLineMaxPx = 30;

  const eventClasses = {
    ravens: "event-raven",
    distantChime: "event-glow",
    hiddenEyes: "event-eyes",
    glowMushrooms: "event-mushroom",
    leaves: "event-glow",
    runePulse: "event-glow",
    torchFlicker: "event-torch",
    stoneDust: "event-glow",
    toolGlimmer: "event-tool",
    scrollRustle: "event-glow",
    waterGleam: "event-water"
  };

  function choose(items) {
    return items[Math.floor(Math.random() * items.length)];
  }

  function stockRarity(item) {
    const stock = Number(item.stock ?? 0);
    if (stock <= 1) return "legendary";
    if (stock <= 3) return "rare";
    if (stock <= 8) return "uncommon";
    return "common";
  }

  function formatBlogDate(dateValue) {
    if (!dateValue) return "";
    const parsed = new Date(`${dateValue}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return String(dateValue);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    }).format(parsed);
  }

  function clearLocalSceneFocus() {
    window.clearTimeout(localFocusTimer);
    localFocusTimer = 0;
    sceneEl.classList.remove("is-local-focus");
    sceneEl.style.removeProperty("--scene-local-origin-x");
    sceneEl.style.removeProperty("--scene-local-origin-y");
  }

  function triggerLocalSceneZoom(node) {
    if (!node) return;
    const sceneRect = sceneEl.getBoundingClientRect();
    const rect = node.getBoundingClientRect();
    const originX = (((rect.left - sceneRect.left) + rect.width / 2) / Math.max(1, sceneRect.width)) * 100;
    const originY = (((rect.top - sceneRect.top) + rect.height / 2) / Math.max(1, sceneRect.height)) * 100;

    clearLocalSceneFocus();
    sceneEl.style.setProperty("--scene-local-origin-x", `${originX}%`);
    sceneEl.style.setProperty("--scene-local-origin-y", `${originY}%`);
    sceneEl.classList.add("is-local-focus");
    localFocusTimer = window.setTimeout(() => {
      sceneEl.classList.remove("is-local-focus");
      localFocusTimer = 0;
    }, 980);
  }

  function layoutKeyFor(sceneId, name) {
    return `${sceneId}:${name}`;
  }

  function customKeyFor(sceneId) {
    return `${sceneId}:__custom__`;
  }

  function isEditableScene(sceneId = currentId) {
    return Boolean(scenes[sceneId]);
  }

  function persistLayouts() {
    window.localStorage.setItem(layoutKey, JSON.stringify(savedLayouts));
  }

  function getSavedLayout(sceneId, name) {
    return savedLayouts[layoutKeyFor(sceneId, name)] || null;
  }

  function applySavedLayout(node, sceneId, name, fallback = {}) {
    const stored = getSavedLayout(sceneId, name) || fallback;
    node.hidden = Boolean(stored.hidden);
    if (stored.left != null) node.style.left = stored.left;
    if (stored.top != null) node.style.top = stored.top;
    if (stored.width != null) node.style.width = stored.width;
    if (stored.height != null) node.style.height = stored.height;
    if (stored.right != null) node.style.right = stored.right;
    if (stored.bottom != null) node.style.bottom = stored.bottom;
    if (stored.transform != null) node.style.transform = stored.transform;
    if (stored.borderRadius != null) node.style.borderRadius = stored.borderRadius;
    applyNodeShape(node, stored);
  }

  function getSceneCustomAreas(sceneId) {
    return savedLayouts[customKeyFor(sceneId)] || [];
  }

  function setSceneCustomAreas(sceneId, areas) {
    savedLayouts[customKeyFor(sceneId)] = areas;
    persistLayouts();
  }

  function setStatus(text) {
    editStatus.textContent = text;
  }

  function applyEditPanelState() {
    editPanel.classList.toggle("is-collapsed", panelCollapsed);
    editPanelBody.hidden = panelCollapsed;
    editPanelCollapse.textContent = panelCollapsed ? "Show" : "Hide";
    editPanelCollapse.setAttribute("aria-expanded", String(!panelCollapsed));
  }

  function clearLightEffects() {
    activeLightEffects.forEach((record) => {
      if (record.fadeTimer) window.clearTimeout(record.fadeTimer);
      if (record.holdTimer) window.clearTimeout(record.holdTimer);
    });
    activeLightEffects.clear();
    effectsLayer.replaceChildren();
  }

  function getEffectHoldMs(node, fx) {
    const kind = String(node?.dataset?.editKind || "choice");
    if (kind === "custom") {
      const area = getCustomArea(currentId, node.dataset.editId || "");
      const customHold = Number(area?.effectHoldSeconds ?? 0);
      if (Number.isFinite(customHold) && customHold > 0) {
        return customHold * 1000;
      }
    }

    if (fx?.type === "twinkle") {
      return 1200;
    }

    return 0;
  }

  function getLightEffectRecord(key) {
    return activeLightEffects.get(key) || null;
  }

  function finishLightEffectFade(key) {
    const record = getLightEffectRecord(key);
    if (!record) return;
    if (record.fadeTimer) {
      window.clearTimeout(record.fadeTimer);
      record.fadeTimer = 0;
    }
    if (record.holdTimer) {
      window.clearTimeout(record.holdTimer);
      record.holdTimer = 0;
    }
    record.effectNode.remove();
    activeLightEffects.delete(key);
  }

  function beginLightEffectFade(key, delayMs = 1500) {
    const record = getLightEffectRecord(key);
    if (!record?.effectNode) return;
    if (record.fadeTimer) {
      window.clearTimeout(record.fadeTimer);
      record.fadeTimer = 0;
    }

    record.effectNode.style.transitionDuration = `${delayMs}ms`;
    record.effectNode.style.setProperty("--fx-fade-duration", `${delayMs}ms`);
    record.effectNode.style.opacity = "0";
    record.effectNode.classList.add("is-fading-out");
    record.fadeTimer = window.setTimeout(() => {
      finishLightEffectFade(key);
    }, delayMs + 20);
  }

  function refreshSelectedAreaPreview() {
    if (!editMode || !selectedArea) {
      return;
    }
    const node = findSelectedNode();
    if (!node) {
      return;
    }
    activateLightEffect(node, 1, true);
  }

  function makeLightEffectNode(type = "bloom") {
    const node = document.createElement("div");
    node.className = `light-effect light-effect--${type}`;
    node.innerHTML = `
      <span class="light-effect__core"></span>
      <span class="light-effect__flare"></span>
      <span class="light-effect__spark light-effect__spark--1"></span>
      <span class="light-effect__spark light-effect__spark--2"></span>
      <span class="light-effect__spark light-effect__spark--3"></span>
      <span class="light-effect__spark light-effect__spark--4"></span>
      <span class="light-effect__line light-effect__line--h"></span>
      <span class="light-effect__line light-effect__line--v"></span>
      <span class="light-effect__dust"></span>
      <span class="light-effect__reveal"></span>
    `;
    return node;
  }

  function getNodeLightCenter(node) {
    const sceneRect = sceneEl.getBoundingClientRect();
    const rect = node.getBoundingClientRect();
    const center = readNodeGlowCenter(node);
    const x = ((rect.left - sceneRect.left) + rect.width * center.x / 100) / sceneRect.width * 100;
    const y = ((rect.top - sceneRect.top) + rect.height * center.y / 100) / sceneRect.height * 100;
    return { x, y };
  }

  function effectFromLabel(sceneId, label, note = "") {
    const lowerLabel = String(label || "").toLowerCase();
    const lowerNote = String(note || "").toLowerCase();
    const text = `${lowerLabel} ${lowerNote}`;

    if (sceneId === "artistCorner") {
      if (text.includes("artist")) return { type: "crystal", color: "#8fe8ff", size: "36%", blur: "26px" };
      if (text.includes("blog")) return { type: "shelf", color: "#ffd57f", size: "42%", blur: "22px" };
      if (text.includes("about")) return { type: "reveal", color: "#ffe2a8", size: "30%", blur: "18px" };
      if (text.includes("delve") || text.includes("deep")) return { type: "deep", color: "#fff0c1", size: "28%", blur: "24px" };
    }

    if (sceneId === "mountainFoot" || sceneId === "peddlerShop") {
      if (text.includes("peddler") || text.includes("wares") || text.includes("shop")) {
        return { type: "bloom", color: "#ffd17c", size: "34%", blur: "24px" };
      }
      if (text.includes("cave")) return { type: "deep", color: "#ffe8bc", size: "28%", blur: "22px" };
    }

    if (text.includes("crystal") || text.includes("artist")) return { type: "crystal", color: "#8fe8ff", size: "34%", blur: "24px" };
    if (text.includes("blog") || text.includes("shelf") || text.includes("book")) return { type: "shelf", color: "#ffd57f", size: "42%", blur: "22px" };
    if (text.includes("about") || text.includes("paper") || text.includes("note")) return { type: "reveal", color: "#ffe2a8", size: "30%", blur: "18px" };
    if (text.includes("deep") || text.includes("delve") || text.includes("tunnel") || text.includes("cave")) return { type: "deep", color: "#fff0c1", size: "28%", blur: "24px" };
    return { type: "bloom", color: "#ffd67c", size: "32%", blur: "22px" };
  }

  function resolveNodeEffect(node) {
    if (!node) return null;

    if ((node.dataset.editKind || "choice") === "custom") {
      const area = getCustomArea(currentId, node.dataset.editId || "");
      if (!area || area.effectType === "none") return null;
      if (area?.effectType) {
        return {
          type: area.effectType,
          color: area.glowColor || "#ffd35a",
          size: area.glowSize || "25%",
          blur: area.glowBlur || "18px",
          strength: Number(area.effectStrength ?? 100) / 100,
          twinkleLength: Number(area.twinkleLength ?? 100) / 100,
          holdSeconds: Number(area.effectHoldSeconds ?? 0)
        };
      }
      return null;
    }

    return effectFromLabel(currentId, node.getAttribute("aria-label"), node.dataset.choice || node.dataset.editName || "");
  }

  function activateLightEffect(node, emphasis = 1, forcePreview = false) {
    if (!node) return;
    const fx = resolveNodeEffect(node);
    if (!fx) return;

    const center = getNodeLightCenter(node);
    const key = `${currentId}:${node.dataset.editKind || "choice"}:${node.dataset.editId || node.dataset.editKey || node.dataset.choice || node.getAttribute("aria-label")}:${fx.type}`;
    const isSameActiveEffect = activeLightEffects.has(key);
    const holdMs = forcePreview ? 0 : getEffectHoldMs(node, fx);

    let record = getLightEffectRecord(key);
    let effectNode = record?.effectNode || null;
    if (!effectNode) {
      effectNode = makeLightEffectNode(fx.type);
      effectsLayer.appendChild(effectNode);
      record = {
        key,
        effectNode,
        fadeTimer: 0,
        holdTimer: 0
      };
      activeLightEffects.set(key, record);
    }

    if (record.fadeTimer) {
      window.clearTimeout(record.fadeTimer);
      record.fadeTimer = 0;
    }
    if (record.holdTimer) {
      window.clearTimeout(record.holdTimer);
      record.holdTimer = 0;
    }
    effectNode.classList.remove("is-fading-out");

    effectNode.style.setProperty("--fx-x", `${center.x}%`);
    effectNode.style.setProperty("--fx-y", `${center.y}%`);
    effectNode.style.setProperty("--fx-color", fx.color);
    const spreadStops = buildEffectSpreadStops(fx.size);
    effectNode.style.setProperty("--fx-size", spreadStops.size);
    effectNode.style.setProperty("--fx-inner", spreadStops.inner);
    effectNode.style.setProperty("--fx-mid", spreadStops.mid);
    effectNode.style.setProperty("--fx-outer", spreadStops.outer);
    effectNode.style.setProperty("--fx-blur", fx.blur);
    const spreadPercent = parsePercent(fx.size, 25);
    const sceneRect = sceneEl.getBoundingClientRect();
    const nodeRect = node.getBoundingClientRect();
    const localCenter = readNodeGlowCenter(node);
    const centerXPx = nodeRect.width * localCenter.x / 100;
    const centerYPx = nodeRect.height * localCenter.y / 100;
    const baseReachXPx = Math.max(6, Math.min(centerXPx, nodeRect.width - centerXPx) * 0.94);
    const baseReachYPx = Math.max(6, Math.min(centerYPx, nodeRect.height - centerYPx) * 0.94);
    const spreadRatio = Math.max(0, Math.min(1, spreadPercent / glowSpreadActualMax));
    const twinkleOverflowXPx = fx.type === "twinkle"
      ? Math.min(sceneRect.width * 0.1, Math.max(nodeRect.width * 0.55, 18)) * spreadRatio
      : 0;
    const twinkleOverflowYPx = fx.type === "twinkle"
      ? Math.min(sceneRect.height * 0.1, Math.max(nodeRect.height * 0.55, 18)) * spreadRatio
      : 0;
    const maxReachXPx = baseReachXPx + twinkleOverflowXPx;
    const maxReachYPx = baseReachYPx + twinkleOverflowYPx;
    const twinkleLengthRatio = fx.type === "twinkle"
      ? Math.max(0, Math.min(1, Number(fx.twinkleLength ?? 1)))
      : 1;
    const sparkRangeXPercent = (maxReachXPx * spreadRatio) / Math.max(1, sceneRect.width) * 100;
    const sparkRangeYPercent = (maxReachYPx * spreadRatio) / Math.max(1, sceneRect.height) * 100;
    const twinkleRadiusXPercent = (maxReachXPx * spreadRatio) / Math.max(1, sceneRect.width) * 100;
    const twinkleRadiusYPercent = (maxReachYPx * spreadRatio) / Math.max(1, sceneRect.height) * 100;
    const twinkleLineLengthXPx = twinkleLineMaxPx * spreadRatio * twinkleLengthRatio;
    const twinkleLineLengthYPx = twinkleLineMaxPx * spreadRatio * twinkleLengthRatio;
    effectNode.style.setProperty("--fx-twinkle-line-length-x", `${twinkleLineLengthXPx}px`);
    effectNode.style.setProperty("--fx-twinkle-line-length-y", `${twinkleLineLengthYPx}px`);
    effectNode.style.setProperty("--fx-twinkle-line-width", "2px");
    effectNode.style.setProperty("--fx-spark-range-x", `${sparkRangeXPercent}%`);
    effectNode.style.setProperty("--fx-spark-range-y", `${sparkRangeYPercent}%`);
    effectNode.style.setProperty("--fx-twinkle-radius-x", `${twinkleRadiusXPercent}%`);
    effectNode.style.setProperty("--fx-twinkle-radius-y", `${twinkleRadiusYPercent}%`);

    if (fx.type === "twinkle" && !isSameActiveEffect) {
      const sparks = effectNode.querySelectorAll(".light-effect__spark");
      sparks.forEach((spark, index) => {
        const angle = ((index / Math.max(1, sparks.length)) * Math.PI * 2) + (Math.random() * 0.8 - 0.4);
        const distanceX = sparkRangeXPercent * (0.35 + Math.random() * 0.45);
        const distanceY = sparkRangeYPercent * (0.35 + Math.random() * 0.45);
        const x = center.x + Math.cos(angle) * distanceX;
        const y = center.y + Math.sin(angle) * distanceY;
        spark.style.setProperty("--spark-x", `${x}%`);
        spark.style.setProperty("--spark-y", `${y}%`);
        spark.style.animationDuration = `${(1.2 + Math.random() * 1.9) * 2}s`;
        spark.style.animationDelay = `${-Math.random() * 4.4}s`;
      });
    }

    const targetOpacity = String(Math.min(1, 0.92 * emphasis * (fx.strength || 1)));
    effectNode.style.transitionDuration = "500ms";
    if (!isSameActiveEffect || forcePreview) {
      effectNode.style.opacity = "0";
      requestAnimationFrame(() => {
        if (!activeLightEffects.has(key)) return;
        effectNode.classList.add("is-active");
        effectNode.style.opacity = targetOpacity;
      });
    } else {
      effectNode.classList.add("is-active");
      effectNode.style.opacity = targetOpacity;
    }

    if (holdMs > 0) {
      record.holdTimer = window.setTimeout(() => {
        record.holdTimer = 0;
        beginLightEffectFade(key);
      }, holdMs);
    }
  }

  function deactivateLightEffect(node) {
    if (!node) return;
    const fx = resolveNodeEffect(node);
    if (!fx) return;
    const key = `${currentId}:${node.dataset.editKind || "choice"}:${node.dataset.editId || node.dataset.editKey || node.dataset.choice || node.getAttribute("aria-label")}:${fx.type}`;
    const record = getLightEffectRecord(key);
    if (!record) return;
    beginLightEffectFade(key);
  }

  function wireLightInteractions(node, hitTarget = node) {
    const getTriggerMode = () => {
      if ((node.dataset.editKind || "choice") !== "custom") return "hover";
      const area = getCustomArea(currentId, node.dataset.editId || "");
      return area?.effectTrigger || "hover";
    };

    const getHoverDelayMs = () => {
      if ((node.dataset.editKind || "choice") !== "custom") return 0;
      const area = getCustomArea(currentId, node.dataset.editId || "");
      const seconds = Number(area?.effectDelaySeconds ?? 0);
      return Number.isFinite(seconds) ? Math.max(0, seconds * 1000) : 0;
    };

    let hoverTimer = null;
    const clearHoverTimer = () => {
      if (!hoverTimer) return;
      window.clearTimeout(hoverTimer);
      hoverTimer = null;
    };
    const scheduleHoverActivation = () => {
      const mode = getTriggerMode();
      if (!(mode === "hover" || mode === "both")) return;
      if (!editMode && !pointerPrimed) return;
      const delayMs = getHoverDelayMs();
      clearHoverTimer();
      if (delayMs <= 0) {
        activateLightEffect(node, 1);
        return;
      }
      hoverTimer = window.setTimeout(() => {
        hoverTimer = null;
        activateLightEffect(node, 1);
      }, delayMs);
    };

    const onEnter = () => {
      scheduleHoverActivation();
    };
    const onMove = () => {
      if (editMode) return;
      const fx = resolveNodeEffect(node);
      if (fx) {
        const key = `${currentId}:${node.dataset.editKind || "choice"}:${node.dataset.editId || node.dataset.editKey || node.dataset.choice || node.getAttribute("aria-label")}:${fx.type}`;
        if (activeLightEffects.has(key)) return;
      }
      scheduleHoverActivation();
    };
    const onLeave = () => {
      clearHoverTimer();
      const mode = getTriggerMode();
      if (mode === "hover" || mode === "both") deactivateLightEffect(node);
    };
    const onDown = () => {
      clearHoverTimer();
      const mode = getTriggerMode();
      if (mode === "click" || mode === "both") activateLightEffect(node, 1.08);
    };

    hitTarget.addEventListener("pointerenter", onEnter);
    hitTarget.addEventListener("pointermove", onMove);
    hitTarget.addEventListener("focus", onEnter);
    hitTarget.addEventListener("pointerleave", onLeave);
    hitTarget.addEventListener("blur", onLeave);
    hitTarget.addEventListener("pointerdown", onDown);
  }

  function parsePx(value, fallback) {
    const parsed = Number.parseFloat(String(value || ""));
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  function parsePercent(value, fallback) {
    const parsed = Number.parseFloat(String(value || ""));
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  function sliderToGlowSpread(sliderValue) {
    const numeric = clamp(Number.parseFloat(String(sliderValue || 0)) || 0, 0, 100);
    const actual = glowSpreadActualMin + (glowSpreadActualMax - glowSpreadActualMin) * (numeric / 100);
    return `${actual}%`;
  }

  function glowSpreadToSlider(glowSizeValue) {
    const actual = clamp(parsePercent(glowSizeValue, 25), glowSpreadActualMin, glowSpreadActualMax);
    const normalized = ((actual - glowSpreadActualMin) / (glowSpreadActualMax - glowSpreadActualMin)) * 100;
    return Math.round(normalized);
  }

  function buildEffectSpreadStops(glowSizeValue) {
    const size = clamp(parsePercent(glowSizeValue, 25), glowSpreadActualMin, glowSpreadActualMax);
    const inner = Math.max(1.5, size * 0.18);
    const mid = Math.max(inner + 1.5, size * 0.42);
    const outer = Math.max(mid + 1.5, size * 0.72);
    return {
      size: `${size}%`,
      inner: `${inner}%`,
      mid: `${mid}%`,
      outer: `${outer}%`
    };
  }

  function getCustomArea(sceneId, id) {
    return getSceneCustomAreas(sceneId).find((area) => area.id === id) || null;
  }

  function updateCustomArea(sceneId, id, patch) {
    const areas = getSceneCustomAreas(sceneId).map((area) => area.id === id ? { ...area, ...patch } : area);
    setSceneCustomAreas(sceneId, areas);
  }

  function applyCustomAreaPresentation(node, area) {
    node.style.setProperty("--custom-glow-color", area.glowColor || "#ffd35a");
    node.style.setProperty("--custom-glow-size", area.glowSize || "25%");
    node.style.setProperty("--custom-glow-blur", area.glowBlur || "18px");
    node.dataset.effectActive = area.effectType && area.effectType !== "none" ? "true" : "false";
  }

  function defaultShapePoints() {
    return [
      { x: 0, y: 0 },
      { x: 100, y: 0 },
      { x: 100, y: 100 },
      { x: 0, y: 100 }
    ];
  }

  function normalizeShapePoints(points) {
    if (!Array.isArray(points) || points.length !== 4) return defaultShapePoints();
    return points.map((point, index) => {
      const fallback = defaultShapePoints()[index];
      const rawX = Number.parseFloat(point?.x);
      const rawY = Number.parseFloat(point?.y);
      return {
        x: Number.isFinite(rawX) ? rawX : fallback.x,
        y: Number.isFinite(rawY) ? rawY : fallback.y
      };
    });
  }

  function shapePointsToClipPath(points) {
    return `polygon(${points.map((point) => `${point.x}% ${point.y}%`).join(", ")})`;
  }

  function getShapeCenter(points) {
    const total = points.reduce(
      (sum, point) => {
        sum.x += point.x;
        sum.y += point.y;
        return sum;
      },
      { x: 0, y: 0 }
    );

    return {
      x: total.x / points.length,
      y: total.y / points.length
    };
  }

  function normalizeGlowCenter(center, fallbackPoints = null) {
    const fallback = fallbackPoints ? getShapeCenter(fallbackPoints) : { x: 50, y: 50 };
    const rawX = Number.parseFloat(center?.x);
    const rawY = Number.parseFloat(center?.y);
    return {
      x: Number.isFinite(rawX) ? clamp(rawX, 0, 100) : fallback.x,
      y: Number.isFinite(rawY) ? clamp(rawY, 0, 100) : fallback.y
    };
  }

  function applyNodeShape(node, source) {
    const points = normalizeShapePoints(source?.shapePoints);
    node.dataset.shapePoints = JSON.stringify(points);
    const clip = shapePointsToClipPath(points);
    const center = normalizeGlowCenter(source?.glowCenter, points);
    node.dataset.glowCenter = JSON.stringify(center);
    node.style.setProperty("--touch-shape", clip);
    node.style.setProperty("--glow-center-x", `${center.x}%`);
    node.style.setProperty("--glow-center-y", `${center.y}%`);

    const shapeTargets = node.querySelectorAll(".choice__shape, .choice__hit");
    if (shapeTargets.length) {
      shapeTargets.forEach((target) => {
        target.style.clipPath = clip;
        target.style.webkitClipPath = clip;
      });
      node.style.clipPath = "none";
      node.style.webkitClipPath = "none";
      return;
    }

    node.style.clipPath = clip;
    node.style.webkitClipPath = clip;
  }

  function readNodeShape(node) {
    try {
      return normalizeShapePoints(JSON.parse(node.dataset.shapePoints || "null"));
    } catch {
      return defaultShapePoints();
    }
  }

  function readNodeGlowCenter(node) {
    try {
      return normalizeGlowCenter(JSON.parse(node.dataset.glowCenter || "null"), readNodeShape(node));
    } catch {
      return normalizeGlowCenter(null, readNodeShape(node));
    }
  }

  function findSelectedNode() {
    if (!selectedArea) return null;
    return getEditableNodes().find((node) => areaMatches(node, selectedArea)) || null;
  }

  function snapshotNodeRect(node) {
    const sceneRect = sceneEl.getBoundingClientRect();
    const rect = node.getBoundingClientRect();
    return {
      left: percentFromPixels(rect.left - sceneRect.left, sceneRect.width),
      top: percentFromPixels(rect.top - sceneRect.top, sceneRect.height),
      width: percentFromPixels(rect.width, sceneRect.width),
      height: percentFromPixels(rect.height, sceneRect.height),
      right: "auto",
      bottom: "auto",
      borderRadius: getComputedStyle(node).borderRadius,
      transform: "none",
      shapePoints: readNodeShape(node),
      glowCenter: readNodeGlowCenter(node)
    };
  }

  function getAbsoluteShapePoints(node) {
    const sceneRect = sceneEl.getBoundingClientRect();
    const rect = node.getBoundingClientRect();
    const points = readNodeShape(node);
    return points.map((point) => ({
      x: rect.left - sceneRect.left + rect.width * point.x / 100,
      y: rect.top - sceneRect.top + rect.height * point.y / 100
    }));
  }

  function persistNodePolygon(target, absolutePoints) {
    const sceneRect = sceneEl.getBoundingClientRect();
    const minX = Math.min(...absolutePoints.map((point) => point.x));
    const maxX = Math.max(...absolutePoints.map((point) => point.x));
    const minY = Math.min(...absolutePoints.map((point) => point.y));
    const maxY = Math.max(...absolutePoints.map((point) => point.y));
    const width = Math.max(48, maxX - minX);
    const height = Math.max(48, maxY - minY);

    const shapePoints = absolutePoints.map((point) => ({
      x: clamp((point.x - minX) / width * 100, 0, 100),
      y: clamp((point.y - minY) / height * 100, 0, 100)
    }));

    const rect = {
      left: percentFromPixels(minX, sceneRect.width),
      top: percentFromPixels(minY, sceneRect.height),
      width: percentFromPixels(width, sceneRect.width),
      height: percentFromPixels(height, sceneRect.height),
      right: "auto",
      bottom: "auto",
      borderRadius: getComputedStyle(target).borderRadius,
      transform: "none",
      shapePoints,
      glowCenter: readNodeGlowCenter(target)
    };

    if ((target.dataset.editKind || "choice") === "custom") {
      writeCustomArea(currentId, target.dataset.editId || "", rect);
    } else {
      writeStoredArea(currentId, target.dataset.editKey || "", rect);
    }

    Object.assign(target.style, rect);
    applyNodeShape(target, rect);
  }

  function persistNodeShapePoints(target, absolutePoints) {
    const sceneRect = sceneEl.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    const localLeft = rect.left - sceneRect.left;
    const localTop = rect.top - sceneRect.top;
    const width = Math.max(48, rect.width);
    const height = Math.max(48, rect.height);

    const shapePoints = absolutePoints.map((point) => ({
      x: (point.x - localLeft) / width * 100,
      y: (point.y - localTop) / height * 100
    }));

    const patch = {
      shapePoints,
      glowCenter: readNodeGlowCenter(target)
    };

    if ((target.dataset.editKind || "choice") === "custom") {
      const area = getCustomArea(currentId, target.dataset.editId || "");
      if (area) {
        updateCustomArea(currentId, target.dataset.editId || "", patch);
        applyCustomAreaPresentation(target, { ...area, ...patch });
      }
    } else {
      updateAreaRecord(
        {
          kind: "choice",
          sceneId: currentId,
          key: target.dataset.editKey || ""
        },
        patch,
        target
      );
    }

    applyNodeShape(target, patch);
  }

  function moveNodeByPixels(target, dx, dy) {
    const sceneRect = sceneEl.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    const width = Math.max(48, rect.width);
    const height = Math.max(48, rect.height);
    const left = clamp(rect.left - sceneRect.left + dx, 0, Math.max(0, sceneRect.width - width));
    const top = clamp(rect.top - sceneRect.top + dy, 0, Math.max(0, sceneRect.height - height));

    const patch = {
      left: percentFromPixels(left, sceneRect.width),
      top: percentFromPixels(top, sceneRect.height),
      width: percentFromPixels(width, sceneRect.width),
      height: percentFromPixels(height, sceneRect.height),
      right: "auto",
      bottom: "auto",
      shapePoints: readNodeShape(target)
    };

    if ((target.dataset.editKind || "choice") === "custom") {
      const area = getCustomArea(currentId, target.dataset.editId || "");
      if (area) {
        updateCustomArea(currentId, target.dataset.editId || "", patch);
        applyCustomAreaPresentation(target, { ...area, ...patch });
      }
    } else {
      updateAreaRecord(
        {
          kind: "choice",
          sceneId: currentId,
          key: target.dataset.editKey || ""
        },
        patch,
        target
      );
    }

    Object.assign(target.style, patch);
    applyNodeShape(target, patch);
  }

  function updateAreaRecord(descriptor, patch, node = null) {
    if (!descriptor) return;
    if (descriptor.kind === "custom") {
      updateCustomArea(descriptor.sceneId, descriptor.id, patch);
      return;
    }
    const targetNode = node || findSelectedNode();
    const previous = getSavedLayout(descriptor.sceneId, descriptor.key) || (targetNode ? snapshotNodeRect(targetNode) : {});
    savedLayouts[layoutKeyFor(descriptor.sceneId, descriptor.key)] = {
      ...previous,
      ...patch,
      hidden: false
    };
    persistLayouts();
  }

  function getSelectedCustomArea() {
    if (!selectedArea || selectedArea.kind !== "custom") return null;
    return getCustomArea(selectedArea.sceneId, selectedArea.id);
  }

  function syncInspectorControls() {
    const area = getSelectedCustomArea();
    if (!editMode || !area) {
      editInspector.hidden = true;
      clearLightEffects();
      return;
    }

    editInspector.hidden = false;
    editInspectorTitle.textContent = area.label || "Selected Touch Area";
    effectTypeInput.value = area.effectType || "none";
    effectStrengthInput.value = String(Number(area.effectStrength ?? 100));
    effectStrengthValue.textContent = `${effectStrengthInput.value}%`;
    glowColorInput.value = area.glowColor || "#ffd35a";
    effectTriggerInput.value = area.effectTrigger || "hover";
    effectDelayInput.value = String(Number(area.effectDelaySeconds ?? 0));
    if (effectHoldInput && effectHoldValue) {
      effectHoldInput.value = String(Number(area.effectHoldSeconds ?? 0));
      effectHoldValue.textContent = `${Number(effectHoldInput.value).toFixed(1)}s`;
    }
    glowSizeInput.value = String(glowSpreadToSlider(area.glowSize || "25%"));
    glowSizeValue.textContent = `${glowSizeInput.value}%`;
    twinkleLengthInput.value = String(Number(area.twinkleLength ?? 100));
    twinkleLengthValue.textContent = `${twinkleLengthInput.value}%`;
    twinkleLengthField.hidden = (area.effectType || "none") !== "twinkle";
    glowBlurInput.value = String(parsePx(area.glowBlur, 18));
    glowBlurValue.textContent = `${glowBlurInput.value}px`;
    areaNoteInput.value = area.note || "";
    refreshSelectedAreaPreview();
  }

  function hasChoiceAction(sceneId, choiceName, choice) {
    return Boolean(choice?.target);
  }

  function getCustomAreaAction(sceneId, area) {
    if (sceneId === "artistCorner") {
      const centerX = (Number.parseFloat(area.left) || 0) + (Number.parseFloat(area.width) || 0) / 2;
      const centerY = (Number.parseFloat(area.top) || 0) + (Number.parseFloat(area.height) || 0) / 2;
      const label = String(area.label || "").toLowerCase();
      const note = String(area.note || "").toLowerCase();
      const text = `${label} ${note}`;

      if (text.includes("deep") || text.includes("delve") || centerX < 45) {
        return { target: "caveMouth", label: "Dare to Delve Deeper" };
      }
      if (text.includes("about") || (centerX > 78 && centerY < 34)) {
        return { focus: true, label: "About" };
      }
      if (text.includes("blog") || text.includes("book") || text.includes("shelf") || (centerX > 74 && centerY >= 34)) {
        return { focus: true, label: "Blogs" };
      }
      return { focus: true, label: "Artist Corner" };
    }

    if (sceneId === "mountainFoot") {
      const centerX = (Number.parseFloat(area.left) || 0) + (Number.parseFloat(area.width) || 0) / 2;
      const label = String(area.label || "").toLowerCase();
      const note = String(area.note || "").toLowerCase();
      const text = `${label} ${note}`;

      if (text.includes("cave")) {
        return { target: "artistCorner", label: "Cave Link" };
      }
      if (text.includes("peddler") || text.includes("ware") || text.includes("shop")) {
        return { target: "peddlerShop", label: "Peddler Wares" };
      }
      if (area.label === "Visible Button 2") {
        return { target: "artistCorner", label: "Cave Link" };
      }
      if (centerX >= 58) {
        return { target: "artistCorner", label: "Cave Link" };
      }
      return { target: "peddlerShop", label: "Peddler Wares" };
    }
    return null;
  }

  function saveLayoutExport() {
    const payload = {
      exportedAt: new Date().toISOString(),
      project: "Artificer's Cave",
      currentScene: currentId,
      layouts: savedLayouts
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    link.href = url;
    link.download = `artificers-cave-layout-${stamp}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setStatus(`Layout saved for ${scenes[currentId].title}. A JSON file was downloaded.`);
  }

  function classifyArtistCornerArea(area) {
    const left = Number.parseFloat(area.left) || 0;
    const top = Number.parseFloat(area.top) || 0;
    const width = Number.parseFloat(area.width) || 0;
    const height = Number.parseFloat(area.height) || 0;
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    if (centerX < 45) return "deeper";
    if (centerX > 78 && centerY < 34) return "about";
    if (centerX > 74 && centerY >= 34) return "blog";
    return "artists";
  }

  function normalizeArtistCornerCustomAreas() {
    const areas = getSceneCustomAreas("artistCorner");
    if (!areas.length) return;

    const labels = {
      deeper: "Dare to Delve Deeper",
      artists: "Artist Corner",
      about: "About",
      blog: "Blogs"
    };

    let changed = false;
    const updated = areas.map((area) => {
      const key = classifyArtistCornerArea(area);
      const label = labels[key];
      if (area.label !== label) {
        changed = true;
        return { ...area, label };
      }
      return area;
    });

    if (changed) setSceneCustomAreas("artistCorner", updated);
  }

  function getEditableNode(target) {
    return target.closest(".choice, .hotspot, .nav");
  }

  function getEditableNodes() {
    return Array.from(sceneEl.querySelectorAll(".choice, .hotspot, .nav"));
  }

  function getAreaDescriptor(node) {
    return {
      sceneId: currentId,
      kind: node.dataset.editKind || "choice",
      key: node.dataset.editKey || "",
      id: node.dataset.editId || ""
    };
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function percentFromPixels(value, total) {
    if (!total) return "0%";
    return `${(value / total) * 100}%`;
  }

  function persistNodeRect(target, rectPx) {
    const sceneRect = sceneEl.getBoundingClientRect();
    const rect = {
      left: percentFromPixels(rectPx.left, sceneRect.width),
      top: percentFromPixels(rectPx.top, sceneRect.height),
      width: percentFromPixels(rectPx.width, sceneRect.width),
      height: percentFromPixels(rectPx.height, sceneRect.height),
      right: "auto",
      bottom: "auto",
      borderRadius: getComputedStyle(target).borderRadius,
      transform: "none",
      shapePoints: readNodeShape(target),
      glowCenter: readNodeGlowCenter(target)
    };

    if ((target.dataset.editKind || "choice") === "custom") {
      writeCustomArea(currentId, target.dataset.editId || "", rect);
    } else {
      writeStoredArea(currentId, target.dataset.editKey || "", rect);
    }

    Object.assign(target.style, rect);
  }

  function clearInteractables() {
    editInteractables.forEach((interactable) => interactable.unset());
    editInteractables = [];
  }

  function areaMatches(node, descriptor) {
    if (!descriptor) return false;
    return (
      (node.dataset.editKind || "choice") === descriptor.kind &&
      (node.dataset.editKey || "") === descriptor.key &&
      (node.dataset.editId || "") === descriptor.id
    );
  }

  function clearSelection() {
    selectedArea = null;
    cornerDragState = null;
    centerDragState = null;
    sceneEl.querySelectorAll(".is-selected-edit-area").forEach((node) => {
      node.classList.remove("is-selected-edit-area");
    });
    cornerEditor.hidden = true;
    syncInspectorControls();
    clearLightEffects();
    setStatus("Select an area, move it from the blue center point, or pull each corner pin into shape.");
  }

  function selectArea(node) {
    clearSelection();
    selectedArea = getAreaDescriptor(node);
    node.classList.add("is-selected-edit-area");
    if (selectedArea.kind !== "custom") {
      editInspector.hidden = true;
      updateCornerEditor();
      refreshSelectedAreaPreview();
      setStatus(`${node.getAttribute("aria-label")} selected. Built-in areas can be moved and reshaped, but the style controls are for custom buttons.`);
      return;
    }
    syncInspectorControls();
    updateCornerEditor();
    setStatus(`${node.getAttribute("aria-label")} selected. Drag to move, resize the box, or shape it by pulling each corner.`);
  }

  function restoreSelection() {
    if (!selectedArea) return;
    const match = getEditableNodes().find((node) => areaMatches(node, selectedArea));
    if (match) {
      match.classList.add("is-selected-edit-area");
      syncInspectorControls();
      updateCornerEditor();
      refreshSelectedAreaPreview();
      setStatus(`${match.getAttribute("aria-label")} selected. Drag to move, resize the box, or shape it by pulling each corner.`);
      return;
    }
    clearSelection();
  }

  function updateCornerEditor() {
    if (!editMode || !selectedArea) {
      cornerEditor.hidden = true;
      return;
    }

    const node = findSelectedNode();
    if (!node || node.hidden) {
      cornerEditor.hidden = true;
      return;
    }

    const sceneRect = sceneEl.getBoundingClientRect();
    const rect = node.getBoundingClientRect();
    const points = readNodeShape(node);
    const handles = Array.from(cornerEditor.querySelectorAll(".corner-editor__handle"));

    handles.filter((handle) => !handle.dataset.cornerCenter).forEach((handle, index) => {
      const point = points[index];
      const left = rect.left - sceneRect.left + rect.width * point.x / 100;
      const top = rect.top - sceneRect.top + rect.height * point.y / 100;
      handle.style.left = `${left}px`;
      handle.style.top = `${top}px`;
    });

    const centerHandle = cornerEditor.querySelector("[data-corner-center='move']");
    if (centerHandle) {
      const center = readNodeGlowCenter(node);
      const left = rect.left - sceneRect.left + rect.width * center.x / 100;
      const top = rect.top - sceneRect.top + rect.height * center.y / 100;
      centerHandle.style.left = `${left}px`;
      centerHandle.style.top = `${top}px`;
    }

    cornerEditor.hidden = false;
  }

  function writeStoredArea(sceneId, key, rect) {
    const previous = getSavedLayout(sceneId, key) || {};
    savedLayouts[layoutKeyFor(sceneId, key)] = { ...previous, ...rect, hidden: false };
    persistLayouts();
  }

  function writeCustomArea(sceneId, id, rect) {
    const areas = getSceneCustomAreas(sceneId).map((area) => area.id === id ? { ...area, ...rect } : area);
    setSceneCustomAreas(sceneId, areas);
  }

  function removeSelectedArea() {
    if (!selectedArea || selectedArea.sceneId !== currentId) return;
    if (selectedArea.kind === "custom") {
      const areas = getSceneCustomAreas(currentId).filter((area) => area.id !== selectedArea.id);
      setSceneCustomAreas(currentId, areas);
    } else {
      const previous = getSavedLayout(currentId, selectedArea.key) || {};
      savedLayouts[layoutKeyFor(currentId, selectedArea.key)] = { ...previous, hidden: true };
      persistLayouts();
    }
    clearSelection();
    renderScene(currentId);
  }

  function resetSceneAreas(sceneId) {
    Object.keys(savedLayouts).forEach((key) => {
      if (key.startsWith(`${sceneId}:`)) delete savedLayouts[key];
    });
    persistLayouts();
    clearSelection();
    renderScene(sceneId);
  }

  function addCustomArea(sceneId, options = {}) {
    const visible = Boolean(options.visible);
    const count = getSceneCustomAreas(sceneId).length + 1;
    const area = {
      id: `custom-${Date.now()}`,
      label: visible ? `Visible Button ${count}` : `New Area ${count}`,
      left: "40%",
      top: "36%",
      width: "18%",
      height: "18%",
      borderRadius: visible ? "999px" : "12px",
      effectType: "none",
      effectStrength: 100,
      glowColor: "#ffd35a",
      effectTrigger: "hover",
      effectDelaySeconds: 0,
      effectHoldSeconds: 0,
      glowSize: "25%",
      twinkleLength: 100,
      glowBlur: "18px",
      note: "",
      visible,
      glowCenter: { x: 50, y: 50 }
    };
    setSceneCustomAreas(sceneId, [...getSceneCustomAreas(sceneId), area]);
    selectedArea = { sceneId, kind: "custom", key: area.label, id: area.id };
    renderScene(sceneId);
  }

  function getDragMode(target, event) {
    const rect = target.getBoundingClientRect();
    const edge = 22;
    const nearLeft = event.clientX <= rect.left + edge;
    const nearRight = event.clientX >= rect.right - edge;
    const nearTop = event.clientY <= rect.top + edge;
    const nearBottom = event.clientY >= rect.bottom - edge;
    return nearLeft || nearRight || nearTop || nearBottom ? "resize" : "move";
  }

  function updateEditUi() {
    const showPanel = editMode && isEditableScene();
    editPanel.hidden = !showPanel;
    editToggle.classList.toggle("is-active", editMode);
    editToggle.textContent = editMode ? "Touch Areas" : "Edit";
    if (!showPanel) {
      clearSelection();
      editInspector.hidden = true;
      return;
    }
    if (!selectedArea) {
      editInspector.hidden = true;
      cornerEditor.hidden = true;
      setStatus(`Editing ${scenes[currentId].title}. Use the blue center point to move the selected area, and pull the corner pins to shape it.`);
    }
    applyEditPanelState();
  }

  function wireInteractEditor() {
    clearInteractables();
    if (!interactLib) return;

    getEditableNodes().forEach((node) => {
      const interactable = interactLib(node)
        .draggable({
          inertia: false,
          listeners: {
            start(event) {
              if (!editMode || event.target.hidden) {
                event.interaction.stop();
                return;
              }
              selectArea(event.target);
            },
            move(event) {
              if (!editMode || event.target.hidden) return;
              const target = event.target;
              const sceneRect = sceneEl.getBoundingClientRect();
              const box = target.getBoundingClientRect();
              const left = clamp(box.left - sceneRect.left + event.dx, 0, sceneRect.width - box.width);
              const top = clamp(box.top - sceneRect.top + event.dy, 0, sceneRect.height - box.height);
              persistNodeRect(target, {
                left,
                top,
                width: box.width,
                height: box.height
              });
              updateCornerEditor();
            }
          }
        });

      editInteractables.push(interactable);
    });
  }

  function renderScene(id) {
    const scene = scenes[id];
    currentId = id;
    normalizeArtistCornerCustomAreas();
    painting.style.setProperty("--scene-image", `url("${scene.image}")`);
    caveFrame.style.setProperty("--scene-image", `url("${scene.image}")`);
    sceneEl.dataset.scene = id;
    sceneEl.dataset.view = scene.view;
    sceneEl.dataset.editMode = String(editMode);
    clearLocalSceneFocus();
    sceneEl.removeAttribute("data-choice-focus");
    sceneLabel.textContent = scene.title;
    pointerPrimed = false;
    clearLightEffects();

    navButtons.forEach((button) => {
      const hasAction = Boolean(scene.exits?.[button.dataset.dir]);
      button.hidden = !hasAction;
      button.dataset.editName = button.dataset.dir;
      button.dataset.editKey = `nav-${button.dataset.dir}`;
      button.dataset.editKind = "nav";
      button.dataset.hasAction = "true";
      button.removeAttribute("aria-disabled");
      button.classList.remove("is-no-action");
      if (hasAction) applySavedLayout(button, id, button.dataset.editKey);
    });

    const choiceNodes = [];
    Object.entries(scene.choices || {}).forEach(([name, choice]) => {
      const hasAction = hasChoiceAction(id, name, choice);
      if (!hasAction) return;
      const button = document.createElement("button");
      button.type = "button";
      const isMountainFoot = id === "mountainFoot" && (name === "shop" || name === "cave");
      button.className = isMountainFoot ? `choice choice--mountain-${name}` : `choice choice--${name}`;
      button.dataset.choice = name;
      button.dataset.editName = name;
      button.dataset.editKey = isMountainFoot ? `mountain-${name}` : name;
      button.dataset.editKind = "choice";
      button.dataset.hasAction = "true";
      button.setAttribute("aria-label", choice.label || name);
      button.textContent = isMountainFoot ? "" : (choice.label || name);
      applySavedLayout(button, id, button.dataset.editKey);
      wireLightInteractions(button);
      button.addEventListener("click", () => {
        if (editMode) return;
        if (choice.target) {
          fadeTo(choice.target);
          return;
        }
        if (id === "artistCorner") triggerLocalSceneZoom(button);
      });
      choiceNodes.push(button);
    });

    if (isEditableScene(id)) {
      getSceneCustomAreas(id).forEach((area) => {
        const action = getCustomAreaAction(id, area);
        const button = document.createElement("div");
        if (editMode) {
          button.className = area.visible
            ? "choice choice--custom-guide choice--custom-guide-visible"
            : "choice choice--custom-guide";
          const label = document.createElement("span");
          label.className = "choice__edit-label";
          label.textContent = action?.label || area.label;
          label.setAttribute("aria-hidden", "true");
          const shape = document.createElement("span");
          shape.className = "choice__shape";
          shape.setAttribute("aria-hidden", "true");
          button.appendChild(label);
          button.appendChild(shape);
          wireLightInteractions(button);
        } else {
          button.className = area.visible ? "choice--custom-live-host" : "choice--custom-live-hidden";
          const hit = document.createElement("button");
          hit.type = "button";
          hit.className = "choice__hit";
          hit.setAttribute("aria-label", action?.label || area.label);
          hit.addEventListener("click", () => {
            if (action?.target) {
              fadeTo(action.target);
              return;
            }
            if (action?.focus) triggerLocalSceneZoom(button);
          });
          button.append(hit);
          wireLightInteractions(button, hit);
        }
        button.dataset.editName = area.label;
        button.dataset.editKey = area.label;
        button.dataset.editKind = "custom";
        button.dataset.editId = area.id;
        button.dataset.hasAction = "true";
        button.setAttribute("aria-label", action?.label || area.label);
        button.style.left = area.left;
        button.style.top = area.top;
        button.style.width = area.width;
        button.style.height = area.height;
        applyCustomAreaPresentation(button, area);
        applyNodeShape(button, area);
        choiceNodes.push(button);
      });
    }

    choiceLayer.replaceChildren(...choiceNodes);

    eventLayer.replaceChildren();
    const itemNodes = [];
    if (scene.items?.length) {
      const items = [...scene.items];
      if (items.some((item) => item.date)) {
        items.sort((a, b) => {
          const aTime = new Date(`${a.date || "1970-01-01"}T00:00:00`).getTime();
          const bTime = new Date(`${b.date || "1970-01-01"}T00:00:00`).getTime();
          return bTime - aTime;
        });
      }
      items.forEach((item) => {
        const node = document.createElement("button");
        node.type = "button";
        const rarity = stockRarity(item);
        node.className = `scene-item scene-item--${rarity}`;
        node.dataset.rarity = rarity;
        const itemMeta = item.date ? formatBlogDate(item.date) : `${item.stock} left`;
        node.setAttribute("aria-label", `${item.name}, ${itemMeta}`);
        node.innerHTML = `
          <div class="scene-item__image" aria-hidden="true" style="background-image:url('${item.image || scene.image}')"></div>
          <strong>${item.name}</strong>
          <span class="scene-item__meta">${item.date ? formatBlogDate(item.date) : `${item.stock} left`}</span>
          <p>${item.note}</p>
        `;
        const externalUrl = item.url || item.href || "";
        if (externalUrl) {
          node.classList.add("scene-item--link");
          node.title = "Open webpage";
          node.addEventListener("click", () => {
            if (editMode) return;
            const opened = window.open(externalUrl, "_blank", "noopener,noreferrer");
            if (!opened) window.location.href = externalUrl;
          });
        }
        if (item.target) {
          node.addEventListener("click", () => {
            if (editMode) return;
            fadeTo(item.target);
          });
        }
        itemNodes.push(node);
      });
    }
    sceneItems.replaceChildren(...itemNodes);

    wireInteractEditor();
    restoreSelection();
    updateEditUi();
    scheduleEvent(1200);
  }

  function fadeTo(next) {
    clearLocalSceneFocus();
    if (!gsapLib) {
      sceneEl.classList.add("is-fading");
      window.setTimeout(() => {
        renderScene(next);
        sceneEl.classList.remove("is-fading");
      }, 520);
      return;
    }

    gsapLib.killTweensOf(sceneEl);
    gsapLib.to(sceneEl, {
      opacity: 0.16,
      filter: "blur(3px) saturate(.8)",
      duration: 0.38,
      ease: "power2.inOut",
      onComplete: () => {
        renderScene(next);
        gsapLib.fromTo(
          sceneEl,
          { opacity: 0.16, filter: "blur(3px) saturate(.8)" },
          {
            opacity: 1,
            filter: "blur(0px) saturate(1)",
            duration: 0.62,
            ease: "power2.out",
            clearProps: "opacity,filter"
          }
        );
      }
    });
  }

  function scheduleEvent(delay) {
    if (!ambientEventsEnabled) {
      window.clearTimeout(eventTimer);
      return;
    }
    window.clearTimeout(eventTimer);
    eventTimer = window.setTimeout(spawnEvent, delay);
  }

  function spawnEvent() {
    if (!ambientEventsEnabled) return;
    const scene = scenes[currentId];
    if (!scene.events?.length) return;
    const eventName = choose(scene.events);
    const mark = document.createElement("span");
    mark.className = eventClasses[eventName] || "event-glow";
    if (["leaves", "stoneDust"].includes(eventName)) {
      mark.style.left = `${24 + Math.random() * 50}%`;
      mark.style.top = `${28 + Math.random() * 46}%`;
    }
    eventLayer.appendChild(mark);
    window.setTimeout(() => mark.remove(), eventName === "ravens" ? 12500 : 6200);
    scheduleEvent(5400 + Math.random() * 7600);
  }

  navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const next = scenes[currentId].exits?.[button.dataset.dir];
      if (next) fadeTo(next);
    });
  });

  editToggle.addEventListener("click", () => {
    editMode = !editMode;
    sceneEl.dataset.editMode = String(editMode);
    updateEditUi();
    renderScene(currentId);
  });

  editPanelCollapse.addEventListener("click", (event) => {
    event.stopPropagation();
    panelCollapsed = !panelCollapsed;
    applyEditPanelState();
  });

  editPanelHandle.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) return;
    const rect = editPanel.getBoundingClientRect();
    panelDragState = {
      pointerId: event.pointerId,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top
    };
    editPanelHandle.setPointerCapture?.(event.pointerId);
  });

  saveLayoutButton.addEventListener("click", () => {
    if (editMode && isEditableScene()) saveLayoutExport();
  });

  addAreaButton.addEventListener("click", () => {
    if (editMode && isEditableScene()) addCustomArea(currentId, { visible: false });
  });

  addVisibleAreaButton.addEventListener("click", () => {
    if (editMode && isEditableScene()) addCustomArea(currentId, { visible: true });
  });

  removeAreaButton.addEventListener("click", () => {
    if (editMode && isEditableScene()) removeSelectedArea();
  });

  resetSceneButton.addEventListener("click", () => {
    if (editMode && isEditableScene()) resetSceneAreas(currentId);
  });

  glowColorInput.addEventListener("input", () => {
    const area = getSelectedCustomArea();
    if (!area) return;
    updateCustomArea(currentId, area.id, { glowColor: glowColorInput.value });
    const node = getEditableNodes().find((item) => areaMatches(item, selectedArea));
    if (node) node.style.setProperty("--custom-glow-color", glowColorInput.value);
    refreshSelectedAreaPreview();
  });

  effectTypeInput.addEventListener("input", () => {
    const area = getSelectedCustomArea();
    if (!area) return;
    updateCustomArea(currentId, area.id, { effectType: effectTypeInput.value });
    twinkleLengthField.hidden = effectTypeInput.value !== "twinkle";
    refreshSelectedAreaPreview();
  });

  effectStrengthInput.addEventListener("input", () => {
    const area = getSelectedCustomArea();
    if (!area) return;
    effectStrengthValue.textContent = `${effectStrengthInput.value}%`;
    updateCustomArea(currentId, area.id, { effectStrength: Number(effectStrengthInput.value) });
    refreshSelectedAreaPreview();
  });

  effectTriggerInput.addEventListener("input", () => {
    const area = getSelectedCustomArea();
    if (!area) return;
    updateCustomArea(currentId, area.id, { effectTrigger: effectTriggerInput.value });
    refreshSelectedAreaPreview();
  });

  effectDelayInput.addEventListener("input", () => {
    const area = getSelectedCustomArea();
    if (!area) return;
    updateCustomArea(currentId, area.id, { effectDelaySeconds: Number(effectDelayInput.value) });
    refreshSelectedAreaPreview();
  });

  effectHoldInput?.addEventListener("input", () => {
    const area = getSelectedCustomArea();
    if (!area) return;
    effectHoldValue.textContent = `${Number(effectHoldInput.value).toFixed(1)}s`;
    updateCustomArea(currentId, area.id, { effectHoldSeconds: Number(effectHoldInput.value) });
    refreshSelectedAreaPreview();
  });

  glowSizeInput.addEventListener("input", () => {
    const area = getSelectedCustomArea();
    if (!area) return;
    const glowSize = sliderToGlowSpread(glowSizeInput.value);
    glowSizeValue.textContent = `${glowSizeInput.value}%`;
    updateCustomArea(currentId, area.id, { glowSize });
    const node = getEditableNodes().find((item) => areaMatches(item, selectedArea));
    if (node) node.style.setProperty("--custom-glow-size", glowSize);
    refreshSelectedAreaPreview();
  });

  twinkleLengthInput.addEventListener("input", () => {
    const area = getSelectedCustomArea();
    if (!area) return;
    twinkleLengthValue.textContent = `${twinkleLengthInput.value}%`;
    updateCustomArea(currentId, area.id, { twinkleLength: Number(twinkleLengthInput.value) });
    refreshSelectedAreaPreview();
  });

  glowBlurInput.addEventListener("input", () => {
    const area = getSelectedCustomArea();
    if (!area) return;
    const glowBlur = `${glowBlurInput.value}px`;
    glowBlurValue.textContent = glowBlur;
    updateCustomArea(currentId, area.id, { glowBlur });
    const node = getEditableNodes().find((item) => areaMatches(item, selectedArea));
    if (node) node.style.setProperty("--custom-glow-blur", glowBlur);
    refreshSelectedAreaPreview();
  });

  areaNoteInput.addEventListener("input", () => {
    const area = getSelectedCustomArea();
    if (!area) return;
    updateCustomArea(currentId, area.id, { note: areaNoteInput.value });
  });

  sceneEl.addEventListener("pointerdown", (event) => {
    if (!editMode || !isEditableScene()) return;
    const target = getEditableNode(event.target);
    if (!target || target.hidden) return;
    const key = target.dataset.editName;
    if (!key) return;
    if (interactLib) {
      selectArea(target);
      return;
    }
    event.preventDefault();
    target.setPointerCapture?.(event.pointerId);
    selectArea(target);
    const sceneRect = sceneEl.getBoundingClientRect();
    const box = target.getBoundingClientRect();
    dragState = {
      target,
      key,
      id: target.dataset.editId || "",
      kind: target.dataset.editKind || "choice",
      sceneId: currentId,
      mode: getDragMode(target, event),
      pointerId: event.pointerId,
      sceneRect,
      startRect: box,
      startX: event.clientX,
      startY: event.clientY
    };
  });

  sceneEl.addEventListener("pointermove", () => {
    pointerPrimed = true;
  }, { passive: true });

  window.addEventListener("pointermove", (event) => {
    if (interactLib) return;
    if (!editMode || !dragState) return;
    if (event.pointerId !== dragState.pointerId) return;

    const dxPercent = (event.clientX - dragState.startX) / dragState.sceneRect.width * 100;
    const dyPercent = (event.clientY - dragState.startY) / dragState.sceneRect.height * 100;
    const startLeft = (dragState.startRect.left - dragState.sceneRect.left) / dragState.sceneRect.width * 100;
    const startTop = (dragState.startRect.top - dragState.sceneRect.top) / dragState.sceneRect.height * 100;
    const startWidth = dragState.startRect.width / dragState.sceneRect.width * 100;
    const startHeight = dragState.startRect.height / dragState.sceneRect.height * 100;

    let left = startLeft;
    let top = startTop;
    let width = startWidth;
    let height = startHeight;

    if (dragState.mode === "move") {
      left = Math.max(0, Math.min(100 - startWidth, startLeft + dxPercent));
      top = Math.max(0, Math.min(100 - startHeight, startTop + dyPercent));
    } else {
      width = Math.max(6, Math.min(100 - startLeft, startWidth + dxPercent));
      height = Math.max(6, Math.min(100 - startTop, startHeight + dyPercent));
    }

    const rect = {
      left: `${left}%`,
      top: `${top}%`,
      width: `${width}%`,
      height: `${height}%`,
      borderRadius: getComputedStyle(dragState.target).borderRadius,
      transform: "none"
    };

    if (dragState.kind === "custom") {
      writeCustomArea(dragState.sceneId, dragState.id, rect);
      Object.assign(dragState.target.style, rect);
    } else {
      writeStoredArea(dragState.sceneId, dragState.key, rect);
      applySavedLayout(dragState.target, dragState.sceneId, dragState.key, rect);
    }
    updateCornerEditor();
  });

  window.addEventListener("pointerup", () => {
    if (interactLib) return;
    dragState = null;
  });

  cornerEditor.addEventListener("pointerdown", (event) => {
    const handle = event.target.closest(".corner-editor__handle");
    if (!handle || !editMode || !selectedArea) return;

    const node = findSelectedNode();
    if (!node) return;

    event.preventDefault();
    event.stopPropagation();

    if (handle.dataset.cornerCenter === "move") {
      const sceneRect = sceneEl.getBoundingClientRect();
      const rect = node.getBoundingClientRect();
      const glowCenter = readNodeGlowCenter(node);
      centerDragState = {
        pointerId: event.pointerId,
        node,
        bounds: {
          left: rect.left - sceneRect.left,
          top: rect.top - sceneRect.top,
          width: rect.width,
          height: rect.height
        },
        startGlowCenter: glowCenter
      };
      handle.setPointerCapture?.(event.pointerId);
      return;
    }

    cornerDragState = {
      pointerId: event.pointerId,
      index: Number.parseInt(handle.dataset.corner || "0", 10),
      node,
      points: getAbsoluteShapePoints(node)
    };
    handle.setPointerCapture?.(event.pointerId);
  });

  window.addEventListener("pointermove", (event) => {
    if (panelDragState && event.pointerId === panelDragState.pointerId) {
      const sceneRect = sceneEl.getBoundingClientRect();
      const panelRect = editPanel.getBoundingClientRect();
      const left = clamp(event.clientX - sceneRect.left - panelDragState.offsetX, 0, Math.max(0, sceneRect.width - panelRect.width));
      const top = clamp(event.clientY - sceneRect.top - panelDragState.offsetY, 0, Math.max(0, sceneRect.height - panelRect.height));
      editPanel.style.left = `${left}px`;
      editPanel.style.top = `${top}px`;
      editPanel.style.bottom = "auto";
      return;
    }

    if (centerDragState && event.pointerId === centerDragState.pointerId) {
      const sceneRect = sceneEl.getBoundingClientRect();
      const localX = event.clientX - sceneRect.left - centerDragState.bounds.left;
      const localY = event.clientY - sceneRect.top - centerDragState.bounds.top;
      const glowCenter = {
        x: clamp(localX / Math.max(1, centerDragState.bounds.width) * 100, 0, 100),
        y: clamp(localY / Math.max(1, centerDragState.bounds.height) * 100, 0, 100)
      };
      const patch = { glowCenter };
      if ((centerDragState.node.dataset.editKind || "choice") === "custom") {
        const area = getCustomArea(currentId, centerDragState.node.dataset.editId || "");
        if (area) {
          updateCustomArea(currentId, centerDragState.node.dataset.editId || "", patch);
          applyCustomAreaPresentation(centerDragState.node, { ...area, ...patch });
        }
      } else {
        updateAreaRecord(
          {
            kind: centerDragState.node.dataset.editKind || "choice",
            sceneId: currentId,
            key: centerDragState.node.dataset.editKey || "",
            id: centerDragState.node.dataset.editId || ""
          },
          patch,
          centerDragState.node
        );
      }
      centerDragState.node.dataset.glowCenter = JSON.stringify(glowCenter);
      centerDragState.node.style.setProperty("--glow-center-x", `${glowCenter.x}%`);
      centerDragState.node.style.setProperty("--glow-center-y", `${glowCenter.y}%`);
      refreshSelectedAreaPreview();
      updateCornerEditor();
      return;
    }

    if (!cornerDragState || event.pointerId !== cornerDragState.pointerId) return;

    const node = cornerDragState.node || findSelectedNode();
    if (!node) return;

    const sceneRect = sceneEl.getBoundingClientRect();
    const x = clamp(event.clientX - sceneRect.left, -sceneRect.width, sceneRect.width * 2);
    const y = clamp(event.clientY - sceneRect.top, -sceneRect.height, sceneRect.height * 2);
    const points = cornerDragState.points.map((point) => ({ ...point }));
    points[cornerDragState.index] = { x, y };
    cornerDragState.points = points;

    persistNodeShapePoints(node, points);
    updateCornerEditor();
  });

  window.addEventListener("pointerup", (event) => {
    if (panelDragState && event.pointerId === panelDragState.pointerId) {
      panelDragState = null;
    }
  });

  window.addEventListener("pointerup", (event) => {
    if (centerDragState && event.pointerId === centerDragState.pointerId) {
      centerDragState = null;
    }
  });

  window.addEventListener("pointerup", (event) => {
    if (!cornerDragState || event.pointerId !== cornerDragState.pointerId) return;
    cornerDragState = null;
  });

  window.addEventListener("resize", () => {
    updateCornerEditor();
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      dragState = null;
      clearSelection();
    }
  });

  window.addEventListener("keydown", (event) => {
    const keys = { ArrowUp: "forward", ArrowDown: "back", ArrowLeft: "left", ArrowRight: "right" };
    const next = scenes[currentId].exits?.[keys[event.key]];
    if (next && !editMode) fadeTo(next);
  });

  renderScene(currentId);
})();
