(function () {
  const scenes = window.ARTIFICERS_CAVE_SCENES;
  const sceneEl = document.getElementById("scene");
  const painting = document.getElementById("painting");
  const caveFrame = document.getElementById("caveFrame");
  const eventLayer = document.getElementById("eventLayer");
  const whisper = document.getElementById("whisper");
  const notes = document.getElementById("notes");
  const sceneText = document.getElementById("sceneText");
  const navButtons = Array.from(document.querySelectorAll("[data-dir]"));
  const secretButtons = Array.from(document.querySelectorAll("[data-secret]"));
  const choiceButtons = Array.from(document.querySelectorAll("[data-choice]"));

  let currentId = "entrance";
  let whisperTimer = 0;
  let eventTimer = 0;

  const eventClasses = {
    ravens: "event-raven",
    glowMotes: "event-glow",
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

  const eventWhispers = {
    distantChime: "A thin tone crosses the air, too deliberate to be wind.",
    leaves: "Leaves turn over one by one though the air has gone still.",
    scrollRustle: "Paper shifts under a stone weight.",
    stoneDust: "A pinch of dust loosens from an old cut in the wall."
  };

  function choose(items) {
    return items[Math.floor(Math.random() * items.length)];
  }

  function showWhisper(text) {
    window.clearTimeout(whisperTimer);
    whisper.textContent = text;
    whisper.classList.add("is-visible");
    whisper.setAttribute("aria-hidden", "false");
    whisperTimer = window.setTimeout(() => {
      whisper.classList.remove("is-visible");
      whisper.setAttribute("aria-hidden", "true");
    }, 4300);
  }

  function renderScene(id) {
    const scene = scenes[id];
    currentId = id;
    painting.style.setProperty("--scene-image", `url("${scene.image}")`);
    caveFrame.style.setProperty("--scene-image", `url("${scene.image}")`);
    sceneEl.dataset.scene = id;
    sceneEl.dataset.view = scene.view;
    sceneText.textContent = scene.mood;

    navButtons.forEach((button) => {
      button.hidden = !scene.exits?.[button.dataset.dir];
    });
    secretButtons.forEach((button) => {
      button.hidden = !scene.secrets?.[button.dataset.secret];
    });
    choiceButtons.forEach((button) => {
      button.hidden = !scene.choices?.[button.dataset.choice];
    });

    eventLayer.replaceChildren();
    showWhisper(scene.mood);
    scheduleEvent(1200);
  }

  function fadeTo(next) {
    sceneEl.classList.add("is-fading");
    window.setTimeout(() => {
      renderScene(next);
      sceneEl.classList.remove("is-fading");
    }, 520);
  }

  function scheduleEvent(delay) {
    window.clearTimeout(eventTimer);
    eventTimer = window.setTimeout(spawnEvent, delay);
  }

  function spawnEvent() {
    const scene = scenes[currentId];
    if (!scene.events?.length) return;
    const eventName = choose(scene.events);
    const mark = document.createElement("span");
    mark.className = eventClasses[eventName] || "event-glow";
    if (["glowMotes", "leaves", "stoneDust"].includes(eventName)) {
      mark.style.left = `${24 + Math.random() * 50}%`;
      mark.style.top = `${28 + Math.random() * 46}%`;
    }
    eventLayer.appendChild(mark);
    window.setTimeout(() => mark.remove(), eventName === "ravens" ? 12500 : 6200);
    if (eventWhispers[eventName] && Math.random() > 0.55) showWhisper(eventWhispers[eventName]);
    scheduleEvent(5400 + Math.random() * 7600);
  }

  navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const next = scenes[currentId].exits?.[button.dataset.dir];
      if (next) fadeTo(next);
    });
  });

  secretButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const secret = scenes[currentId].secrets?.[button.dataset.secret];
      if (secret) showWhisper(secret);
    });
  });

  choiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const choice = scenes[currentId].choices?.[button.dataset.choice];
      if (!choice) return;
      if (choice.target) fadeTo(choice.target);
      else showWhisper(choice.text);
    });
  });

  document.getElementById("sigil").addEventListener("click", () => {
    const isOpen = notes.classList.toggle("is-open");
    notes.setAttribute("aria-hidden", String(!isOpen));
  });

  window.addEventListener("keydown", (event) => {
    const keys = { ArrowUp: "forward", ArrowDown: "back", ArrowLeft: "left", ArrowRight: "right" };
    const next = scenes[currentId].exits?.[keys[event.key]];
    if (next) fadeTo(next);
  });

  renderScene(currentId);
})();
