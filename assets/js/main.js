import "@choctawnationofoklahoma/lite-vimeo";
import "@justinribeiro/lite-youtube";
import { init as bar } from "./components/bar.js";
import { init as carousel } from "./components/carousel.js";
import { init as contentSelector } from "./components/content-selector.js";
import { init as counter } from "./components/counter.js";
import { init as imageCarousel } from "./components/image-carousel.js";
import { init as mobile } from "./components/mobile.js";
import { init as modal } from "./components/modal.js";
import { init as range } from "./components/range.js";
import { init as side } from "./components/side.js";
import { init as themeToggle } from "./components/theme-toggle.js";
import { init as videoModal } from "./components/video-modal.js";

const initializers = {
	bar,
	carousel,
	"content-selector": contentSelector,
	counter,
	"image-carousel": imageCarousel,
	mobile,
	modal,
	range,
	side,
	"theme-toggle": themeToggle,
	"video-modal": videoModal,
};

export function registerInit(name, fn) {
	initializers[name] = fn;
	initWithin(document.body);
}

function initWithin(root) {
	for (const [name, fn] of Object.entries(initializers)) {
		const matches = root.querySelectorAll(`[data-init="${name}"]`);
		const targets = root instanceof HTMLElement && root.dataset.init === name
			? [root, ...matches]
			: matches;
		for (const el of targets) {
			if (el.dataset.initialized === undefined) {
				el.dataset.initialized = "";
				fn(el);
			}
		}
	}
}

initWithin(document.body);

new MutationObserver((mutations) => {
	for (const mutation of mutations) {
		for (const node of mutation.addedNodes) {
			if (node instanceof HTMLElement) {
				initWithin(node);
			}
		}
	}
}).observe(document.body, { childList: true, subtree: true });
