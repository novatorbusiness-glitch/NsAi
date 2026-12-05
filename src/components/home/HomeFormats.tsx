import Rich from "@/components/ui/Rich";
import { home } from "@content/pages/home";

// Блок форматов работы: вынесен из Hero, чтобы первый экран оставался сфокусированным.
export default function HomeFormats() {
	const c = home.formats;
	return (
		<section className="home-sec home-formats-sec" aria-labelledby="home-formats-title">
			<div className="wrap home-wrap">
				<div className="home-head">
					<span className="home-tag">{c.label}</span>
					<h2 id="home-formats-title"><Rich t={c.h2} /></h2>
				</div>
				<div className="home-cards">
					{c.cards.map((card) =>
						"href" in card && card.href ? (
							<a key={card.tag} className="home-card home-card-link" href={card.href}>
								<span className="home-tag">{card.tag}</span>
								<h3>{card.title}</h3>
								<p><Rich t={card.text} /></p>
							</a>
						) : (
							<article key={card.tag} className="home-card">
								<span className="home-tag">{card.tag}</span>
								<h3>{card.title}</h3>
								<p><Rich t={card.text} /></p>
							</article>
						),
					)}
				</div>
			</div>
		</section>
	);
}
