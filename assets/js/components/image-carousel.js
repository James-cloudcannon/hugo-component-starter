import EmblaCarousel from "embla-carousel";

function syncThumbnailSources(mainSlides, thumbButtons) {
	thumbButtons.forEach((btn, index) => {
		const thumbImg = btn.querySelector("img");
		const mainImg = mainSlides[index]?.querySelector("img");

		if (!thumbImg || !mainImg) return;

		const thumbSrc = thumbImg.getAttribute("src") ?? "";

		if (!thumbSrc.startsWith("/assets/")) return;

		const resolvedSrc = mainImg.getAttribute("src");

		if (resolvedSrc && resolvedSrc !== thumbSrc) {
			thumbImg.src = resolvedSrc;
		}
	});
}

export function init(carousel) {
	if (carousel.hasAttribute("data-embla-initialized")) return;

	const mainViewport = carousel.querySelector(".main-viewport");
	const mainTrack = mainViewport?.querySelector(".main-track");
	const mainSlides = mainTrack?.querySelectorAll(".main-slide");
	const thumbButtons = carousel.querySelectorAll(".thumb");

	if (!mainViewport || !mainTrack || !mainSlides?.length || !thumbButtons.length) {
		return;
	}

	syncThumbnailSources(mainSlides, thumbButtons);

	const loop = carousel.getAttribute("data-loop") !== "false";

	const mainEmbla = EmblaCarousel(mainViewport, {
		loop,
		align: "start",
		duration: 20,
		startIndex: 0,
		skipSnaps: false,
	});

	carousel.setAttribute("data-embla-initialized", "true");
	carousel.__embla = mainEmbla;

	let isInitialUpdate = true;

	const updateSelectedThumb = () => {
		const selected = mainEmbla.selectedScrollSnap();

		thumbButtons.forEach((btn, i) => {
			const isSelected = i === selected;

			btn.setAttribute("data-selected", isSelected.toString());

			if (isSelected && !isInitialUpdate) {
				btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
			}
		});

		isInitialUpdate = false;
	};

	thumbButtons.forEach((btn, index) => {
		btn.addEventListener("click", () => {
			mainEmbla.scrollTo(index);
		});
	});

	mainEmbla.on("select", updateSelectedThumb);

	const prevButton = carousel.querySelector(".arrow-prev .button-inner");
	const nextButton = carousel.querySelector(".arrow-next .button-inner");

	if (prevButton) prevButton.addEventListener("click", () => mainEmbla.scrollPrev());
	if (nextButton) nextButton.addEventListener("click", () => mainEmbla.scrollNext());

	updateSelectedThumb();
}
