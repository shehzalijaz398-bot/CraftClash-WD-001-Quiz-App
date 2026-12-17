"use strict";

const EXAM_CONFIG = {
  FIXED_QUESTION_COUNT: 20,
  FIXED_DURATION_SECONDS: 15 * 60,
  PASSING_PERCENTAGE: 70,
  LOW_TIME_WARNING_SECONDS: 120,
  CRITICAL_TIME_SECONDS: 30
};

const THEME_STORAGE_KEY = "cc-exam-theme";

let candidateName = "";

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach((s) => {
    s.hidden = s.id !== screenId;
  });
}

function openDashboard() {
  const dashName = document.getElementById("dash-candidate-name");
  if (dashName) {
    dashName.textContent = candidateName;
  }
  showScreen("dashboard-screen");
}

function handleRegistration(event) {
  event.preventDefault();
  const nameInput = document.getElementById("candidate-name");
  const nameError = document.getElementById("candidate-name-error");
  if (!nameInput || !nameError) return;

  const trimmedName = nameInput.value.trim();
  if (trimmedName.length < 2) {
    nameError.hidden = false;
    nameInput.focus();
    return;
  }

  nameError.hidden = true;
  candidateName = trimmedName;
  openDashboard();
}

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

function initSplash() {
  const splash = document.getElementById("splash-screen");
  if (!splash) return;
  setTimeout(() => {
    splash.classList.add("fade-out");
    setTimeout(() => {
      splash.hidden = true;
    }, 400);
  }, 850);
}

function initApp() {
  initTheme();
  initSplash();
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }

  const registrationForm = document.getElementById("registration-form");
  if (registrationForm) {
    registrationForm.addEventListener("submit", handleRegistration);
  }
}

document.addEventListener("DOMContentLoaded", initApp);
