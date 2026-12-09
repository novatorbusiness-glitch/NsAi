"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Rich from "@/components/ui/Rich";
import { home } from "@content/pages/home";

// Экран 4: Книга «Нейро-воронка» + финальный CTA в Telegram на фоне мягких изумрудных частиц.
export default function HomeBookFinal() {
	const { book, final } = home.bookFinal;
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		let raf = 0;
		const resize = () => {
			const rect = canvas.getBoundingClientRect();
			canvas.width = Math.max(1, Math.floor(rect.width));
			canvas.height = Math.max(1, Math.floor(rect.height));
		};
		resize();
		window.addEventListener("resize", resize);

		const dots = Array.from({ length: 28 }, (_, i) => ({
			x: ((i * 73) % 100) / 100,
			y: ((i * 41) % 100) / 100,
			r: 1.2 + (i % 3) * 0.7,
			vx: 0.00025 + (i % 4) * 0.00012,
			vy: (i % 2 === 0 ? 1 : -1) * (0.00008 + (i % 3) * 0.00005),
			a: 0.22 + (i % 4) * 0.12,
		}));

		const tick = () => {
			const { width: w, height: h } = canvas;
			ctx.clearRect(0, 0, w, h);
			for (const d of dots) {
				d.x += d.vx;
				d.y += d.vy;
				if (d.x > 1.02) d.x = -0.02;
				if (d.y > 1.02) d.y = -0.02;
				if (d.y < -0.02) d.y = 1.02;
				ctx.beginPath();
				ctx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(127, 211, 182, ${d.a})`;
				ctx.fill();
			}
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);

		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener("resize", resize);
		};
	}, []);

	return (
		<section className="home-sec home-end-sec">
			<div className="wrap home-wrap">
				<div className="hb-card">
					<div className="hb-cover">
						<img src={book.cover} alt={book.coverAlt} width={220} height={310} decoding="async" />
					</div>
					<div className="hb-body">
						<span className="home-tag">{book.label}</span>
						<h2>{book.title}</h2>
						<p className="hb-text"><Rich t={book.text} /></p>
						<p className="hb-note">{book.note}</p>
						<div className="home-cta">
							<Link className="home-btn-p" href={book.readHref}>
								{book.readCta}
							</Link>
							<a className="home-btn-s" href={book.litresHref} target="_blank" rel="noopener noreferrer">
								{book.litresCta}
							</a>
						</div>
					</div>
				</div>

				<div className="hfin-card">
					<canvas ref={canvasRef} className="hfin-canvas" aria-hidden="true" />
					<div className="hfin-inner">
						<div className="hfin-photo">
							<img src="/images/site/ilya-main.jpg" alt="Илья Новицкий" width={220} height={275} loading="lazy" decoding="async" />
						</div>
						<div className="hfin-body">
							<h2>{final.h2}</h2>
							<p><Rich t={final.text} /></p>
							<div className="home-cta hfin-cta">
								<a className="home-btn-p" href={final.href} target="_blank" rel="noopener noreferrer" data-direct="1" data-goal="cta_start">
									{final.cta}
								</a>
								<Link className="home-btn-s" href={final.materialsHref}>
									{final.materialsCta}
								</Link>
							</div>
							<p className="hfin-ch">
								{final.channelLabel}{" "}
								<a href={final.channelHref} target="_blank" rel="noopener noreferrer">
									{final.channelHandle}
								</a>
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
