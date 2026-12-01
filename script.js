/* ===== CareerGuide | script.js ===== */

/* ---------- 1. Icons (inline SVG so no internet/library is needed) ---------- */
const ICONS = {
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  pen: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  trending: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  video: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>'
};

function svg(name) {
  return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
}
function renderIcons(root) {
  (root || document).querySelectorAll("[data-icon]").forEach(function (el) {
    el.innerHTML = svg(el.dataset.icon);
  });
}

/* ---------- 2. Career data ---------- */
const CAREERS = [
  { id: "software", name: "Software & IT", icon: "code", color: "#2563eb",
    desc: "Build apps, systems, and infrastructure that power the digital world across every industry.",
    salary: "$70k - $180k+", growth: "25% growth by 2032",
    skills: ["Programming", "Cloud Computing", "Data Structures", "DevOps"] },
  { id: "healthcare", name: "Healthcare", icon: "heart", color: "#10b981",
    desc: "Improve lives through medicine, nursing, research, and allied health professions.",
    salary: "$55k - $250k+", growth: "18% growth by 2032",
    skills: ["Patient Care", "Medical Knowledge", "Empathy", "Critical Thinking"] },
  { id: "creative", name: "Creative Arts", icon: "pen", color: "#f97316",
    desc: "Express ideas through graphic design, film, animation, writing, and digital media.",
    salary: "$40k - $120k+", growth: "12% growth by 2032",
    skills: ["Design", "Storytelling", "Visual Communication", "Creativity"] },
  { id: "business", name: "Business & Finance", icon: "briefcase", color: "#6366f1",
    desc: "Lead teams, manage money, and shape strategy in companies of every size.",
    salary: "$60k - $200k+", growth: "15% growth by 2032",
    skills: ["Strategy", "Communication", "Analytics", "Leadership"] },
  { id: "engineering", name: "Engineering", icon: "tool", color: "#0ea5e9",
    desc: "Design and build machines, structures, and systems that solve real-world problems.",
    salary: "$65k - $170k+", growth: "10% growth by 2032",
    skills: ["Problem Solving", "Mathematics", "CAD Tools", "Project Planning"] },
  { id: "marketing", name: "Marketing", icon: "trending", color: "#ec4899",
    desc: "Grow brands and connect with audiences through content, data, and digital campaigns.",
    salary: "$45k - $150k+", growth: "14% growth by 2032",
    skills: ["SEO", "Content Strategy", "Social Media", "Analytics"] }
];

/* ---------- 3. Explore Careers: build cards + filter ---------- */
const grid = document.getElementById("careerGrid");

function renderCareers(filter) {
  const list = filter === "all" ? CAREERS : CAREERS.filter(function (c) { return c.id === filter; });
  grid.innerHTML = list.map(function (c) {
    return (
      '<article class="career-card" style="--accent:' + c.color + '">' +
        '<div class="career-icon"><span class="ico">' + svg(c.icon) + "</span></div>" +
        "<h3>" + c.name + "</h3>" +
        "<p>" + c.desc + "</p>" +
        '<div class="row salary"><span>AVG. SALARY</span><b>' + c.salary + "</b></div>" +
        '<div class="row growth"><span>GROWTH</span><b>' + c.growth + "</b></div>" +
        '<div class="skills-title">KEY SKILLS</div>' +
        '<div class="tags">' + c.skills.map(function (s) { return "<span>" + s + "</span>"; }).join("") + "</div>" +
      "</article>"
    );
  }).join("");
}

document.getElementById("filters").addEventListener("click", function (e) {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
  btn.classList.add("active");
  renderCareers(btn.dataset.filter);
});

/* ---------- 4. Career Quiz ---------- */
const QUESTIONS = [
  { q: "Which activity sounds most exciting to you?",
    options: [["Building apps or websites", "software"], ["Helping people stay healthy", "healthcare"],
              ["Creating visual or written art", "creative"], ["Leading a team or business", "business"]] },
  { q: "How do you prefer to solve problems?",
    options: [["With logic and code", "software"], ["By understanding people", "healthcare"],
              ["Through design and creativity", "creative"], ["With data and strategy", "business"]] },
  { q: "What kind of impact do you want to make?",
    options: [["Shape the future with technology", "software"], ["Directly improve lives", "healthcare"],
              ["Influence culture and stories", "creative"], ["Grow businesses and economies", "business"]] }
];

const RESULTS = {
  software: { title: "Software & IT", icon: "code",
    text: "You thrive on logic, building, and technology. A career in software development or IT could be your perfect fit." },
  healthcare: { title: "Healthcare", icon: "heart",
    text: "You care about people and well-being. Healthcare offers meaningful work with a direct, positive impact." },
  creative: { title: "Creative Arts", icon: "pen",
    text: "You love expressing ideas. Design, media, and storytelling careers let you turn creativity into a profession." },
  business: { title: "Business & Finance", icon: "briefcase",
    text: "You enjoy leading and strategic thinking. Business and finance can turn that into a rewarding career." }
};

let current = 0;
let answers = [];

const quizQuestion = document.getElementById("quizQuestion");
const quizResult = document.getElementById("quizResult");
const quizText = document.getElementById("quizText");
const quizOptions = document.getElementById("quizOptions");
const quizCount = document.getElementById("quizCount");
const quizPercent = document.getElementById("quizPercent");
const progressBar = document.getElementById("progressBar");

function showQuestion() {
  const item = QUESTIONS[current];
  const percent = Math.round((current / QUESTIONS.length) * 100);
  quizCount.textContent = "Question " + (current + 1) + " of " + QUESTIONS.length;
  quizPercent.textContent = percent + "%";
  progressBar.style.width = percent + "%";
  quizText.textContent = item.q;
  quizOptions.innerHTML = "";
  item.options.forEach(function (opt) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "option";
    b.textContent = opt[0];
    b.addEventListener("click", function () { chooseOption(opt[1]); });
    quizOptions.appendChild(b);
  });
}

function chooseOption(category) {
  answers.push(category);
  current++;
  if (current < QUESTIONS.length) showQuestion();
  else showResult();
}

function showResult() {
  // count the votes for each category and pick the highest (first answer wins a tie)
  const tally = {};
  answers.forEach(function (a) { tally[a] = (tally[a] || 0) + 1; });
  let best = answers[0];
  Object.keys(tally).forEach(function (k) { if (tally[k] > tally[best]) best = k; });

  const r = RESULTS[best];
  document.getElementById("resultTitle").textContent = r.title;
  document.getElementById("resultText").textContent = r.text;
  document.getElementById("resultIcon").innerHTML = svg(r.icon);
  quizQuestion.hidden = true;
  quizResult.hidden = false;
}

document.getElementById("retakeQuiz").addEventListener("click", function () {
  current = 0;
  answers = [];
  quizResult.hidden = true;
  quizQuestion.hidden = false;
  showQuestion();
});

/* ---------- 5. Counseling form validation ---------- */
const form = document.getElementById("counselForm");
const success = document.getElementById("formSuccess");

function setError(id, message) {
  const field = document.getElementById(id).closest(".field");
  field.classList.toggle("invalid", Boolean(message));
  field.querySelector(".error").textContent = message || "";
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  success.hidden = true;
  let ok = true;

  const name = form.name.value.trim();
  const level = form.level.value;
  const field = form.field.value;
  const email = form.email.value.trim();

  setError("name", name ? "" : "Please enter your full name."); if (!name) ok = false;
  setError("level", level ? "" : "Please select your education level."); if (!level) ok = false;
  setError("field", field ? "" : "Please select a target field."); if (!field) ok = false;
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  setError("email", emailOk ? "" : "Please enter a valid email address."); if (!emailOk) ok = false;

  if (ok) {
    success.hidden = false;
    form.reset();
  }
});

/* ---------- 6. Navbar: mobile menu + shadow on scroll ---------- */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", function () {
  const open = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.addEventListener("click", function (e) {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
  }
});
window.addEventListener("scroll", function () {
  document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 10);
});

/* ---------- 7. Hero numbers count up once ---------- */
function countUp(el) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  const start = performance.now();
  const duration = 1200;
  function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * t) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ---------- 8. Start everything ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
renderIcons();
renderCareers("all");
showQuestion();
document.querySelectorAll("[data-count]").forEach(countUp);
