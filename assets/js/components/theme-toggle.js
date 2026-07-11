const themedSelector =
	'[data-theme="light"]:not([data-theme-lock]), [data-theme="dark"]:not([data-theme-lock])';

let mediaListenerBound = false;

function flipTheme(theme) {
	return theme === "dark" ? "light" : "dark";
}

function applyTheme(doc, theme) {
	const root = doc.documentElement;
	const rootDefaultTheme =
		root.getAttribute("data-default-theme") ||
		root.getAttribute("data-theme") ||
		"light";
	const isToggled = theme !== rootDefaultTheme;
	const themedElements = new Set([
		root,
		...doc.querySelectorAll(themedSelector),
	]);

	themedElements.forEach((element) => {
		const defaultTheme =
			element.getAttribute("data-default-theme") ||
			element.getAttribute("data-theme");

		if (defaultTheme === "light" || defaultTheme === "dark") {
			element.setAttribute("data-default-theme", defaultTheme);
			element.setAttribute(
				"data-theme",
				isToggled ? flipTheme(defaultTheme) : defaultTheme,
			);
		}
	});

	root.toggleAttribute("data-theme-toggled", isToggled);
}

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
	applyTheme(document, theme);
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

	applyTheme(document, getTheme());
	el.setAttribute("aria-label", labelFor(getTheme()));

	el.addEventListener("click", () => {
		setTheme(getTheme() === "dark" ? "light" : "dark");
	});
}
