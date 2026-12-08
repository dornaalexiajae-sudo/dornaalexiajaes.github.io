/* Fills the cards with what is written in content.js. You don't need to edit this file. */
(function () {
  "use strict";

  const data = window.PORTFOLIO;
  const NS = "http://www.w3.org/2000/svg";
  const $ = (selector) => document.querySelector(selector);

  function add(parent, tag, attrs, text) {
    const node = document.createElementNS(NS, tag);
    for (const key in attrs) node.setAttribute(key, attrs[key]);
    if (text !== undefined) node.textContent = text;
    parent.appendChild(node);
    return node;
  }

  // Wraps something in a link when there is an address for it
  function linkOrGroup(parent, url) {
    if (!url) return add(parent, "g", {});
    const attrs = { href: url };
    if (!url.startsWith("mailto:")) { attrs.target = "_blank"; attrs.rel = "noopener"; }
    return add(parent, "a", attrs);
  }

  /* ---------- Simple words ---------- */
  const words = {
    name: data.name, year: data.year, about: data.about, note: data.note, thanks: data.thanks,
    journeyTitle: data.journeyTitle, servicesTitle: data.servicesTitle
  };
  data.role.forEach((line, i) => { words["role" + i] = line; });
  data.motto.forEach((line, i) => { words["motto" + i] = line; });
  data.closing.forEach((line, i) => { words["closing" + i] = line; });
  document.querySelectorAll("[data-fill]").forEach((node) => {
    node.textContent = words[node.dataset.fill] || "";
  });
  document.title = data.name + " – Portfolio";

  $(".photo").setAttribute("href", data.photo);
  /* ---------- Contacts on the cover ---------- */
  const spots = [
    { icon: 108, text: 136, max: 94, line: 238 },
    { icon: 271, text: 301, max: 148, line: 456 },
    { icon: 504, text: 533, max: 124, line: 665 },
    { icon: 700, text: 730, max: 150 }
  ];
  const row = $(".cover-row");
  const list = $(".cover-list");

  data.contacts.slice(0, 4).forEach((contact, i) => {
    const spot = spots[i];
    const link = linkOrGroup(row, contact.url);
    add(link, "circle", { cx: spot.icon, cy: 354, r: 15.5, fill: "#0a1d44" });
    add(link, "use", { href: "#i-" + contact.icon, x: spot.icon, y: 354 });
    add(link, "text", { x: spot.text, y: 358.5, "data-max": spot.max }, contact.text);
    if (spot.line) add(row, "rect", { x: spot.line, y: 340, width: 1.4, height: 30, fill: "#103665" });

    const item = document.createElement("li");
    const inner = document.createElement(contact.url ? "a" : "span");
    if (contact.url) inner.href = contact.url;
    inner.textContent = contact.text;
    item.appendChild(inner);
    list.appendChild(item);
  });

  /* ---------- Contacts on the last card ---------- */
  data.contacts.filter((c) => c.icon !== "linkedin" && c.icon !== "pin").slice(0, 3).forEach((contact, i) => {
    const y = 65 + i * 36;
    const link = linkOrGroup($(".contact-list"), contact.url);
    add(link, "circle", { cx: 290, cy: y, r: 10, fill: "#0a1d44" });
    add(link, "use", { href: "#i-" + contact.icon, transform: "translate(290 " + y + ") scale(.68)" });
    add(link, "text", { x: 310, y: y + 4, "data-max": 140 }, contact.text);
  });

  /* ---------- Skills ---------- */
  const badges = {
    html:      { bg: "#e34f26", color: "#fff",    letters: "5" },
    css:       { bg: "#1572b6", color: "#fff",    letters: "3" },
    js:        { bg: "#f7df1e", color: "#1c1c1c", letters: "JS" },
    java:      { bg: "#e76f00", color: "#fff",    letters: "Jv" },
    python:    { bg: "#2f5f8a", color: "#ffd343", letters: "Py" },
    mysql:     { bg: "#00546b", color: "#ffb21a", letters: "My" },
    bootstrap: { bg: "#7952b3", color: "#fff",    letters: "B" },
    php:       { bg: "#777bb4", color: "#fff",    letters: "php" },
    laravel:   { bg: "#ff2d20", color: "#fff",    letters: "L" }
  };

  const threeRows = data.skills.length > 6;
  if (threeRows) $(".skill-blob").remove();

  const columns = data.skills.length > 9 ? 4 : 3;
  data.skills.slice(0, 12).forEach((skill, i) => {
    const x = (columns === 4 ? [62, 126, 190, 254] : [65, 153, 235])[i % columns];
    const y = (threeRows ? [105, 165, 225] : [111, 192])[Math.floor(i / columns)];
    const holder = add($(".skill-list"), "g", { class: "skill" });
    // badges are a little smaller when there are three rows
    const group = add(holder, "g", threeRows
      ? { transform: "translate(" + x + " " + y + ") scale(.84) translate(" + -x + " " + -y + ")" } : {});
    add(group, "ellipse", { cx: x, cy: y, rx: 31, ry: 22, fill: "#fff", opacity: 0.35 });

    if (skill.icon === "figma") {
      const f = add(group, "g", { transform: "translate(" + (x - 11) + " " + (y - 17) + ")" });
      add(f, "path", { d: "M11 0H5.5a5.5 5.5 0 0 0 0 11H11Z", fill: "#f24e1e" });
      add(f, "path", { d: "M11 0h5.5a5.5 5.5 0 0 1 0 11H11Z", fill: "#ff7262" });
      add(f, "path", { d: "M11 11H5.5a5.5 5.5 0 0 0 0 11H11Z", fill: "#a259ff" });
      add(f, "circle", { cx: 16.5, cy: 16.5, r: 5.5, fill: "#1abcfe" });
      add(f, "path", { d: "M11 22H5.5A5.5 5.5 0 1 0 11 27.5Z", fill: "#0acf83" });
    } else if (skill.icon === "canva") {
      add(group, "circle", { cx: x, cy: y, r: 19, fill: "url(#canvaFill)" });
      add(group, "text", { x: x - 1, y: y + 9, "text-anchor": "middle", class: "canva-c" }, "C");
    } else {
      const badge = badges[skill.icon] || {
        bg: "#0a1d44", color: "#fff",
        letters: skill.name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2)
      };
      add(group, "circle", { cx: x, cy: y, r: 19, fill: badge.bg });
      add(group, "text", {
        x: x, y: y + 6.5, "text-anchor": "middle", class: "badge", style: "fill:" + badge.color
      }, badge.letters);
    }

    const split = skill.name.length > 13 ? skill.name.indexOf(" ") : -1;
    const lines = split > 0 ? [skill.name.slice(0, split), skill.name.slice(split + 1)] : [skill.name];
    lines.forEach((line, n) => {
      add(holder, "text", { x: x, y: y + (threeRows ? 28 : 34) + n * 11.5, class: "skill-name", "data-max": columns === 4 ? 60 : 76 }, line);
    });
  });

  /* ---------- Services ---------- */
  data.services.slice(0, 4).forEach((service, i) => {
    const x = [35, 138.3, 241.6, 345][i];
    const centre = x + 46;
    const tile = add($(".service-list"), "g", { class: "service" });
    const front = add(tile, "g", { class: "front" });
    add(front, "rect", { x: x, y: 79, width: 92, height: 97, rx: 12, fill: "#c0d8fe" });
    add(front, "use", { href: "#s-" + service.icon, x: centre, y: 109 });
    service.name.split("\n").forEach((line, n) => {
      add(front, "text", { x: centre, y: 146 + n * 12.5, class: "service-name", "data-max": 84 }, line);
    });
  });

  // Makes a card taller when there is more than the picture's amount
  function growCard(svg, extra) {
    if (extra <= 0) return;
    svg.setAttribute("viewBox", "0 0 459 " + (247 + extra));
    svg.querySelector(".grow").setAttribute("height", 247 + extra);
    svg.querySelectorAll(".foot").forEach((node) => node.setAttribute("transform", "translate(0 " + extra + ")"));
  }

  /* ---------- My Journey ---------- */
  const jobs = data.journey;
  const timeline = $(".experience-list");
  if (jobs.length > 1) {
    add(timeline, "rect", { x: 42.8, y: 85, width: 1.6, height: (jobs.length - 1) * 83 + 51, fill: "#1553a8" });
  }
  jobs.forEach((job, i) => {
    const y = 89 + i * 83;
    add(timeline, "circle", { cx: 43.5, cy: y - 4, r: 6, fill: "#1553a8" });
    add(timeline, "text", { x: 63, y: y, class: "job", "data-max": 200 }, job.title);
    add(timeline, "text", { x: 63, y: y + 16, class: "small", "data-max": 200 }, job.place)
      .style.whiteSpace = "pre";
    [].concat(job.detail).slice(0, 2).forEach((line, n) => {
      add(timeline, "text", { x: 63, y: y + 32 + n * 14.5, class: "small", "data-max": 198 }, line);
    });
  });
  growCard($(".experience-svg"), (jobs.length - 2) * 83);

  /* ---------- Projects ---------- */
  const tiles = [{ x: 34, w: 131 }, { x: 179.5, w: 131 }, { x: 325, w: 114 }];
  const projects = data.projects;
  const nodes = [];

  projects.forEach((project, i) => {
    const spot = tiles[i % 3];
    const y = 70 + Math.floor(i / 3) * 154;
    const group = add($(".project-list"), "g", {
      class: "project", tabindex: 0, role: "button", "aria-label": "Open " + project.title
    });
    const lift = add(group, "g", { class: "lift" });
    const clip = add(lift, "clipPath", { id: "tile" + i });
    add(clip, "rect", { x: spot.x, y: y, width: spot.w, height: 121, rx: 6 });
    add(lift, "rect", { x: spot.x, y: y, width: spot.w, height: 121, rx: 6, fill: "#9dbcec" });
    add(lift, "image", {
      href: project.image, x: spot.x, y: y, width: spot.w, height: 121,
      preserveAspectRatio: "xMidYMid slice", "clip-path": "url(#tile" + i + ")"
    });
    add(lift, "use", {
      href: "#solidHeart", class: "liked-mark", fill: "#fff",
      transform: "translate(" + (spot.x + spot.w - 13) + " " + (y + 13) + ")"
    });
    const peek = add(lift, "g", { class: "peek", "aria-hidden": "true" });
    add(peek, "rect", { x: spot.x, y: y, width: spot.w, height: 121, rx: 6, class: "shade" });
    add(peek, "rect", { x: spot.x + spot.w / 2 - 27, y: y + 49, width: 54, height: 23, rx: 11.5, class: "pill" });
    add(peek, "text", { x: spot.x + spot.w / 2, y: y + 64.5 }, "View ↗");
    add(lift, "text", {
      x: spot.x + spot.w / 2, y: y + 140, class: "caption", "data-max": spot.w
    }, project.title);

    group.addEventListener("click", () => openProject(i));
    group.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openProject(i); }
    });
    nodes.push(group);
  });
  growCard($(".projects-svg"), (Math.ceil(projects.length / 3) - 1) * 154);

  // Empty spaces in the last row say that more is coming
  for (let i = projects.length; i % 3 !== 0 || i === 0; i++) {
    const spot = tiles[i % 3];
    const y = 70 + Math.floor(i / 3) * 154;
    const empty = add($(".project-list"), "g", {});
    add(empty, "rect", {
      x: spot.x + 1, y: y + 1, width: spot.w - 2, height: 119, rx: 6,
      fill: "#c0d8fe", stroke: "#2a66b8", "stroke-width": 1.4, "stroke-dasharray": "5 4"
    });
    add(empty, "path", {
      d: "M" + (spot.x + spot.w / 2 - 11) + " " + (y + 60) + "h22m-11-11v22",
      stroke: "#1553a8", "stroke-width": 3, "stroke-linecap": "round"
    });
    add(empty, "text", { x: spot.x + spot.w / 2, y: y + 140, class: "caption" }, "More soon");
  }

  /* ---------- Keep long words inside their space ---------- */
  function fitText() {
    document.querySelectorAll("text[data-max]").forEach((node) => {
      const max = Number(node.dataset.max);
      node.removeAttribute("textLength");
      if (node.getComputedTextLength() > max) {
        node.setAttribute("textLength", max);
        node.setAttribute("lengthAdjust", "spacingAndGlyphs");
      }
    });
    // The short lines sit right after their titles
    document.querySelectorAll(".title-rule").forEach((rule) => {
      const title = rule.parentNode.querySelector(".title");
      rule.setAttribute("x", 34 + title.getComputedTextLength() + 14);
    });
    const roleWidth = Math.max(...[...document.querySelectorAll(".role text")].map((t) => t.getComputedTextLength()));
    $(".role-rule").setAttribute("x", 52 + roleWidth + 12);
    // The signature is sized to sit across the word "portfolio"
    const signature = $(".signature");
    signature.style.fontSize = "100px";
    const width = signature.getComputedTextLength();
    if (width) signature.style.fontSize = Math.min(140, 100 * 368 / width) + "px";
  }
  fitText();
  if (document.fonts) document.fonts.ready.then(fitText);

  /* ---------- Project window with hearts ---------- */
  const STORE = "portfolio-likes";
  const post = $(".post");
  const picture = post.querySelector(".picture");
  const likeButton = post.querySelector(".like");
  const pop = post.querySelector(".pop");
  let current = 0;
  let lastTap = 0;
  let liked = [];

  try { liked = JSON.parse(localStorage.getItem(STORE)) || []; } catch (error) { liked = []; }

  function showLikes() {
    nodes.forEach((node, i) => node.classList.toggle("liked", liked.includes(projects[i].title)));
    if (!projects.length) return;
    const on = liked.includes(projects[current].title);
    likeButton.setAttribute("aria-pressed", String(on));
    likeButton.querySelector("b").textContent = on ? "Liked" : "Like";
  }

  function setLike(on) {
    const title = projects[current].title;
    liked = liked.filter((item) => item !== title);
    if (on) liked.push(title);
    try { localStorage.setItem(STORE, JSON.stringify(liked)); } catch (error) { /* private window */ }
    showLikes();
  }

  function openProject(i) {
    current = (i + projects.length) % projects.length;
    const project = projects[current];
    const img = picture.querySelector("img");
    img.src = project.image;
    img.alt = project.title;
    post.querySelector("h3").textContent = project.title;
    post.querySelector(".description").textContent = project.description || "";
    // each tool gets its own little tag
    const tools = post.querySelector(".tools");
    tools.textContent = "";
    (project.tools || "").split(",").filter(Boolean).forEach((name, n) => {
      const tag = document.createElement("span");
      tag.textContent = name.trim();
      tag.style.setProperty("--n", n);
      tools.appendChild(tag);
    });
    post.querySelector(".count").textContent = "Project " + (current + 1) + " of " + projects.length;
    [...dots.children].forEach((dot, n) => dot.setAttribute("aria-current", String(n === current)));

    const links = post.querySelector(".links");
    links.textContent = "";
    [["View project", project.liveLink], ["View code", project.codeLink]].forEach(([label, url]) => {
      if (!url) return;
      const a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = label;
      links.appendChild(a);
    });

    showLikes();
    if (!post.open) post.showModal();

    // play the slide-in again for the new project
    post.classList.remove("swap");
    void post.offsetWidth;
    post.classList.add("swap");
  }

  // One dot for each project
  const dots = post.querySelector(".dots");
  projects.forEach((project, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", "Show " + project.title);
    dot.addEventListener("click", () => openProject(i));
    dots.appendChild(dot);
  });

  // Swipe the picture to change projects on a phone
  let startX = null;
  picture.addEventListener("touchstart", (event) => { startX = event.touches[0].clientX; }, { passive: true });
  picture.addEventListener("touchend", (event) => {
    if (startX === null) return;
    const moved = event.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(moved) > 50) openProject(current + (moved < 0 ? 1 : -1));
  });

  likeButton.addEventListener("click", () => setLike(!liked.includes(projects[current].title)));

  // Double tap on the picture likes it
  picture.addEventListener("click", () => {
    const now = Date.now();
    if (now - lastTap < 350) {
      setLike(true);
      pop.classList.remove("go");
      void pop.offsetWidth;
      pop.classList.add("go");
    }
    lastTap = now;
  });

  post.querySelector(".close").addEventListener("click", () => post.close());
  post.querySelector(".prev").addEventListener("click", () => openProject(current - 1));
  post.querySelector(".next").addEventListener("click", () => openProject(current + 1));
  post.addEventListener("click", (event) => { if (event.target === post) post.close(); });
  post.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") openProject(current - 1);
    if (event.key === "ArrowRight") openProject(current + 1);
  });

  showLikes();
})();
