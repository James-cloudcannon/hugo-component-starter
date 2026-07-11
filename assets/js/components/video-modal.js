function updateModalScrollLock() {
	const openPopovers = Array.from(document.querySelectorAll(".modal-popover")).filter((popover) =>
		popover.matches(":popover-open")
	);
	const hasOpenModal = openPopovers.length > 0;

	document.body.toggleAttribute("data-modal-scroll-lock", hasOpenModal);
}

export function init(modal) {
	if (modal.hasAttribute("data-video-modal-initialized")) return;
	modal.setAttribute("data-video-modal-initialized", "");

	const trigger = modal.querySelector(".modal-trigger .button-inner");
	const popover = modal.querySelector(".modal-popover");
	if (!popover) return;

	const videoType = modal.dataset.videoType;
	const videoId = modal.dataset.videoId;
	const videoTitle = modal.dataset.videoTitle;
	const embedContainer = popover.querySelector(".video-modal-embed");
	const localVideo = popover.querySelector(".video-modal-player");

	popover.addEventListener("toggle", (e) => {
		const { newState } = e;

		trigger?.setAttribute("aria-expanded", String(newState === "open"));
		updateModalScrollLock();

		if (newState === "open") {
			if (localVideo) {
				localVideo.play();
			} else if (embedContainer && videoId) {
				let iframeSrc = "";
				if (videoType === "youtube") {
					iframeSrc = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
				} else if (videoType === "vimeo") {
					iframeSrc = `https://player.vimeo.com/video/${videoId}?autoplay=1`;
				}

				if (iframeSrc) {
					const iframe = document.createElement("iframe");
					iframe.src = iframeSrc;
					iframe.title = videoTitle || "";
					iframe.allow = "autoplay; fullscreen; picture-in-picture";
					iframe.allowFullscreen = true;
					embedContainer.replaceChildren(iframe);
				}
			}
		} else {
			if (localVideo) {
				localVideo.pause();
				localVideo.currentTime = 0;
			} else if (embedContainer) {
				embedContainer.replaceChildren();
			}

			if (trigger) {
				trigger.focus();
			}
		}
	});

	updateModalScrollLock();
}
