function updatePanelAriaState(input, isSelected) {
	const tab = input.nextElementSibling;
	const panel = tab?.nextElementSibling;

	if (!(tab instanceof HTMLElement) || !(panel instanceof HTMLElement)) return;

	tab.setAttribute("aria-selected", isSelected.toString());
	panel.setAttribute("aria-hidden", (!isSelected).toString());
}

function syncContentSelectorAriaState(contentSelector) {
	const inputs = Array.from(contentSelector.querySelectorAll(".content-selector-input"));

	if (!inputs.length) return;

	let selectedInput = inputs.find((input) => input.checked);

	if (!selectedInput) {
		[selectedInput] = inputs;
		selectedInput.checked = true;
	}

	inputs.forEach((input) => {
		updatePanelAriaState(input, input === selectedInput);
	});
}

function handleInputChange(event) {
	const input = event.currentTarget;

	if (!(input instanceof HTMLInputElement)) return;

	const contentSelector = input.closest(".content-selector-items");

	if (!(contentSelector instanceof HTMLElement)) return;

	syncContentSelectorAriaState(contentSelector);
}

function handleTabKeydown(event) {
	if (!(event instanceof KeyboardEvent)) return;
	if (event.key !== "Enter" && event.key !== " ") return;

	event.preventDefault();

	const tab = event.currentTarget;

	if (!(tab instanceof HTMLLabelElement)) return;

	const inputId = tab.getAttribute("for");
	const input = inputId ? document.getElementById(inputId) : null;

	if (!(input instanceof HTMLInputElement)) return;

	input.checked = true;
	input.dispatchEvent(new Event("change", { bubbles: true }));
}

export function init(el) {
	const containers = el.matches(".content-selector-items")
		? [el]
		: Array.from(el.querySelectorAll(".content-selector-items"));

	containers.forEach((contentSelector) => {
		if (!(contentSelector instanceof HTMLElement)) return;

		syncContentSelectorAriaState(contentSelector);

		if (contentSelector.dataset.contentSelectorInitialized === "true") return;

		contentSelector.querySelectorAll(".content-selector-input").forEach((input) => {
			input.addEventListener("change", handleInputChange);
		});

		contentSelector.querySelectorAll(".content-selector-tab").forEach((tab) => {
			tab.addEventListener("keydown", handleTabKeydown);
		});

		contentSelector.dataset.contentSelectorInitialized = "true";
	});
}
