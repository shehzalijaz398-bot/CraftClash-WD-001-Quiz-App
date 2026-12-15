"use strict";

const EXAM_CONFIG = {
  FIXED_QUESTION_COUNT: 20,
  FIXED_DURATION_SECONDS: 15 * 60,
  PASSING_PERCENTAGE: 70,
  LOW_TIME_WARNING_SECONDS: 120,
  CRITICAL_TIME_SECONDS: 30
};

const THEME_STORAGE_KEY = "cc-exam-theme";

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  }
}

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "dark";
  applyTheme(savedTheme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem(THEME_STORAGE_KEY, next);
}

function initApp() {
  initTheme();
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }
}

document.addEventListener("DOMContentLoaded", initApp);
