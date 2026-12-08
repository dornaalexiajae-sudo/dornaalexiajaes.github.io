/* =====================================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.
   Change the words between the "quotes", save, then refresh the page.
   ===================================================================== */

window.PORTFOLIO = {

  /* ---------- Cover ---------- */
  name: "Alexia Jae  S. Dorna",
  role: ["Aspiring Software", "Developer"],   // two short lines
  year: "2026 Portfolio",

  /* ---------- Contacts ----------
     icon can be: "pin", "mail", "github", "linkedin", "instagram", "behance", "link"
     Leave url "" for no link.
     The cover shows the first 4. The last card shows the first 3 that are not a place or LinkedIn. */
  contacts: [
    { icon: "pin",    text: "Panabo City",                 url: "" },
    { icon: "mail",   text: "jaealexia5117@gmail.com",     url: "mailto:jaealexia5117@gmail.com" },
    { icon: "github", text: "dornaalexiajae-sudo",         url: "https://github.com/dornaalexiajae-sudo" },
    { icon: "mail",   text: "dorna.alexiajae@dnsc.edu.ph", url: "mailto:dorna.alexiajae@dnsc.edu.ph" }
  ],

  /* ---------- About Me ---------- */
  about: "I'm Alexia Jae, a Second year BSIT student. Far from an expert, but dedicated to learning, breaking things, and figuring it out one day at a time.",
  note: "Coding is my passion!",
  photo: "images/me.jpg",

  /* ---------- My Skills (up to 12 fit) ----------
     icon can be: "html", "css", "js", "java", "python", "mysql", "php", "laravel",
                  "bootstrap", "figma", "canva" */
  skills: [
    { name: "HTML",       icon: "html" },
    { name: "CSS",        icon: "css" },
    { name: "JavaScript", icon: "js" },
    { name: "Java",       icon: "java" },
    { name: "Python",     icon: "python" },
    { name: "MySQL",      icon: "mysql" },
    { name: "PHP",        icon: "php" },
    { name: "Laravel",    icon: "laravel" },
    { name: "Bootstrap",  icon: "bootstrap" },
    { name: "Figma",      icon: "figma" },
    { name: "Canva",      icon: "canva" }
  ],
  motto: ["Learn", "Build", "Grow"],

  /* ---------- My Projects ----------
     Add as many as you like - the card grows by itself.
     Put the picture in the images folder. */
  projects: [
    {
      title: "YourFit Website",
      image: "images/yourfit.jpg",
      description: "A modern and responsive website for a clothing shop, showcasing products with an engaging user interface.",
      tools: "HTML, CSS, JavaScript, Bootstrap",
      skills: ["html", "css", "js", "bootstrap"],   // lights up when a skill is tapped
      liveLink: "",      // put the web address here once YourFit is online
      codeLink: "https://github.com/dornaalexiajae-sudo/website"
    },
    {
      title: "Inventory System",
      image: "images/inventory.png",
      description: "An Inventory Management System built with Java and MySQL for effective management.",
      tools: "Java, MySQL",
      skills: ["java", "mysql"],
      liveLink: "",
      codeLink: "https://github.com/dornaalexiajae-sudo/inventory-system"
    },
    {
      title: "CivicPatrol",
      image: "images/civicpatrol.svg",
      description: "A hazard reporting and repair tracker for Panabo City, where residents report street hazards and follow each repair until it is photo-verified.",
      tools: "Laravel, PHP, MySQL, Bootstrap, JavaScript",
      skills: ["html", "css", "js", "php", "laravel", "mysql", "bootstrap"],
      liveLink: "",      // put the web address here once CivicPatrol is online
      codeLink: "https://github.com/dornaalexiajae-sudo/CIVIC"
    }
  ],

  /* ---------- My Journey ---------- */
  journeyTitle: "My Journey",
  journey: [
    {
      title: "BS Information Technology",
      place: "DNSC  |  Second Year",
      detail: ["Learning to build clean, functional", "and good-looking digital solutions."]
    },
    {
      title: "Aspiring Software Developer",
      place: "Hands-on projects",
      detail: ["Built the YourFit shop website, an", "inventory system and CivicPatrol."]
    }
  ],

  /* ---------- The little code window ---------- */
  code: [
    "class Alexia {",
    "  void everyDay() {",
    "    learn();",
    "    breakThings();",
    "    figureItOut();",
    "  }",
    "}"
  ],
  codeOutput: "> Learn. Build. Grow.",

  /* ---------- What I Do (4 fit) ----------
     \n starts a second line. "back" shows when the box is tapped. icon can be: "screen", "grid", "database", "palette", "pen" */
  servicesTitle: "What I Do",
  services: [
    { name: "Front-end",     icon: "screen",   back: ["HTML", "CSS", "JavaScript", "Bootstrap"] },
    { name: "UI/UX\nDesign", icon: "grid",     back: ["Figma", "Canva"] },
    { name: "Back-end",      icon: "database", back: ["Java", "MySQL", "Databases"] },
    { name: "Branding",      icon: "palette",  back: ["Identity &", "aesthetic"] }
  ],

  /* ---------- Guided tour: one line for each card, top to bottom ---------- */
  tour: [
    "Hi! I'm Alexia. Welcome to my portfolio.",
    "A little about me. Tap my photo for hearts.",
    "My skills. Tap one to see where I used it.",
    "My projects. Tap a picture to open it.",
    "My journey so far. Run the code window!",
    "What I do. Tap a box to flip it.",
    "Say hello. I'd love to hear from you."
  ],

  /* ---------- Last card ---------- */
  closing: ["Let’s Connect", "With Me!"],
  thanks: "THANK YOU FOR VISITING"
};
