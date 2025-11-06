// script.js — Ahmed Dashboard
// Handles theme toggle, clock, session timer, form validation, skills animation, and project filtering

(function () {
  // Shortcuts
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // ----------------------------
  // 1️⃣ Mini Clock
  // ----------------------------
  function startMiniClock(selector) {
    const el = $(selector);
    if (!el) return;
    function tick() {
      const d = new Date();
      el.textContent = d.toLocaleTimeString();
    }
    tick();
    setInterval(tick, 1000);
  }

  // ----------------------------
  // 2️⃣ Session Timer
  // ----------------------------
  let sessionSeconds = 0;
  function startSessionTimer(displaySel) {
    const el = $(displaySel);
    if (!el) return;
    function fmt(s) {
      const h = String(Math.floor(s / 3600)).padStart(2, "0");
      const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
      const sec = String(s % 60).padStart(2, "0");
      return `${h}:${m}:${sec}`;
    }
    setInterval(() => {
      sessionSeconds++;
      el.textContent = fmt(sessionSeconds);
    }, 1000);
  }

  // ----------------------------
  // 3️⃣ Last Visit Tracking
  // ----------------------------
  function recordLastVisit() {
    const last = localStorage.getItem("lastVisitTime");
    const lastEl = $("#last-visit");
    if (lastEl) {
      lastEl.textContent = last
        ? new Date(parseInt(last)).toLocaleString()
        : "No previous record";
    }
    // store when leaving
    window.addEventListener("beforeunload", () => {
      localStorage.setItem("lastVisitTime", Date.now());
      localStorage.setItem("lastVisitDuration", sessionSeconds);
    });
  }

  // ----------------------------
  // 4️⃣ Theme Toggle (All Pages)
  // ----------------------------
  function initThemeSwitcher() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;

    const root = document.body;
    const savedTheme = localStorage.getItem("site-theme");
    if (savedTheme === "dark") root.classList.add("dark-mode");

    btn.addEventListener("click", () => {
      root.classList.toggle("dark-mode");
      const newTheme = root.classList.contains("dark-mode") ? "dark" : "light";
      localStorage.setItem("site-theme", newTheme);
    });
  }

  // ----------------------------
  // 5️⃣ Contact Form Validation
  // ----------------------------
  function initForm() {
    const form = $("#contact-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#name").value.trim();
      const email = $("#email").value.trim();
      const msg = $("#message").value.trim();
      const emailRe = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

      if (name.length < 2) {
        alert("Please enter a valid name (min 2 characters).");
        return;
      }
      if (!emailRe.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }
      if (msg.length < 10) {
        alert("Message must be at least 10 characters.");
        return;
      }
      alert("Message sent! (This is a demo form)");
      form.reset();
    });
  }

  // ----------------------------
  // 6️⃣ Animate Skill Bars
  // ----------------------------
  function animateSkills() {
    const bars = $$(".progress-bar");
    bars.forEach((bar) => {
      const target = parseInt(bar.dataset.target || "0", 10);
      let cur = 0;
      const id = setInterval(() => {
        cur += Math.ceil((target - cur) / 6);
        if (cur >= target) {
          cur = target;
          clearInterval(id);
        }
        bar.style.width = cur + "%";
      }, 40);
    });
  }

  // ----------------------------
  // 7️⃣ Project Filter
  // ----------------------------
  function initProjectFilter() {
    const select = $("#filter-select");
    if (!select) return;
    const cards = $$(".project-card");

    select.addEventListener("change", () => {
      const value = select.value;
      cards.forEach((card) => {
        const techs = (card.dataset.tech || "").toLowerCase().split(/\\s+/);
        card.style.display =
          value === "all" || techs.includes(value) ? "" : "none";
      });
    });
  }

  // ----------------------------
  // 8️⃣ Initialize All Features
  // ----------------------------
  document.addEventListener("DOMContentLoaded", () => {
    startMiniClock("#mini-clock");
    startSessionTimer("#session-timer");
    recordLastVisit();
    initThemeSwitcher();
    initForm();
    animateSkills();
    initProjectFilter();

    // Optional: show last session duration
    const lastDur = localStorage.getItem("lastVisitDuration");
    if (lastDur && $("#last-visit")) {
      const d = Number(lastDur);
      if (!isNaN(d)) {
        const text = `Last visit duration: ${new Date(d * 1000)
          .toISOString()
          .substr(11, 8)}`;
        const el = document.createElement("div");
        el.className = "muted";
        el.style.marginTop = "8px";
        el.textContent = text;
        $("#last-visit").insertAdjacentElement("afterend", el);
      }
    }
  });
})();
