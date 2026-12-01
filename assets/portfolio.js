"use strict";

document.documentElement.classList.add("js");

const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  navigation.classList.toggle("is-open", open);
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".topbar")) setMenu(false);
});
window.matchMedia("(max-width: 720px)").addEventListener("change", () => setMenu(false));

const tabs = document.querySelector(".tabs");
const controls = Array.from(tabs.querySelectorAll("button"));
const panels = controls.map((control) => document.getElementById(control.dataset.panel));
tabs.setAttribute("role", "tablist");

function selectTab(index) {
  controls.forEach((control, position) => {
    const selected = position === index;
    control.setAttribute("aria-selected", String(selected));
    control.tabIndex = selected ? 0 : -1;
    panels[position].hidden = !selected;
  });
}

controls.forEach((control, index) => {
  const panel = panels[index];
  control.setAttribute("role", "tab");
  control.setAttribute("aria-controls", panel.id);
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", control.id);
  panel.tabIndex = 0;
  control.addEventListener("click", () => selectTab(index));
  control.addEventListener("keydown", (event) => {
    const last = controls.length - 1;
    const next = { ArrowRight: (index + 1) % controls.length, ArrowLeft: (index + last) % controls.length, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectTab(next);
    controls[next].focus();
  });
});
function showLinkedPanel() {
  const index = panels.findIndex((panel) => "#" + panel.id === location.hash);
  if (index !== -1) selectTab(index);
}
selectTab(0);
showLinkedPanel();
window.addEventListener("hashchange", showLinkedPanel);
tabs.closest(".qualifications").classList.add("tabbed");
tabs.hidden = false;

const email = document.querySelector(".email-row a");
const copy = document.querySelector(".copy");
const status = document.querySelector(".copy-status");
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      status.textContent = "Email address copied.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Email selected. Use your device’s copy command.";
    }
  });
}

