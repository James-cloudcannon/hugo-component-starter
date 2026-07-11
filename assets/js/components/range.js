export function init(el) {
	const input = el.querySelector(".range-input");
	const output = el.querySelector(".range-value");
	if (!input) return;

	input.addEventListener("input", () => {
		const min = Number(input.min) || 0;
		const max = Number(input.max) || 100;
		const val = Number(input.value);
		const pct = ((val - min) / (max - min)) * 100;
		input.style.setProperty("--range-pct", `${pct}%`);
		if (output) output.value = input.value;
	});
}
