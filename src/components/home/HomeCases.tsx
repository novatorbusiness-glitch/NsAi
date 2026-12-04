import Link from "next/link";
import { home } from "@content/pages/home";

// Экран 2Б: три главных денежных кейса через роль архитектора систем.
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
				<div className="hc-grid">
					{c.items.map((item) => (
						<article key={item.tag} className="hc-card">
							<span className="hc-tag">{item.tag}</span>
							<div className="hc-num">{item.num}</div>
							<p className="hc-sub">{item.sub}</p>
							<p className="hc-text">{item.text}</p>
							<div className="hc-line" aria-hidden="true">
								<i />
							</div>
						</article>
					))}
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
