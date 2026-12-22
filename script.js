// Footer Year
const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// Scroll Progress Bar
const scrollProgress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  if (!scrollProgress) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = `${docHeight > 0 ? (scrollTop / docHeight) * 100 : 0}%`;
});

// Scroll Reveal
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Theme Toggle
const themeToggle = document.getElementById("themeToggle");
const themeToggleMobile = document.getElementById("themeToggleMobile");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);
  const icon = theme === "dark" ? "&#9728;" : "&#9790;";
  if (themeIcon) themeIcon.innerHTML = icon;
  if (themeToggleMobile) themeToggleMobile.innerHTML = icon;
  if (themeLabel) themeLabel.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
}

applyTheme(localStorage.getItem("portfolio-theme") || "dark");

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
}

themeToggle?.addEventListener("click", toggleTheme);
themeToggleMobile?.addEventListener("click", toggleTheme);

// Mobile Sidebar Toggle
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
menuToggle?.addEventListener("click", () => {
  sidebar?.classList.toggle("open");
});

// Active Sidebar Nav Highlighting
const navItems = document.querySelectorAll(".sidebar-nav .nav-item");
navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((n) => n.classList.remove("active"));
    item.classList.add("active");
    sidebar?.classList.remove("open");
  });
});

// Expandable Case Study Details
document.querySelectorAll(".expand-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.target);
    if (!target) return;
    const isOpen = target.classList.toggle("open");
    btn.textContent = isOpen ? "Hide Architecture & Impact −" : "Show Architecture & Impact +";
  });
});

// One-Click Copy
document.querySelectorAll(".copy-btn[data-copy]").forEach((btn) => {
  btn.addEventListener("click", () => {
    navigator.clipboard?.writeText(btn.dataset.copy);
    const orig = btn.textContent;
    btn.textContent = "Copied!";
    setTimeout(() => (btn.textContent = orig), 1500);
  });
});

// Interactive Hiring Intent Pills
const intentBtns = document.querySelectorAll("#intentPills .intent-btn");
const intentNote = document.getElementById("intentNote");
const senderSubject = document.getElementById("senderSubject");

intentBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    intentBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    if (intentNote) intentNote.textContent = btn.dataset.note;
    if (senderSubject) senderSubject.value = btn.dataset.subject;
  });
});

// Contact Form
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("senderName")?.value.trim();
  const subject = document.getElementById("senderSubject")?.value.trim();
  const message = document.getElementById("senderMessage")?.value.trim();
  if (formStatus) formStatus.textContent = `Thanks ${name}! Opening your mail client...`;
  window.location.href = `mailto:preethivaraganti@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
});
