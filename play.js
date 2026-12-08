/* The toolbar: guided tour, night mode, stickers and the bug hunt.
   You don't need to edit this file. */
(function () {
  "use strict";

  const data = window.PORTFOLIO;
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const dock = $(".dock");
  const tray = $(".tray");
  const tourBar = $(".tour-bar");
  const huntBar = $(".hunt-bar");

  // Remembering things in the visitor's own browser
  function recall(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value === null ? fallback : value;
    } catch (error) { return fallback; }
  }
  function remember(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (error) { /* private window */ }
  }

  function closeTray() {
    tray.hidden = true;
    $(".tool-stickers").setAttribute("aria-expanded", "false");
  }

  /* ---------- Night mode ---------- */
  const nightButton = $(".tool-night");
  function setNight(on) {
    document.body.classList.toggle("night", on);
    nightButton.setAttribute("aria-pressed", String(on));
    nightButton.querySelector("i").textContent = on ? "☀" : "☾";
    nightButton.querySelector("span").textContent = on ? "Day" : "Night";
  }
  nightButton.addEventListener("click", () => {
    const on = !document.body.classList.contains("night");
    setNight(on);
    remember("portfolio-night", on);
  });
  setNight(recall("portfolio-night", false));

  /* ---------- Guided tour ---------- */
  const cards = $$(".card");
  let step = -1;

  function showStep(n) {
    step = n;
    cards.forEach((card, i) => card.classList.toggle("spot", i === n));
    tourBar.querySelector("p").textContent = data.tour[n] || "";
    tourBar.querySelector("small").textContent = (n + 1) + " of " + cards.length;
    tourBar.querySelector(".tour-back").disabled = n === 0;
    tourBar.querySelector(".tour-next").textContent = n === cards.length - 1 ? "Finish" : "Next";
    cards[n].scrollIntoView({ behavior: calm ? "auto" : "smooth", block: cards[n].offsetHeight > window.innerHeight * 0.55 ? "start" : "center" });
  }
  function startTour() {
    closeTray();
    dock.hidden = true;
    tourBar.hidden = false;
    document.body.classList.add("touring");
    showStep(0);
    tourBar.querySelector(".tour-next").focus({ preventScroll: true });
  }
  function endTour() {
    step = -1;
    dock.hidden = false;
    tourBar.hidden = true;
    document.body.classList.remove("touring");
    cards.forEach((card) => card.classList.remove("spot"));
  }
  $(".tool-tour").addEventListener("click", startTour);
  tourBar.querySelector(".tour-next").addEventListener("click", () => {
    if (step === cards.length - 1) endTour();
    else showStep(step + 1);
  });
  tourBar.querySelector(".tour-back").addEventListener("click", () => showStep(Math.max(0, step - 1)));
  tourBar.querySelector(".tour-end").addEventListener("click", endTour);

  /* ---------- Stickers ---------- */
  const art = {
    heart: '<path d="M32 55C6 38 5 22 13 14C21 7 29 12 32 19C35 12 43 7 51 14C59 22 58 38 32 55Z" fill="#ff6f9c"/>',
    star: '<path d="M32 6L40 23L58 25L45 38L48 57L32 48L16 57L19 38L6 25L24 23Z" fill="#ffd35c"/>',
    spark: '<path d="M32 4C35 22 42 29 60 32C42 35 35 42 32 60C29 42 22 35 4 32C22 29 29 22 32 4Z" fill="#1553a8"/>',
    flower: '<g fill="#a9c6ff"><circle cx="32" cy="16" r="12"/><circle cx="47" cy="27" r="12"/><circle cx="41" cy="45" r="12"/><circle cx="23" cy="45" r="12"/><circle cx="17" cy="27" r="12"/></g><circle cx="32" cy="32" r="9" fill="#ffd35c"/>',
    code: '<circle cx="32" cy="32" r="27" fill="#0a1d44"/><path d="M24 22L13 32L24 42M40 22L51 32L40 42M36 19L28 45" fill="none" stroke="#7fdc9a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  const svg = (name) => '<svg viewBox="0 0 64 64" aria-hidden="true">' + art[name] + "</svg>";

  const board = $(".board");
  const layer = $(".stickers");
  let stickers = recall("portfolio-stickers", []).filter((s) => art[s.name]);

  const save = () => remember("portfolio-stickers", stickers);

  function place(sticker) {
    const node = document.createElement("button");
    node.type = "button";
    node.className = "sticker";
    node.innerHTML = svg(sticker.name);
    node.setAttribute("aria-label", sticker.name + " sticker. Drag or use arrow keys to move, Delete to remove.");

    const move = (x, y) => {
      const box = board.getBoundingClientRect();
      sticker.x = Math.min(96, Math.max(4, x));
      sticker.y = Math.min(box.height / box.width * 100 - 4, Math.max(4, y));
      node.style.left = sticker.x + "cqw";
      node.style.top = sticker.y + "cqw";
    };
    const remove = () => {
      stickers = stickers.filter((other) => other !== sticker);
      node.remove();
      save();
    };
    move(sticker.x, sticker.y);
    node.style.rotate = sticker.turn + "deg";

    let dragging = false;
    node.addEventListener("pointerdown", (event) => {
      dragging = true;
      try { node.setPointerCapture(event.pointerId); } catch (error) { /* not a real pointer */ }
    });
    node.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      const box = board.getBoundingClientRect();
      move((event.clientX - box.left) / box.width * 100, (event.clientY - box.top) / box.width * 100);
    });
    const drop = () => { if (dragging) { dragging = false; save(); } };
    node.addEventListener("pointerup", drop);
    node.addEventListener("pointercancel", drop);
    node.addEventListener("dblclick", remove);
    node.addEventListener("keydown", (event) => {
      const steps = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      if (steps[event.key]) {
        event.preventDefault();
        move(sticker.x + steps[event.key][0], sticker.y + steps[event.key][1]);
        save();
      }
      if (event.key === "Delete" || event.key === "Backspace") remove();
    });
    layer.appendChild(node);
  }
  stickers.forEach(place);

  Object.keys(art).forEach((name) => {
    const choice = document.createElement("button");
    choice.type = "button";
    choice.className = "choice";
    choice.innerHTML = svg(name);
    choice.setAttribute("aria-label", "Add a " + name + " sticker");
    choice.addEventListener("click", () => {
      const box = board.getBoundingClientRect();
      const sticker = {
        name: name,
        x: (window.innerWidth / 2 - box.left) / box.width * 100 + (Math.random() - 0.5) * 24,
        y: (window.innerHeight / 2 - box.top) / box.width * 100 + (Math.random() - 0.5) * 14,
        turn: Math.round((Math.random() - 0.5) * 30)
      };
      stickers.push(sticker);
      place(sticker);
      save();
    });
    tray.querySelector(".choices").appendChild(choice);
  });

  $(".tool-stickers").addEventListener("click", () => {
    tray.hidden = !tray.hidden;
    $(".tool-stickers").setAttribute("aria-expanded", String(!tray.hidden));
  });
  tray.querySelector(".clear").addEventListener("click", () => {
    stickers = [];
    layer.textContent = "";
    save();
  });

  /* ---------- Bug hunt ---------- */
  const TOTAL = 8;
  const bugArt = '<svg viewBox="0 0 48 48" aria-hidden="true">' +
    '<g stroke="#0a1d44" stroke-width="2.5" stroke-linecap="round" fill="none">' +
    '<path d="M15 20L5 15M14 28H3M15 35L6 42M33 20L43 15M34 28H45M33 35L42 42M20 10L15 3M28 10L33 3"/></g>' +
    '<circle cx="24" cy="13" r="7" fill="#0a1d44"/>' +
    '<ellipse cx="24" cy="29" rx="12" ry="15" fill="#ff5d6c" stroke="#fff" stroke-width="2"/>' +
    '<path d="M24 15V43" stroke="#0a1d44" stroke-width="2"/>' +
    '<g fill="#0a1d44"><circle cx="18" cy="25" r="2.6"/><circle cx="30" cy="25" r="2.6"/><circle cx="19" cy="35" r="2.6"/><circle cx="29" cy="35" r="2.6"/></g></svg>';

  let bugs = [];
  let squashed = 0;
  let started = 0;
  let wander = null;
  let clock = null;

  const seconds = () => ((Date.now() - started) / 1000).toFixed(1);
  const huntText = (text) => { huntBar.querySelector("p").textContent = text; };

  function scatter(bug) {
    const x = 16 + Math.random() * (window.innerWidth - 80);
    const y = 16 + Math.random() * Math.max(100, window.innerHeight - 170);
    const old = bug.spot || { x: x, y: y };
    bug.spot = { x: x, y: y };
    bug.style.translate = x + "px " + y + "px";
    bug.style.rotate = Math.atan2(y - old.y, x - old.x) * 180 / Math.PI + 90 + "deg";
  }

  function clearBugs() {
    clearInterval(wander);
    clearInterval(clock);
    bugs.forEach((bug) => bug.remove());
    bugs = [];
  }

  function confetti() {
    if (calm) return;
    const colours = ["#ffffff", "#ffd35c", "#ff6f9c", "#7fdc9a", "#0a1d44", "#a9c6ff"];
    for (let i = 0; i < 90; i++) {
      const bit = document.createElement("span");
      bit.className = "confetti";
      bit.style.left = Math.random() * 100 + "vw";
      bit.style.background = colours[i % colours.length];
      bit.style.animationDelay = Math.random() * 0.5 + "s";
      bit.style.setProperty("--dx", (Math.random() - 0.5) * 160 + "px");
      bit.addEventListener("animationend", () => bit.remove());
      document.body.appendChild(bit);
    }
  }

  function squash(bug) {
    if (bug.classList.contains("squashed")) return;
    bug.classList.add("squashed");
    squashed += 1;
    setTimeout(() => bug.remove(), 450);

    if (squashed < TOTAL) return;
    clearInterval(wander);
    clearInterval(clock);
    const time = Number(seconds());
    const best = recall("portfolio-best", null);
    if (best === null || time < best) remember("portfolio-best", time);
    huntText("All bugs fixed in " + time.toFixed(1) + "s! " +
      (best === null || time < best ? "New best time." : "Your best is " + best.toFixed(1) + "s."));
    huntBar.querySelector(".again").hidden = false;
    huntBar.querySelector(".stop").textContent = "Done";
    huntBar.querySelector(".again").focus({ preventScroll: true });
    confetti();
  }

  function startHunt() {
    closeTray();
    clearBugs();
    squashed = 0;
    started = Date.now();
    dock.hidden = true;
    huntBar.hidden = false;
    huntBar.querySelector(".again").hidden = true;
    huntBar.querySelector(".stop").textContent = "Stop";

    for (let i = 0; i < TOTAL; i++) {
      const bug = document.createElement("button");
      bug.type = "button";
      bug.className = "bug";
      bug.innerHTML = bugArt;
      bug.setAttribute("aria-label", "Squash bug " + (i + 1));
      bug.addEventListener("pointerdown", () => squash(bug));
      bug.addEventListener("click", () => squash(bug));
      document.body.appendChild(bug);
      scatter(bug);
      bugs.push(bug);
    }
    if (!calm) wander = setInterval(() => bugs.forEach((bug) => {
      if (!bug.classList.contains("squashed") && Math.random() < 0.7) scatter(bug);
    }), 1100);

    const tick = () => huntText("Squash the bugs! " + squashed + " / " + TOTAL + "  (" + seconds() + "s)");
    tick();
    clock = setInterval(tick, 100);
  }

  function endHunt() {
    clearBugs();
    huntBar.hidden = true;
    dock.hidden = false;
  }
  $(".tool-bugs").addEventListener("click", startHunt);
  huntBar.querySelector(".again").addEventListener("click", startHunt);
  huntBar.querySelector(".stop").addEventListener("click", endHunt);

  /* ---------- Keyboard ---------- */
  document.addEventListener("keydown", (event) => {
    if (document.querySelector("dialog[open]")) return;
    if (event.key === "Escape") {
      if (!tourBar.hidden) endTour();
      if (!huntBar.hidden) endHunt();
      closeTray();
    }
    if (!tourBar.hidden && event.key === "ArrowRight" && step < cards.length - 1) showStep(step + 1);
    if (!tourBar.hidden && event.key === "ArrowLeft" && step > 0) showStep(step - 1);
  });

  /* ---------- Sparkles follow the mouse ---------- */
  if (!calm && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let last = 0;
    document.addEventListener("pointermove", (event) => {
      if (Date.now() - last < 70) return;
      last = Date.now();
      const sparkle = document.createElement("span");
      sparkle.className = "trail";
      sparkle.textContent = "✦";
      sparkle.style.left = event.clientX + (Math.random() - 0.5) * 16 + "px";
      sparkle.style.top = event.clientY + 14 + (Math.random() - 0.5) * 10 + "px";
      sparkle.style.fontSize = 8 + Math.random() * 10 + "px";
      sparkle.addEventListener("animationend", () => sparkle.remove());
      document.body.appendChild(sparkle);
    });
  }
})();
