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


/* abu-elias-cursor-reveal: fake cursors reveal hero elements (dark-theme tuned) */
(() => {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const start = () => {
    const originals = new Map();
    const cursors = [];
    const timers = [];
    let done = false;
    const cleanup = () => {
      if (done) return;
      done = true;
      timers.forEach((t) => { clearTimeout(t); clearInterval(t); });
      cursors.forEach((c) => c.remove());
      originals.forEach((orig, el) => {
        el.style.opacity = orig.opacity;
        el.style.transition = orig.transition;
      });
    };
    try {
      timers.push(setTimeout(cleanup, 6000));
      const selectors = [
        ".site-header",
        ".hero .eyebrow",
        ".hero-title",
        ".hero-role",
        ".hero-tagline",
        ".hero-quote",
        ".hero-actions > *",
        ".hero-visual .portrait-card",
        ".hero-visual .code-card",
        ".hero-badges .chip"
      ];
      const seen = new Set();
      const elements = [];
      selectors.forEach((sel) => {
        document.querySelectorAll(sel).forEach((el) => {
          if (seen.has(el) || elements.length >= 18) return;
          const rect = el.getBoundingClientRect();
          const style = window.getComputedStyle(el);
          const visible = rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight && style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity) !== 0;
          if (!visible) return;
          seen.add(el);
          elements.push(el);
        });
      });
      if (!elements.length) { cleanup(); return; }
      elements.forEach((el) => {
        originals.set(el, { opacity: el.style.opacity, transition: el.style.transition });
        el.style.transition = "opacity 0.6s ease";
        el.style.opacity = "0";
      });
      const move = (cursor, x, y) => {
        cursor.style.left = x + "px";
        cursor.style.top = y + "px";
        cursor.style.transform = "rotate(" + (Math.random() * 70 - 35) + "deg)";
      };
      for (let i = 0; i < 18; i++) {
        const cursor = document.createElement("div");
        cursor.textContent = "\u27A4";
        cursor.setAttribute("aria-hidden", "true");
        cursor.style.cssText = "position:fixed;z-index:99999;pointer-events:none;color:#38bdf8;font-size:28px;line-height:1;text-shadow:0 0 8px rgba(56,189,248,.95),0 0 18px rgba(168,85,247,.85),0 0 30px rgba(59,130,246,.7);transition:left .85s cubic-bezier(.22,1,.36,1),top .85s cubic-bezier(.22,1,.36,1),transform .85s ease;will-change:left,top,transform;";
        move(cursor, Math.random() * window.innerWidth, Math.random() * window.innerHeight);
        document.body.appendChild(cursor);
        cursors.push(cursor);
      }
      const wander = setInterval(() => {
        cursors.forEach((cursor) => move(cursor, Math.random() * window.innerWidth, Math.random() * Math.min(window.innerHeight, 720)));
      }, 300);
      timers.push(wander);
      elements.forEach((el, index) => {
        timers.push(setTimeout(() => {
          try {
            const rect = el.getBoundingClientRect();
            const cursor = cursors[index % cursors.length];
            if (cursor) move(cursor, rect.left + rect.width / 2, rect.top + Math.min(rect.height / 2, 40));
            const orig = originals.get(el);
            el.style.opacity = (orig && orig.opacity) || "1";
          } catch (err) { cleanup(); }
        }, 400 + index * 220));
      });
      timers.push(setTimeout(cleanup, Math.max(4200, 400 + elements.length * 220 + 600)));
    } catch (err) {
      cleanup();
    }
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
