import { useRef } from "react";

function CarouselSection({ title, variant = "portrait", children }) {
	const trackRef = useRef(null);

	function handleScroll(direction) {
		const el = trackRef.current;
		if (!el) return;

		// Geser sekitar 80% lebar viewport carousel biar pas di layar
		const step = Math.max(240, Math.round(el.clientWidth * 0.8));
		el.scrollBy({
			left: direction === "prev" ? -step : step,
			behavior: "smooth",
		});
	}

	const trackClass = variant === "landscape" ? "carousel-landscape" : "carousel-portrait";

	return (
		<section className="wrapper container-section">
			<p>
				<b>{title}</b>
			</p>

			<div className="carousel-wrapper">
				<button type="button" className="carousel-btn carousel-btn--prev" aria-label={`Geser ${title} ke kiri`} onClick={() => handleScroll("prev")}>
					‹
				</button>

				<div className={trackClass} ref={trackRef}>
					{children}
				</div>

				<button type="button" className="carousel-btn carousel-btn--next" aria-label={`Geser ${title} ke kanan`} onClick={() => handleScroll("next")}>
					›
				</button>
			</div>
		</section>
	);
}

export default CarouselSection;
