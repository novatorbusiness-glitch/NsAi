import Rich from "@/components/ui/Rich";
import { keisy } from "@content/pages/keisy";
import { common } from "@content/pages/common";

// Первый экран /keisy: 2 колонки, слева оффер и роль, справа схема работы в каждом проекте.
export default function Hero() {
	const c = keisy.hero;
	return (
		<section className="hero keisy-hero">
			<div className="keisy-arch" aria-hidden="true">
				<svg viewBox="0 0 1440 520" preserveAspectRatio="xMidYMid slice">
					<path className="ka-line" d="M -80,360 C 260,340 420,160 760,180 C 1060,200 1220,70 1520,90" />
					<path className="ka-line" d="M -80,120 C 260,150 480,340 840,310 C 1140,285 1280,170 1520,190" />
					<path className="ka-pulse kp1" d="M -80,360 C 260,340 420,160 760,180 C 1060,200 1220,70 1520,90" />
					<path className="ka-pulse kp2" d="M -80,120 C 260,150 480,340 840,310 C 1140,285 1280,170 1520,190" />
					<g className="ka-nodes">
						<circle cx="760" cy="180" r="4" />
						<circle cx="840" cy="310" r="4" />
						<circle cx="1140" cy="285" r="3.5" />
					</g>
				</svg>
			</div>
			<div className="wrap hero-grid">
				<div>
					<p className="crumbs"><a href="/">{common.ui.home}</a><span>/</span>{c.crumb}</p>
					<div className="role"><span className="pill">{c.pill}</span></div>
					<h1 className="ph1"><Rich t={c.h1} /></h1>
					<p className="lead"><Rich t={c.lead} /></p>
					<div className="cta-row">
						<a className="btn p" href={c.primaryHref} target="_blank" rel="noopener noreferrer" data-direct="1" data-goal="cta_start">{c.primary}</a>
						<a className="btn s" href="#cases">{c.secondary}</a>
					</div>
				</div>
				<div className="ks-panel" aria-label={c.summaryLabel}>
					<span className="ks-lbl">{c.summaryLabel}</span>
					<ol className="ks-flow">
						{c.summary.map((item) => (
							<li key={item.step} className="ks-node">
								<span className="ks-stepnum">{item.step}</span>
								<div className="ks-nbody">
									<b>{item.title}</b>
									<span>{item.desc}</span>
								</div>
								<em className={item.owner === "моя часть" ? "ks-own me" : "ks-own"}>{item.owner}</em>
							</li>
						))}
					</ol>
					<p className="ks-foot">{c.summaryFoot}</p>
				</div>
			</div>
		</section>
	);
}
