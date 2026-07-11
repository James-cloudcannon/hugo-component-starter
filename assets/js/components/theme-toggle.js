let mediaListenerBound = false;

function getTheme() {
	return document.documentElement.getAttribute("data-theme") || "light";
}

function labelFor(theme) {
	return theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
}

function updateLabels(theme) {
	document.querySelectorAll(".theme-toggle").forEach((btn) => {
		btn.setAttribute("aria-label", labelFor(theme));
	});
}

function setTheme(theme) {
	const root = document.documentElement;
	root.setAttribute("data-theme", theme);
	root.setAttribute("data-theme-toggled", "");
	localStorage.setItem("theme", theme);
	updateLabels(theme);
}

function bindMediaListener() {
	if (mediaListenerBound) return;
	mediaListenerBound = true;

	matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
		if (!localStorage.getItem("theme")) {
			setTheme(e.matches ? "dark" : "light");
		}
	});
}

export function init(el) {
	bindMediaListener();

	if (!(el instanceof HTMLElement)) return;
	if (el.dataset.themeToggleInitialized === "true") return;
	el.dataset.themeToggleInitialized = "true";

	el.setAttribute("aria-label", labelFor(getTheme()));

	el.addEventListener("click", () => {
		setTheme(getTheme() === "dark" ? "light" : "dark");
	});
}
