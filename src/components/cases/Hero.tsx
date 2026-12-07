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
					<path className="ka-line" d="M 680,140 C 840,140 900,220 1060,220 C 1220,220 1290,110 1480,110" />
					<path className="ka-line" d="M 720,380 C 880,380 930,220 1060,220 C 1200,220 1300,320 1480,320" />
					<path className="ka-pulse kp1" d="M 680,140 C 840,140 900,220 1060,220 C 1220,220 1290,110 1480,110" />
					<path className="ka-pulse kp2" d="M 720,380 C 880,380 930,220 1060,220 C 1200,220 1300,320 1480,320" />
					<g className="ka-nodes">
						<circle cx="1060" cy="220" r="4.5" />
						<circle cx="1060" cy="220" r="14" className="ka-ring" />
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
