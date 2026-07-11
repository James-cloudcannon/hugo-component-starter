export function init(el) {
	const counters = el.querySelectorAll(".number");
	if (!counters.length) return;

	const io = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					animateCounter(entry.target);
					io.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.6 }
	);

	counters.forEach((counter) => io.observe(counter));

	function animateCounter(element) {
		if (element.dataset.hasRun) return;
		element.dataset.hasRun = "true";

		const start = parseFloat(element.dataset.start || "0");
		const target = parseFloat(element.dataset.target || "0");
		const duration = parseInt(element.dataset.duration || "2000", 10);

		let startTime = null;

		function step(ts) {
			if (!startTime) startTime = ts;
			const progress = Math.min((ts - startTime) / duration, 1);
			const value = start + (target - start) * progress;
			element.textContent = Math.floor(value).toLocaleString();
			if (progress < 1) requestAnimationFrame(step);
		}

		requestAnimationFrame(step);
	}
}
