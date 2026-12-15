"use strict";
const GITHUB_USER = "RiyadhAlwah";

const SKILLS = [
  ["🐍", "Python"], ["✈️", "Telegram Bot Development"], ["💬", "WhatsApp Bot Development"],
  ["🤖", "AI Integration"], ["🔌", "REST APIs"], ["⚡", "FastAPI"],
  ["🧱", "Laravel"], ["📱", "Flutter"], ["🟨", "JavaScript"],
  ["🗄️", "SQL"], ["⚙️", "Automation"], ["🖥️", "Backend Development"]
];

const I18N = {
  en: {
    navAbout: "About", navSkills: "Skills", navProjects: "Projects", navActivity: "GitHub", navContact: "Contact",
    heroEyebrow: "Yemeni Software Developer 🇾🇪",
    heroRole: "Software Developer | Bot Developer | AI Enthusiast",
    heroTagline: "Building intelligent bots, automation systems, and software solutions.",
    heroTelegram: "Telegram", heroProjects: "View Projects",
    statRepos: "Public Repositories", statFollowers: "Followers", statFollowing: "Following",
    aboutTitle: "About Me",
    aboutP1: "I'm Riyadh Alwah (رياض علوه), known as 𝔸𝕓𝕦 𝔼𝕝𝕚𝕒𝕤 — a Yemeni software developer focused on Python, Telegram bots, WhatsApp automation, artificial intelligence, and API integrations.",
    aboutP2: "I build practical software: bots that serve real users, automation systems that remove repetitive work, and backend applications that connect services together. I also share Arabic content about AI, bots, and automation so other developers can build faster.",
    skillsTitle: "Skills", projectsTitle: "Featured Projects",
    project1Desc: "Arabic Flutter app for daily routines — tasks, prayers, adhkar, fitness, habits, and reports.",
    project2Desc: "Arabic API documentation for an automated USDT ↔ Yemeni Riyal broker bot: pricing, orders, wallets, withdrawals, and notifications.",
    viewRepo: "View Repository →", allReposTitle: "All Public Repositories",
    activityTitle: "GitHub Activity", viewProfile: "View full GitHub profile →",
    contactTitle: "Contact", loading: "Loading from GitHub…",
    footerLine: "Python • Telegram Bots • WhatsApp Bots • AI • Automation",
    noDesc: "No description yet.", updated: "Updated",
    activityFallback: "Recent activity is available on the GitHub profile."
  },
  ar: {
    navAbout: "من أنا", navSkills: "مهاراتي", navProjects: "مشاريعي", navActivity: "GitHub", navContact: "تواصل",
    heroEyebrow: "مطور برمجيات يمني 🇾🇪",
    heroRole: "مطور برمجيات | مطور بوتات | مهتم بالذكاء الاصطناعي",
    heroTagline: "أبني بوتات ذكية وأنظمة أتمتة وحلولًا برمجية عملية.",
    heroTelegram: "تيليجرام", heroProjects: "شاهد المشاريع",
    statRepos: "مستودع عام", statFollowers: "متابِع", statFollowing: "يتابع",
    aboutTitle: "من أنا؟",
    aboutP1: "أنا رياض علوه (Riyadh Alwah)، المعروف باسم 𝔸𝕓𝕦 𝔼𝕝𝕚𝕒𝕤 — مطور برمجيات يمني أركز على Python وبوتات تيليجرام وأتمتة واتساب والذكاء الاصطناعي وربط واجهات API.",
    aboutP2: "أبني برمجيات عملية: بوتات تخدم مستخدمين حقيقيين، وأنظمة أتمتة تلغي العمل المتكرر، وتطبيقات خلفية تربط الخدمات ببعضها. وأشارك محتوى عربيًا عن الذكاء الاصطناعي والبوتات والأتمتة لمساعدة المطورين على البناء أسرع.",
    skillsTitle: "مهاراتي", projectsTitle: "مشاريعي المميزة",
    project1Desc: "تطبيق Flutter عربي لتنظيم اليوم: مهام وصلوات وأذكار ولياقة وعادات وتقارير.",
    project2Desc: "توثيق API عربي لبوت وساطة آلي USDT ↔ ريال يمني: أسعار وطلبات ومحافظ وسحب وإشعارات.",
    viewRepo: "← عرض المستودع", allReposTitle: "كل المستودعات العامة",
    activityTitle: "نشاط GitHub", viewProfile: "← عرض ملف GitHub كاملًا",
    contactTitle: "تواصل معي", loading: "جارٍ التحميل من GitHub…",
    footerLine: "Python • بوتات تيليجرام • بوتات واتساب • ذكاء اصطناعي • أتمتة",
    noDesc: "لا يوجد وصف بعد.", updated: "آخر تحديث",
    activityFallback: "النشاط الأخير متاح في ملف GitHub."
  }
};

let lang = localStorage.getItem("ae-lang") || "en";
let reposCache = null, activityCache = null;

function applyLang() {
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById("langToggle").textContent = lang === "ar" ? "English" : "العربية";
  localStorage.setItem("ae-lang", lang);
  if (reposCache) renderRepos(reposCache);
  if (activityCache) renderActivity(activityCache);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.getElementById("themeToggle").textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("ae-theme", theme);
}

document.getElementById("langToggle").addEventListener("click", () => { lang = lang === "ar" ? "en" : "ar"; applyLang(); });
document.getElementById("themeToggle").addEventListener("click", () => {
  applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
});
applyTheme(localStorage.getItem("ae-theme") || "dark");

document.getElementById("skillsGrid").innerHTML = SKILLS.map(([icon, name]) =>
  `<div class="glass skill-card"><span class="skill-icon">${icon}</span><span class="skill-name">${name}</span></div>`).join("");

const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

function esc(s) { const d = document.createElement("div"); d.textContent = s == null ? "" : String(s); return d.innerHTML; }

function renderRepos(repos) {
  const grid = document.getElementById("reposGrid");
  grid.innerHTML = repos.map(r => `
    <article class="glass repo-card">
      <h4><a href="${esc(r.html_url)}" target="_blank" rel="noopener">${esc(r.name)}</a></h4>
      <p>${esc(r.description || I18N[lang].noDesc)}</p>
      <div class="repo-meta">
        ${r.language ? `<span>● ${esc(r.language)}</span>` : ""}
        <span>★ ${r.stargazers_count}</span><span>⑂ ${r.forks_count}</span>
        <span>${I18N[lang].updated} ${new Date(r.updated_at).toLocaleDateString(lang === "ar" ? "ar" : "en-GB")}</span>
      </div>
    </article>`).join("");
}

const EVENT_LABELS = {
  PushEvent: "Pushed to", CreateEvent: "Created", WatchEvent: "Starred",
  ForkEvent: "Forked", IssuesEvent: "Issue activity in", PullRequestEvent: "Pull request in",
  ReleaseEvent: "Released", PublicEvent: "Made public"
};
function renderActivity(events) {
  const list = document.getElementById("activityList");
  const items = events.filter(e => EVENT_LABELS[e.type]).slice(0, 6);
  list.innerHTML = items.length ? items.map(e => `
    <div class="activity-item"><span class="dot"></span>
      <span>${EVENT_LABELS[e.type]} <a class="project-link" href="https://github.com/${esc(e.repo.name)}" target="_blank" rel="noopener">${esc(e.repo.name)}</a></span>
      <time>${new Date(e.created_at).toLocaleDateString(lang === "ar" ? "ar" : "en-GB")}</time>
    </div>`).join("")
    : `<p class="muted">${I18N[lang].activityFallback}</p>`;
}

async function loadGitHub() {
  try {
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`),
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`),
      fetch(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=30`)
    ]);
    if (userRes.ok) {
      const u = await userRes.json();
      document.querySelector('[data-stat="repos"]').textContent = u.public_repos;
      document.querySelector('[data-stat="followers"]').textContent = u.followers;
      document.querySelector('[data-stat="following"]').textContent = u.following;
    }
    if (reposRes.ok) {
      reposCache = (await reposRes.json()).filter(r => !r.fork);
      renderRepos(reposCache);
    }
    if (eventsRes.ok) {
      activityCache = await eventsRes.json();
      renderActivity(activityCache);
    }
  } catch (err) {
    document.getElementById("reposGrid").innerHTML =
      `<p class="muted"><a class="project-link" href="https://github.com/${GITHUB_USER}?tab=repositories" target="_blank" rel="noopener">github.com/${GITHUB_USER}</a></p>`;
    document.getElementById("activityList").innerHTML = `<p class="muted">${I18N[lang].activityFallback}</p>`;
  }
}

applyLang();
loadGitHub();
