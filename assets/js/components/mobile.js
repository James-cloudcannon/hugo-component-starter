function getOrCreateOverlaysContainer() {
	let container = document.getElementById("overlays-container");
	if (!container) {
		container = document.createElement("div");
		container.id = "overlays-container";
		container.style.cssText = "position: relative; z-index: 9999;";
		document.body.insertBefore(container, document.body.firstChild);
	}
	return container;
}

export function init(nav) {
	if (!(nav instanceof HTMLElement)) return;
	if (nav.dataset.mobileInitialized === "true") return;
	nav.dataset.mobileInitialized = "true";

	nav.classList.add("js-enabled");

	const overlaysContainer = getOrCreateOverlaysContainer();
	overlaysContainer.appendChild(nav);

	const toggleId = nav.getAttribute("data-toggle-id");
	const toggle = document.getElementById(toggleId);
	const hamburger = document.querySelector(`label[for="${toggleId}"].nav-hamburger`);

	function handleNavToggle(isOpen) {
		if (isOpen) {
			nav.setAttribute("aria-hidden", "false");
			nav.style.transform = "translateX(0)";
			document.body.style.overflow = "hidden";
			nav.querySelector(".mobile-close")?.focus();
		} else {
			nav.setAttribute("aria-hidden", "true");
			nav.style.transform = "translateX(-100%)";
			document.body.style.overflow = "";
			hamburger?.focus();
		}
	}

	if (hamburger && toggle) {
		const toggleHandler = (e) => {
			e.preventDefault();
			e.stopPropagation();
			toggle.checked = !toggle.checked;
			handleNavToggle(toggle.checked);
		};

		hamburger.addEventListener("click", toggleHandler);
		hamburger.addEventListener("keydown", (e) => {
			if (e.key === "Enter" || e.key === " ") {
				toggleHandler(e);
			}
		});
	}

	const closeButton = nav.querySelector(".mobile-close");
	if (closeButton && toggle) {
		const closeHandler = (e) => {
			e.preventDefault();
			e.stopPropagation();
			toggle.checked = false;
			handleNavToggle(false);
		};

		closeButton.addEventListener("click", closeHandler);
		closeButton.addEventListener("keydown", (e) => {
			if (e.key === "Enter" || e.key === " ") {
				closeHandler(e);
			}
		});
	}

	if (toggle) {
		toggle.addEventListener("change", (e) => {
			handleNavToggle(e.target.checked);
		});
	}

	const handleDropdownToggle = (e) => {
		const trigger = e.target?.closest(".nav-item-trigger");
		if (!trigger) return;

		const radioName = trigger.getAttribute("for");
		let dropdownToggle = null;

		if (radioName) {
			dropdownToggle = document.getElementById(radioName);
		} else {
			const parent = trigger.closest(".nav-item");
			dropdownToggle = parent?.querySelector(".nav-item-toggle");
		}

		if (dropdownToggle) {
			e.preventDefault();
			dropdownToggle.checked = !dropdownToggle.checked;
			dropdownToggle.dispatchEvent(new Event("change"));
		}
	};

	nav.addEventListener("click", handleDropdownToggle);
	nav.addEventListener("keydown", (e) => {
		if (e.key === "Enter" || e.key === " ") {
			handleDropdownToggle(e);
		}
	});

	document.addEventListener("keydown", (e) => {
		if (e.key === "Escape" && toggle?.checked) {
			toggle.checked = false;
			handleNavToggle(false);
		}
	});
}
