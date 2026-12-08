/* The things visitors can play with. You don't need to edit this file. */
(function () {
  "use strict";

  const data = window.PORTFOLIO;
  const NS = "http://www.w3.org/2000/svg";
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function add(parent, tag, attrs, text) {
    const node = document.createElementNS(NS, tag);
    for (const key in attrs) node.setAttribute(key, attrs[key]);
    if (text !== undefined) node.textContent = text;
    parent.appendChild(node);
    return node;
  }

  // Makes any drawing behave like a button, for mouse, touch and keyboard
  function button(node, label, action) {
    node.setAttribute("role", "button");
    node.setAttribute("tabindex", "0");
    node.setAttribute("aria-label", label);
    node.addEventListener("click", action);
    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); action(event); }
    });
  }

  /* ---------- Hearts float up from the cover heart and the photo ---------- */
  $$(".love").forEach((node) => {
    node.addEventListener("click", (event) => {
      if (calm) return;
      for (let i = 0; i < 9; i++) {
        const heart = document.createElement("span");
        heart.className = "float-heart";
        heart.textContent = "♥";
        heart.style.left = event.clientX + "px";
        heart.style.top = event.clientY + "px";
        heart.style.fontSize = 14 + Math.random() * 22 + "px";
        heart.style.setProperty("--dx", (Math.random() - 0.5) * 140 + "px");
        heart.style.animationDelay = i * 45 + "ms";
        heart.addEventListener("animationend", () => heart.remove());
        document.body.appendChild(heart);
      }
    });
  });

  /* ---------- Tap a skill to see where it was used ---------- */
  const info = $(".skill-info");
  const motto = [$(".motto"), $(".motto-line")];
  const skills = $$(".skill");
  const projectTiles = $$(".project");
  let chosen = -1;

  function showSkill(i) {
    chosen = chosen === i ? -1 : i;
    info.textContent = "";
    skills.forEach((node, n) => node.setAttribute("aria-pressed", String(n === chosen)));
    motto.forEach((node) => { node.style.display = chosen < 0 ? "" : "none"; });
    $(".project-list").classList.toggle("filtering", false);
    projectTiles.forEach((tile) => tile.classList.remove("match"));
    if (chosen < 0) return;

    const skill = data.skills[chosen];
    const name = add(info, "text", { x: 320, y: 101, class: "info-name" }, skill.name);
    if (name.getComputedTextLength() > 128) {
      name.setAttribute("textLength", 128);
      name.setAttribute("lengthAdjust", "spacingAndGlyphs");
    }

    const used = data.projects
      .map((project, n) => ({ project, n }))
      .filter((item) => (item.project.skills || []).includes(skill.icon));

    add(info, "text", { x: 320, y: 124, class: "info-label" }, used.length ? "Used in" : "No project here yet.");
    used.slice(0, 3).forEach((item, row) => {
      const link = add(info, "g", {});
      add(link, "text", { x: 320, y: 143 + row * 18, class: "info-link" }, item.project.title);
      button(link, "Open " + item.project.title, () => {
        projectTiles[item.n].dispatchEvent(new MouseEvent("click", { bubbles: true }));
      });
      projectTiles[item.n].classList.add("match");
    });
    if (used.length) $(".project-list").classList.add("filtering");

    const back = add(info, "g", {});
    add(back, "text", { x: 320, y: 198, class: "info-label" }, "← back");
    button(back, "Back", () => showSkill(chosen));
  }

  skills.forEach((node, i) => {
    // a bigger invisible area makes each skill easier to tap
    const circle = node.getBBox();
    add(node, "rect", { x: circle.x, y: circle.y, width: circle.width, height: circle.height, fill: "transparent" });
    button(node, "Where I used " + data.skills[i].name, () => showSkill(i));
    node.setAttribute("aria-pressed", "false");
  });

  /* ---------- What I Do boxes flip over ---------- */
  $$(".service").forEach((tile, i) => {
    const service = data.services[i];
    if (!service.back) return;
    const box = tile.querySelector("rect");
    const x = Number(box.getAttribute("x"));
    const back = add(tile, "g", { class: "back" });
    add(back, "rect", { x: x, y: 79, width: 92, height: 97, rx: 12, fill: "#123a7a" });
    const first = 131.5 - (service.back.length - 1) * 8;
    service.back.forEach((line, n) => add(back, "text", { x: x + 46, y: first + n * 16 }, line));

    const title = service.name.replace("\n", " ");
    button(tile, title + ": " + service.back.join(", "), () => {
      tile.setAttribute("aria-pressed", String(tile.classList.toggle("flipped")));
    });
    tile.setAttribute("aria-pressed", "false");
  });

  /* ---------- Run the code ---------- */
  const windowBox = $(".window");
  const output = $(".code-output");
  const lines = data.code.map((line, i) =>
    add($(".code-lines"), "text", { x: 279, y: 76 + i * 12, "xml:space": "preserve" }, line));
  let timer = null;

  function run() {
    clearInterval(timer);
    windowBox.classList.add("open");
    output.textContent = "";
    if (calm) { output.textContent = data.codeOutput; return; }

    lines.forEach((line) => { line.textContent = ""; });
    let row = 0;
    let col = 0;
    timer = setInterval(() => {
      if (row >= lines.length) {
        clearInterval(timer);
        output.textContent = data.codeOutput;
        return;
      }
      col += 1;
      lines[row].textContent = data.code[row].slice(0, col);
      if (col >= data.code[row].length) { row += 1; col = 0; }
    }, 28);
  }
  button(windowBox, "Run the code", run);

  /* ---------- Send a message ---------- */
  const message = $(".message");
  const form = message.querySelector("form");
  const status = message.querySelector(".status");
  const usualStatus = status.textContent;
  const mail = data.contacts.find((c) => (c.url || "").startsWith("mailto:"));
  const firstName = data.name.split(" ")[0];

  if (!mail) {
    $(".write").remove();
    return;
  }
  const address = mail.url.slice("mailto:".length);
  $("#message-title").textContent = "Send " + firstName + " a message";

  button($(".write"), "Send a message", () => {
    status.textContent = usualStatus;
    message.showModal();
  });
  message.querySelector(".close").addEventListener("click", () => message.close());
  message.addEventListener("click", (event) => { if (event.target === message) message.close(); });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const subject = "Hello from " + form.elements.from.value;
    const body = form.elements.text.value + "\n\n— " + form.elements.from.value;
    status.textContent = "Opening your email app. If nothing happens, copy the address and write from your email.";
    window.location.href = "mailto:" + address +
      "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });

  message.querySelector(".copy").addEventListener("click", () => {
    const done = () => { status.textContent = "Copied: " + address; };
    const failed = () => { status.textContent = "Could not copy. The address is " + address; };
    if (navigator.clipboard) navigator.clipboard.writeText(address).then(done, failed);
    else failed();
  });
})();
