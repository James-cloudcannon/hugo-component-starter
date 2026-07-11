export function init(sideNav) {
	if (!(sideNav instanceof HTMLElement)) return;
	if (sideNav.dataset.sideInitialized === "true") return;
	sideNav.dataset.sideInitialized = "true";

	sideNav.querySelectorAll(".nav-item-toggle").forEach((toggle) => {
		toggle.addEventListener("change", (e) => {
			const target = e.target;
			const content = document.getElementById(target.getAttribute("aria-controls") || "");
			const toggleBtn = sideNav.querySelector(`label.nav-item-toggle-btn[for="${target.id}"]`);
			const rowLabel = sideNav.querySelector(
				`label.nav-item-trigger:not(.nav-item-toggle-btn)[for="${target.id}"]`,
			);

			if (content) {
				const isOpen = target.checked;

				target.setAttribute("aria-expanded", isOpen.toString());
				content.setAttribute("aria-hidden", (!isOpen).toString());

				if (toggleBtn) {
					toggleBtn.setAttribute("aria-expanded", isOpen.toString());
				}
				if (rowLabel) {
					rowLabel.setAttribute("aria-expanded", isOpen.toString());
				}
			}
		});
	});

	function bindTriggerHandlers(trigger) {
		trigger.addEventListener("click", (e) => {
			const label = e.currentTarget;
			const toggleId = label.getAttribute("for");
			const toggleEl = document.getElementById(toggleId || "");

			if (toggleEl && toggleEl.checked) {
				e.preventDefault();
				toggleEl.checked = false;
				toggleEl.dispatchEvent(new Event("change"));
			}
		});

		trigger.addEventListener("keydown", (e) => {
			if (e.key === "Enter" || e.key === " ") {
				e.preventDefault();
				e.stopPropagation();
				const label = e.currentTarget;
				const toggleId = label.getAttribute("for");
				const toggleEl = document.getElementById(toggleId || "");

				if (toggleEl) {
					toggleEl.checked = !toggleEl.checked;
					toggleEl.dispatchEvent(new Event("change"));
				}
			}
		});
	}

	sideNav.querySelectorAll(".nav-item-toggle-btn").forEach(bindTriggerHandlers);

	sideNav
		.querySelectorAll(".nav-item.has-children > .nav-item-trigger:not(.nav-item-toggle-btn)")
		.forEach(bindTriggerHandlers);

	setTimeout(() => {
		sideNav.querySelectorAll(".nav-item-content-initial").forEach((item) => {
			item.classList.remove("nav-item-content-initial");
		});
	}, 1000);
}
