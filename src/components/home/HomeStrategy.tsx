import Rich from "@/components/ui/Rich";
import { home } from "@content/pages/home";

// Экран 4: Стратегическая сессия 2 часа за 30 000 ₽ — быстрый вход без обязательств по большому проекту.
export default function HomeStrategy() {
	const s = home.strategy;
	return (
		<section className="home-sec home-strategy-sec" id="strategy">
			<div className="wrap home-wrap">
				<div className="home-head">
					<span className="home-tag">{s.label}</span>
					<h2><Rich t={s.h2} /></h2>
					<p>{s.lead}</p>
				</div>
				<div className="hs-grid">
					<div className="hs-left">
						<h3>{s.leftTitle}</h3>
						<ul className="hs-list">
							{s.points.map((pt) => (
								<li key={pt}>
									<Rich t={pt} />
								</li>
							))}
						</ul>
					</div>
					<aside className="hs-right">
						<dl className="hs-meta">
							{s.details.map((d) => (
								<div key={d.label} className="hs-row">
									<dt>{d.label}</dt>
									<dd>{d.value}</dd>
								</div>
							))}
						</dl>
						<div className="hs-price-box">
							<span>{s.priceLabel}</span>
							<b>{s.price}</b>
						</div>
						<a
							className="home-btn-p hs-btn"
							href={s.href}
							target="_blank"
							rel="noopener noreferrer"
							data-direct="1"
							data-goal="cta_strategy"
						>
							{s.cta}
						</a>
					</aside>
				</div>
			</div>
		</section>
	);
}
