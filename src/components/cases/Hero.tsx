import Rich from "@/components/ui/Rich";
import { keisy } from "@content/pages/keisy";
import { common } from "@content/pages/common";

function MiniViz({ viz }: { viz: string }) {
	if (viz === "growth") {
		return (
			<svg className="ks-viz" viewBox="0 0 80 28" aria-hidden="true">
				<path d="M2,24 C20,22 36,16 52,11 C64,7 72,4 78,2" fill="none" stroke="#4ee3ac" strokeWidth="2" />
				<circle cx="78" cy="2" r="2.5" fill="#7fd3b6" />
			</svg>
		);
	}
	if (viz === "bars") {
		return (
			<svg className="ks-viz" viewBox="0 0 80 28" aria-hidden="true">
				{[7, 11, 16, 21, 25].map((h, i) => (
					<rect key={h} x={i * 16 + 2} y={27 - h} width="10" height={h} rx="2" fill={i === 4 ? "#4ee3ac" : "rgba(127,211,182,0.3)"} />
				))}
			</svg>
		);
	}
	return (
		<svg className="ks-viz" viewBox="0 0 80 28" aria-hidden="true">
			<polyline points="2,22 18,18 34,20 50,10 66,13 78,4" fill="none" stroke="#7fd3b6" strokeWidth="2" />
			<circle cx="78" cy="4" r="2.5" fill="#4ee3ac" />
		</svg>
	);
}

// Первый экран /keisy: 2 колонки, слева оффер и роль, справа стеклянная витрина главных цифр без обрезки.
export default function Hero() {
	const c = keisy.hero;
	return (
		<section className="hero keisy-hero">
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
					<div className="ks-rows">
						{c.summary.map((item) => (
							<div key={item.num} className="ks-row">
								<div>
									<b>{item.num}</b>
									<span>{item.label}</span>
								</div>
								<MiniViz viz={item.viz} />
							</div>
						))}
					</div>
					<p className="ks-foot">{c.summaryFoot}</p>
				</div>
			</div>
		</section>
	);
}
