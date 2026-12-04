import Link from "next/link";
import { home } from "@content/pages/home";

// Экран 3: открытая типографика результатов кейсов (без однотипных коробок) + 3 кастомных ИИ-решения.
export default function HomeCases() {
	const c = home.cases;
	return (
		<section className="home-sec home-cases-sec">
			<div className="wrap home-wrap">
				<div className="home-head">
					<span className="home-tag">{c.label}</span>
					<h2>{c.h2}</h2>
					<p>{c.lead}</p>
				</div>

				<div className="hc-metrics">
					{c.items.map((item) => (
						<article key={item.tag} className="hc-metric">
							<span className="hc-tag">{item.tag}</span>
							<div className="hc-num">{item.num}</div>
							<p className="hc-sub">{item.sub}</p>
							<p className="hc-text">{item.text}</p>
						</article>
					))}
				</div>

				<div className="hcust">
					<div className="hcust-head">
						<span className="home-tag">{c.customLabel}</span>
						<h3>{c.customTitle}</h3>
					</div>
					<div className="hcust-grid">
						{c.custom.map((item) => (
							<article key={item.name} className="hcust-item">
								<span className="hcust-tag">{item.tag}</span>
								<h4>{item.name}</h4>
								<p>{item.text}</p>
							</article>
						))}
					</div>
				</div>

				<div className="hc-more">
					<Link className="home-btn-s" href={c.ctaHref}>
						{c.cta}
					</Link>
				</div>
			</div>
		</section>
	);
}
