function updateModalScrollLock() {
	const openPopovers = Array.from(document.querySelectorAll(".modal-popover")).filter((popover) =>
		popover.matches(":popover-open"),
	);
	const hasOpenModal = openPopovers.length > 0;

	document.body.toggleAttribute("data-modal-scroll-lock", hasOpenModal);
}

export function init(el) {
	const trigger = el.querySelector(".modal-trigger .button-inner");
	const popover = el.querySelector(".modal-popover");
	if (!popover) return;

	popover.addEventListener("toggle", (e) => {
		const { newState } = e;
		trigger?.setAttribute("aria-expanded", String(newState === "open"));
		updateModalScrollLock();

		if (newState === "closed" && trigger) {
			trigger.focus();
		}
	});

	updateModalScrollLock();
}
