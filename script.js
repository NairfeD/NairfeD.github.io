// ---------- Theme ----------
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  htmlEl.setAttribute("data-theme", theme);
  localStorage.setItem("porto-theme", theme);
  if (themeToggle) themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
}

// Saved choice wins; otherwise follow the OS preference on first visit.
const savedTheme = localStorage.getItem("porto-theme");
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (systemPrefersDark ? "dark" : "light"));

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });
}

// ---------- Mobile menu ----------
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ---------- Case study filter ----------
const filterBtns = document.querySelectorAll(".filter-btn");
const caseCards = document.querySelectorAll(".case-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");

    const filter = btn.dataset.filter;
    caseCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
      // keep the details panel from staying open on a hidden card
      if (!match) card.querySelector(".case-dive")?.removeAttribute("open");
    });

    if (reduceMotion) return;
    let i = 0;
    caseCards.forEach((card) => {
      card.classList.remove("pop");
      if (!card.classList.contains("hidden")) {
        card.classList.add("in");
        card.style.setProperty("--d", i++);
        void card.offsetWidth;
        card.classList.add("pop");
      }
    });
  });
});

// ---------- Copy email ----------
const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyFeedback = document.getElementById("copyFeedback");

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyFeedback.textContent = `Copied "${email}" to clipboard.`;
    } catch {
      copyFeedback.textContent = `Please copy manually: ${email}`;
    }
    setTimeout(() => {
      copyFeedback.textContent = "";
    }, 3000);
  });
}

// ---------- WhatsApp ----------
// Number is stored encoded (reversed + base64) and only assembled on click,
// so it never appears as plain text in the page source.
const waBtn = document.getElementById("waBtn");
if (waBtn) {
  waBtn.addEventListener("click", () => {
    const num = atob(waBtn.dataset.wa).split("").reverse().join("");
    const msg = encodeURIComponent(
      "Hi Defrian, I came across your portfolio and would like to discuss an opportunity."
    );
    window.open(`https://wa.me/${num}?text=${msg}`, "_blank", "noopener");
  });
}

// ---------- Contact form ----------
// No backend: the form composes a mailto: so it always works.
// To switch to a real endpoint, set the <form action> to a Formspree/Netlify
// URL and replace this handler with a normal fetch() submit.
const contactForm = document.getElementById("contactForm");
const formHint = document.getElementById("formHint");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const data = new FormData(contactForm);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = encodeURIComponent(`Portfolio enquiry — ${name || "Website"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);

    window.location.href = `mailto:defady92@gmail.com?subject=${subject}&body=${body}`;
    if (formHint) formHint.textContent = "Opening your mail app…";
  });
}

// ---------- Active nav link on scroll ----------
const navItems = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navItems.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  document.querySelectorAll("main section[id]").forEach((sec) => navObserver.observe(sec));
}

// ---------- Footer year ----------
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ---------- Motion ----------
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Split hero name into words for the mask reveal
const heroTitle = document.querySelector(".hero h1");
if (heroTitle) {
  const words = heroTitle.textContent.trim().split(/\s+/);
  heroTitle.setAttribute("aria-label", words.join(" "));
  heroTitle.innerHTML = words
    .map((w, i) => `<span class="word" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`)
    .join(" ");
}

document.querySelectorAll(".snapshot-list > div").forEach((row, i) => row.style.setProperty("--i", i));

// Hero photo: mark ready after entrance, then tilt toward the cursor
const heroPhoto = document.querySelector(".hero-photo");
if (heroPhoto) {
  const markReady = () => heroPhoto.classList.add("ready");
  if (reduceMotion) markReady();
  else
    heroPhoto.addEventListener("animationend", (e) => {
      if (e.animationName === "photo-focus") markReady();
    });

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (finePointer && !reduceMotion) {
    heroPhoto.addEventListener("pointermove", (e) => {
      if (!heroPhoto.classList.contains("ready")) return;
      const r = heroPhoto.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      heroPhoto.classList.add("is-hover");
      heroPhoto.style.setProperty("--rx", `${((x - 0.5) * 8).toFixed(2)}deg`);
      heroPhoto.style.setProperty("--ry", `${((0.5 - y) * 8).toFixed(2)}deg`);
      heroPhoto.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      heroPhoto.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    });
    heroPhoto.addEventListener("pointerleave", () => {
      heroPhoto.classList.remove("is-hover");
      heroPhoto.style.setProperty("--rx", "0deg");
      heroPhoto.style.setProperty("--ry", "0deg");
    });
  }
}

// Scroll progress bar
const progressEl = document.getElementById("scrollProgress");
let progressTicking = false;

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  if (progressEl) progressEl.style.setProperty("--progress", p.toFixed(4));
  progressTicking = false;
}

if (progressEl) {
  window.addEventListener(
    "scroll",
    () => {
      if (!progressTicking) {
        progressTicking = true;
        requestAnimationFrame(updateProgress);
      }
    },
    { passive: true }
  );
  updateProgress();
}

// Scroll reveal (staggered within each group)
const revealGroups = [
  ".section-head",
  ".summary-body > *",
  ".summary-sidebar",
  ".timeline-item",
  ".case-card",
  ".quote-card",
  ".skill-panel",
  ".cred-panel",
  ".contact-banner",
];

const revealTargets = [];
revealGroups.forEach((sel) => {
  document.querySelectorAll(sel).forEach((el, i) => {
    el.setAttribute("data-reveal", "");
    el.style.setProperty("--d", i % 4);
    revealTargets.push(el);
  });
});

if (!reduceMotion && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.classList.add("in");
          revealObserver.unobserve(el);
          // drop the stagger delay afterwards so hover effects respond instantly
          setTimeout(() => el.style.setProperty("--d", 0), 1300);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  revealTargets.forEach((el) => revealObserver.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("in"));
}

// KPI count-up
function countUp(el) {
  const original = el.textContent;
  const match = original.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return;
  const [, prefix, numStr, suffix] = match;
  const target = parseFloat(numStr);
  const decimals = (numStr.split(".")[1] || "").length;
  const from = decimals ? Math.max(target - 3, 0) : 0;
  const duration = 1400;
  const start = performance.now();

  function frame(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 4);
    const value = from + (target - from) * eased;
    el.textContent = prefix + value.toFixed(decimals) + suffix;
    if (t < 1) requestAnimationFrame(frame);
    else el.textContent = original;
  }
  requestAnimationFrame(frame);
}

if (!reduceMotion) {
  const kpiNums = document.querySelectorAll(".kpi-num");
  setTimeout(() => kpiNums.forEach(countUp), 1000);
}
