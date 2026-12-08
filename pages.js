/* One screen per section: keeps the waves in the screen corners and
   lights up the menu. You don't need to edit this file. */
(function () {
  "use strict";

  const pages = [...document.querySelectorAll(".card")];
  const links = [...document.querySelectorAll(".topnav a")];
  const nav = document.querySelector(".topnav");

  // The menu links jump to these
  pages.forEach((page, i) => {
    if (links[i]) page.id = links[i].getAttribute("href").slice(1);
  });

  /* ---------- Push decorations out to the edges of the screen ---------- */
  function fit() {
    pages.forEach((page) => {
      const svg = page.querySelector(":scope > svg");
      const view = svg.viewBox.baseVal;
      const width = svg.clientWidth || svg.getBoundingClientRect().width;
      const height = svg.clientHeight || svg.getBoundingClientRect().height;
      const style = getComputedStyle(svg);
      const left = parseFloat(style.left);
      const top = parseFloat(style.top);
      const scale = Math.min(width / view.width, height / view.height);
      if (!scale) return;

      // space between the drawing and each edge of the screen, in drawing units
      const gap = {
        left: (left + (width - view.width * scale) / 2) / scale,
        top: (top + (height - view.height * scale) / 2) / scale
      };
      gap.right = page.clientWidth / scale - gap.left - view.width;
      gap.bottom = page.clientHeight / scale - gap.top - view.height;

      svg.querySelectorAll("[data-edge]").forEach((node) => {
        const edge = node.dataset.edge.split(" ");
        let x = 0;
        let y = 0;
        if (edge.includes("left")) x = -gap.left;
        if (edge.includes("right")) x = gap.right;
        if (edge.includes("bottom")) y = gap.bottom;
        if (edge.includes("top")) y = -gap.top;
        // stay clear of the menu when it reaches this far across
        if (edge.includes("below") && nav.getBoundingClientRect().right > page.clientWidth - 190) {
          y += (nav.offsetHeight + 8) / scale;
        }
        node.style.translate = x + "px " + y + "px";
      });
    });
  }

  window.addEventListener("resize", fit);
  window.matchMedia("(max-width: 600px)").addEventListener("change", fit);
  new MutationObserver(fit).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  if (document.fonts) document.fonts.ready.then(fit);
  fit();

  /* ---------- Show which page you are on ---------- */
  function mark(page) {
    links.forEach((link) => {
      const here = link.getAttribute("href") === "#" + page.id;
      if (here) {
        link.setAttribute("aria-current", "page");
        nav.scrollTo({ left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2 });
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) mark(entry.target); });
  }, { threshold: 0.55 });
  pages.forEach((page) => watcher.observe(page));
  mark(pages[0]);
})();
