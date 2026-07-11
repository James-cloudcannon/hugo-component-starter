let barGlobalHandlersBound = false;

function updateAriaStates(toggle, isExpanded) {
	const contentId = toggle.getAttribute("aria-controls");
	const content = document.getElementById(contentId || "");
	const triggerId = toggle.getAttribute("id");
	const barRoot = toggle.closest(".bar");
	const toggleBtn = barRoot?.querySelector(`label.nav-item-toggle-btn[for="${triggerId}"]`);
	const fullTrigger =
		barRoot?.querySelector(`label.nav-item-trigger:not(.nav-item-toggle-btn)[for="${triggerId}"]`) ??
		null;

	toggle.setAttribute("aria-expanded", isExpanded.toString());

	if (content) {
		content.setAttribute("aria-hidden", (!isExpanded).toString());
		content.querySelectorAll(".nav-item-nested").forEach((nested) => {
			nested.setAttribute("aria-hidden", (!isExpanded).toString());
		});
	}

	if (toggleBtn) {
		toggleBtn.setAttribute("aria-expanded", isExpanded.toString());
	}
	if (fullTrigger) {
		fullTrigger.setAttribute("aria-expanded", isExpanded.toString());
	}
}

function handleToggleChange(e) {
	const target = e.target;

	if (target.type !== "checkbox") {
		updateAriaStates(target, target.checked);
		return;
	}

	const barNav = target.closest(".bar");
	updateAriaStates(target, target.checked);

	if (target.checked && barNav) {
		barNav.querySelectorAll(".nav-item-toggle[type='checkbox']").forEach((checkbox) => {
			if (checkbox !== target && checkbox.checked) {
				checkbox.checked = false;
				updateAriaStates(checkbox, false);
			}
		});
	}
}

function handleTriggerClick(e) {
	const label = e.currentTarget;
	const toggle = document.getElementById(label.getAttribute("for") || "");

	if (toggle?.checked) {
		e.preventDefault();
		toggle.checked = false;
		toggle.dispatchEvent(new Event("change"));
	}
}

function handleKeydown(e) {
	if (e.key !== "Enter" && e.key !== " ") return;

	e.preventDefault();
	const label = e.currentTarget;
	const toggle = document.getElementById(label.getAttribute("for") || "");

	if (toggle) {
		toggle.checked = !toggle.checked;
		toggle.dispatchEvent(new Event("change"));
	}
}

function bindGlobalHandlers() {
	if (barGlobalHandlersBound) return;
	barGlobalHandlersBound = true;

	document.addEventListener("click", (e) => {
		const target = e.target;
		if (!target) return;

		const clickedBar = target.closest(".bar");

		if (!clickedBar) {
			document.querySelectorAll(".bar .nav-item-toggle").forEach((checkbox) => {
				if (checkbox.checked) {
					checkbox.checked = false;
					updateAriaStates(checkbox, false);
				}
			});
		}
	});

	document.addEventListener("keydown", (e) => {
		if (e.key === "Escape") {
			document.querySelectorAll(".bar .nav-item-toggle").forEach((toggle) => {
				if (toggle.checked) {
					toggle.checked = false;
					updateAriaStates(toggle, false);
				}
			});
		}
	});
}

export function init(el) {
	bindGlobalHandlers();

	if (!(el instanceof HTMLElement)) return;
	if (el.dataset.barInitialized === "true") return;
	el.dataset.barInitialized = "true";

	el.querySelectorAll(".nav-item-toggle").forEach((toggle) => {
		updateAriaStates(toggle, toggle.checked);
		toggle.addEventListener("change", handleToggleChange);
	});

	el.querySelectorAll(".nav-item-toggle-btn").forEach((trigger) => {
		trigger.addEventListener("click", handleTriggerClick);
		trigger.addEventListener("keydown", handleKeydown);
	});

	el.querySelectorAll(".nav-item.has-children > .nav-item-trigger").forEach((trigger) => {
		trigger.addEventListener("click", handleTriggerClick);
		trigger.addEventListener("keydown", handleKeydown);
	});

	el.querySelectorAll(".nav-item-content, .nav-item-nested").forEach((content) => {
		content.addEventListener("click", (e) => {
			const target = e.target;
			if (!target.closest(".nav-item-trigger") && !target.closest(".nav-item-link")) {
				e.stopPropagation();
			}
		});
	});
}
