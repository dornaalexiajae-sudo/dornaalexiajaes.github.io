/* On phones, rearranges what is inside each card so it stays big enough to read.
   On wider screens everything goes back. You don't need to edit this file. */
(function () {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const phone = window.matchMedia("(max-width: 600px)");
  const undo = [];

  const svgs = [...document.querySelectorAll(".grid .card > svg")];
  const [about, skills, projects, journey, services, contact] = svgs;

  // The pieces of a card, in the order they are written in index.html
  const parts = svgs.map((svg) => [...svg.children]);

  // Changes an attribute and remembers how to put it back
  function set(node, name, value) {
    const old = node.getAttribute(name);
    undo.push(() => (old === null ? node.removeAttribute(name) : node.setAttribute(name, old)));
    node.setAttribute(name, value);
  }

  // Moves pieces by wrapping each one, so their own settings stay untouched
  function shift(nodes, x, y) {
    nodes.forEach((node) => {
      if (!node) return;
      const wrap = document.createElementNS(NS, "g");
      wrap.setAttribute("transform", "translate(" + x + " " + y + ")");
      node.replaceWith(wrap);
      wrap.appendChild(node);
      undo.push(() => wrap.replaceWith(node));
    });
  }

  function size(svg, height) {
    set(svg, "viewBox", "0 0 320 " + height);
    const background = svg.querySelector(":scope > rect");
    set(background, "width", 320);
    set(background, "height", height);
  }

  const pick = (card, selector) => parts[card].filter((node) => node.matches(selector));

  function arrange() {
    /* About: words first, photo underneath */
    let p = parts[0];
    size(about, 475);
    const paragraph = about.querySelector("foreignObject");
    set(paragraph, "width", 254);
    set(paragraph, "height", 100);
    shift([p[1]], 0, 200);                 // bottom-left shape
    shift([p[2]], -139, 200);              // bottom-right shape
    shift([p[6], p[7]], 28, -42);          // handwritten note
    shift([p[9], p[10], p[11], p[12]].filter((n) => n && n.tagName !== "text"), -211, 204);

    /* Skills: badges on top, motto underneath */
    p = parts[1];
    size(skills, 445);
    shift([p[1], p[2]], -139, 170);
    shift(pick(1, ".skill-list"), 10, 0);
    shift(pick(1, ".skill-info, .motto, .motto-line"), -286, 205);
    shift([p[p.length - 1]], -150, 255);
    const divider = skills.querySelector(':scope > rect[x="297.500"]');
    set(divider, "display", "none");

    /* Projects: two in a row */
    p = parts[2];
    const tiles = [...projects.querySelector(".project-list").children];
    const height = 96 + Math.ceil(tiles.length / 2) * 156;
    size(projects, height);
    shift([p[1]], 0, height - Number(projects.querySelector(".grow").dataset.full || 247));
    shift([p[3]], -139, 0);
    tiles.forEach((tile, i) => {
      const box = tile.querySelector("rect");
      const lifted = tile.querySelector("clipPath rect") || box;
      const x = Number(lifted.getAttribute("x"));
      const y = Number(lifted.getAttribute("y"));
      const width = Number(lifted.getAttribute("width"));
      set(tile, "transform",
        "translate(" + (28 + (i % 2) * 138) + " " + (70 + Math.floor(i / 2) * 156) + ") " +
        "scale(" + (126 / width) + ") translate(" + -x + " " + -y + ")");
    });

    /* Journey: timeline first, code window underneath */
    const jobs = window.PORTFOLIO.journey.length;
    const extra = Math.max(0, jobs - 2) * 83;
    size(journey, 475 + extra);
    const frame = journey.querySelector(":scope > svg");
    set(frame, "width", 232);                // room for the whole code window
    set(frame, "viewBox", "250 20 232 200");
    shift([frame], -208, 232 + extra);
    shift(pick(3, "path.foot"), -120, 228);

    /* What I Do: two by two */
    p = parts[4];
    size(services, 375);
    shift([p[1], p[2], p[3]], 0, 140);
    pick(4, "g[fill]").forEach((doodle) => set(doodle, "display", "none"));
    [...services.querySelectorAll(".service")].forEach((tile, i) => {
      const x = Number(tile.querySelector("rect").getAttribute("x"));
      set(tile, "transform",
        "translate(" + (28 + (i % 2) * 138) + " " + (80 + Math.floor(i / 2) * 140) + ") " +
        "scale(1.37) translate(" + -x + " -79)");
    });

    /* Contact: heading, button, then the addresses */
    p = parts[5];
    size(contact, 460);
    shift([p[1], p[2], p[3]], -139, 225);
    shift([p[4], p[5], p[6]], 21, 0);       // heading and underline
    shift(pick(5, ".write"), 21, 4);
    set(contact.querySelector(':scope > rect[x="259.500"]'), "display", "none");
    const list = contact.querySelector(".contact-list");
    shift([list], 0, 0);
    set(list.parentNode, "transform", "translate(52 222) scale(1.22) translate(-280 -55)");
    shift(pick(5, "g[fill]"), -139, 0);
    shift(pick(5, ".thanks"), 29, 146);
    shift(pick(5, 'use[href="#solidHeart"]'), 29, 146);
    shift([p[p.length - 1]], -139, 225);
  }

  function apply() {
    while (undo.length) undo.pop()();
    if (phone.matches) arrange();
  }

  phone.addEventListener("change", apply);
  apply();
})();
