// Footer Year
const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// Scroll Progress Bar
const scrollProgress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  if (!scrollProgress) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${pct}%`;
});

// Scroll Reveal Animations
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => revealObserver.observe(el));

// Theme Toggle (Light / Dark)
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);
  if (themeIcon) {
    themeIcon.innerHTML = theme === "dark" ? "&#9728;" : "&#9790;";
  }
}

const savedTheme = localStorage.getItem("portfolio-theme") || "light";
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

// Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Rotating Hero Role Badge
const roleBadge = document.getElementById("roleBadge");
const roles = ["Software Developer", "Backend & API Engineer", "Full-Stack Builder"];
let roleIdx = 0;
if (roleBadge) {
  setInterval(() => {
    roleBadge.style.opacity = "0";
    setTimeout(() => {
      roleIdx = (roleIdx + 1) % roles.length;
      roleBadge.textContent = roles[roleIdx];
      roleBadge.style.opacity = "1";
    }, 220);
  }, 2800);
}

// About 3-Tab Switcher
const aboutTabsData = {
  journey: `
    <p>I am a Computer Science and Engineering graduate from Malla Reddy College of Engineering &amp; Technology (CGPA 8.91). Through my internship at <strong>Infosys Springboard</strong> and academic projects like <strong>Hemo Connect</strong> and <strong>Harvest Metrics</strong>, I've built end-to-end web applications backed by relational databases and clean APIs.</p>
    <div class="languages-row"><span class="lang-label">Languages:</span><span class="mono-pill">English</span><span class="mono-pill">Hindi</span><span class="mono-pill">Telugu</span></div>
  `,
  strengths: `
    <p>My core strengths lie in <strong>relational database design</strong> (PostgreSQL, MySQL, SQLite), <strong>REST API engineering</strong> with FastAPI and Flask, and structured problem-solving. I focus on writing maintainable code with clear data models and role-based security.</p>
  `,
  goal: `
    <p>I am seeking an <strong>entry-level IT or Software Development role</strong> where I can contribute my backend, full-stack, and SQL skills to real-world products while growing alongside experienced engineering teams.</p>
  `
};

const tabBtns = document.querySelectorAll(".tab-btn");
const aboutTabContent = document.getElementById("aboutTabContent");
tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    if (aboutTabContent) {
      aboutTabContent.innerHTML = aboutTabsData[btn.dataset.tab] || "";
    }
  });
});

// Skills Filter & Insight Bar
const skillFilters = document.querySelectorAll("#skillFilters .filter-pill");
const skillCards = document.querySelectorAll("#skillsGrid .skill-card");
const skillInsightText = document.getElementById("skillInsightText");

skillFilters.forEach((pill) => {
  pill.addEventListener("click", () => {
    skillFilters.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    const filter = pill.dataset.filter;
    skillCards.forEach((card) => {
      card.style.display = filter === "all" || card.dataset.category === filter ? "block" : "none";
    });
  });
});

skillCards.forEach((card) => {
  card.addEventListener("click", () => {
    skillCards.forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    if (skillInsightText) {
      skillInsightText.textContent = card.dataset.insight;
    }
  });
});

// 4-Step Architecture Stepper
const stepDetails = [
  "Role-Based Access Control (RBAC) ensures researchers, reviewers, and institutional admins only access authorized endpoints and records.",
  "FastAPI powers high-performance REST endpoints with automatic request validation, clean routing, and structured JSON responses.",
  "SQLAlchemy ORM models researcher profiles, publications, conferences, projects, and citations inside PostgreSQL.",
  "Search, multi-criteria filtering, reporting, and analytics endpoints turn raw institutional data into actionable insights."
];
const stepBtns = document.querySelectorAll("#stepperGrid .step-btn");
const stepperDetail = document.getElementById("stepperDetail");
const stepCounter = document.getElementById("stepCounter");

stepBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.step);
    stepBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    if (stepperDetail) stepperDetail.textContent = stepDetails[idx];
    if (stepCounter) stepCounter.textContent = `Step ${idx + 1} of 4`;
  });
});

// Project Filter
const projectFilters = document.querySelectorAll("#projectFilters .filter-pill");
const projectCards = document.querySelectorAll("#projectsGrid .project-card");

projectFilters.forEach((pill) => {
  pill.addEventListener("click", () => {
    projectFilters.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    const filter = pill.dataset.filter;
    projectCards.forEach((card) => {
      card.style.display = filter === "all" || card.dataset.category === filter ? "flex" : "none";
    });
  });
});

// Project Details Modal
const projectData = {
  research: {
    title: "Research Collaboration Platform",
    tag: "Infosys Springboard • Python, FastAPI, PostgreSQL, SQLAlchemy",
    bullets: [
      "Developed a research collaboration management platform managing researcher profiles, publications, conferences, projects, citations, and institutional data.",
      "Engineered REST APIs and implemented role-based access control (RBAC) for secure multi-role workflows.",
      "Added search, filtering, reporting, and analytics features to improve research data management."
    ]
  },
  hemo: {
    title: "Hemo Connect",
    tag: "Web Application • Healthcare & Blood Bank Management",
    bullets: [
      "Developed a web-based platform connecting donors, recipients, hospitals, and blood banks.",
      "Implemented donor registration, blood search, request handling, and hospital inventory management.",
      "Designed workflows to improve efficiency, reduce errors, and provide transparent blood donation tracking."
    ]
  },
  harvest: {
    title: "Harvest Metrics",
    tag: "Python • Flask • SQLite • HTML/CSS/JS",
    bullets: [
      "Developed an agriculture-focused web application for collecting, managing, and analyzing farm-related metrics.",
      "Implemented backend functionality and SQLite database integration for storing and retrieving data.",
      "Built a clean, user-friendly interface to support data-driven decision-making."
    ]
  }
};

const projectModal = document.getElementById("projectModal");
const pmTitle = document.getElementById("pmTitle");
const pmTag = document.getElementById("pmTag");
const pmBullets = document.getElementById("pmBullets");
const pmClose = document.getElementById("pmClose");

document.querySelectorAll(".details-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const info = projectData[btn.dataset.project];
    if (!info || !projectModal) return;
    pmTitle.textContent = info.title;
    pmTag.textContent = info.tag;
    pmBullets.innerHTML = info.bullets.map((b) => `<li>${b}</li>`).join("");
    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
  });
});

if (pmClose && projectModal) {
  pmClose.addEventListener("click", () => {
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
  });
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) pmClose.click();
  });
}

// Quick Search Command Palette (Ctrl+K)
const cmdModal = document.getElementById("cmdModal");
const cmdTrigger = document.getElementById("cmdTrigger");
const cmdClose = document.getElementById("cmdClose");
const cmdInput = document.getElementById("cmdInput");
const cmdItems = document.querySelectorAll("#cmdList li");

function openCmd() {
  if (!cmdModal) return;
  cmdModal.classList.add("open");
  cmdModal.setAttribute("aria-hidden", "false");
  if (cmdInput) {
    cmdInput.value = "";
    cmdItems.forEach((li) => (li.style.display = "block"));
    setTimeout(() => cmdInput.focus(), 50);
  }
}

function closeCmd() {
  if (!cmdModal) return;
  cmdModal.classList.remove("open");
  cmdModal.setAttribute("aria-hidden", "true");
}

if (cmdTrigger) cmdTrigger.addEventListener("click", openCmd);
if (cmdClose) cmdClose.addEventListener("click", closeCmd);
if (cmdModal) {
  cmdModal.addEventListener("click", (e) => {
    if (e.target === cmdModal) closeCmd();
  });
}

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    cmdModal && cmdModal.classList.contains("open") ? closeCmd() : openCmd();
  } else if (e.key === "Escape") {
    closeCmd();
    if (projectModal && projectModal.classList.contains("open") && pmClose) pmClose.click();
  }
});

if (cmdInput) {
  cmdInput.addEventListener("input", () => {
    const q = cmdInput.value.toLowerCase();
    cmdItems.forEach((li) => {
      li.style.display = li.textContent.toLowerCase().includes(q) ? "block" : "none";
    });
  });
}

cmdItems.forEach((li) => {
  li.addEventListener("click", () => {
    const action = li.dataset.action;
    if (action === "scroll") {
      document.querySelector(li.dataset.target)?.scrollIntoView({ behavior: "smooth" });
    } else if (action === "copy") {
      navigator.clipboard?.writeText(li.dataset.copy);
    } else if (action === "theme") {
      themeToggle?.click();
    }
    closeCmd();
  });
});

// One-Click Copy Buttons
document.querySelectorAll(".copy-btn[data-copy]").forEach((btn) => {
  btn.addEventListener("click", () => {
    navigator.clipboard?.writeText(btn.dataset.copy);
    const orig = btn.textContent;
    btn.textContent = "Copied!";
    setTimeout(() => (btn.textContent = orig), 1600);
  });
});

// Direct Contact Form (Mailto fallback)
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName")?.value.trim();
    const subject = document.getElementById("senderSubject")?.value.trim();
    const message = document.getElementById("senderMessage")?.value.trim();
    if (formStatus) {
      formStatus.textContent = `Thanks ${name}! Opening your mail client...`;
    }
    window.location.href = `mailto:preethivaraganti@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  });
}
