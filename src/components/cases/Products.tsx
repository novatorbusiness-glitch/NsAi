import Rich from "@/components/ui/Rich";
import { keisy } from "@content/pages/keisy";

function Scheme({ viz }: { viz: string }) {
	if (viz === "radar") {
		return (
			<div className="kscheme ks-radar" aria-hidden="true">
				<span className="ks-step">Запросы в сети</span>
				<i className="ks-arr" />
				<span className="ks-step on">Фильтр и парсинг</span>
				<i className="ks-arr" />
				<span className="ks-step">Целевой лид</span>
			</div>
		);
	}
	if (viz === "board") {
		return (
			<div className="kscheme ks-board" aria-hidden="true">
				<span className="ks-step">Контекст работы</span>
				<i className="ks-arr" />
				<span className="ks-step on">ИИ дробит на подзадачи</span>
				<i className="ks-arr" />
				<span className="ks-step">Витрина и статусы</span>
			</div>
		);
	}
	return (
		<div className="kscheme ks-agents" aria-hidden="true">
			<span className="ks-step">Звонки</span>
			<i className="ks-arr" />
			<span className="ks-step on">Отчёты</span>
			<i className="ks-arr" />
			<span className="ks-step">База знаний</span>
		</div>
	);
}

// 02 · Кастомные ИИ-решения: GAZE (два реальных необрезанных скрина) + 3 живые схемы решений.
export default function Products() {
	const c = keisy.products;
	const g = c.gaze;

	return (
		<section id="products" className="keisy-sec">
			<div className="wrap">
				<div className="khead">
					<span className="ktag">{c.num} / {c.label}</span>
					<h2><Rich t={c.h2} /></h2>
					<p><Rich t={c.lead} /></p>
				</div>

				<article className="kgaze">
					<div className="kgaze-shots">
						{g.shots.map((s) => (
							<figure key={s.src} className="kgaze-shot">
								<img src={s.src} alt={s.alt} width={800} height={1159} loading="lazy" />
							</figure>
						))}
					</div>
					<div className="kgaze-body">
						<span className="tag">{g.tag}</span>
						<h3>{g.title}</h3>
						<p><Rich t={g.text} /></p>
						<ul className="pf">
							{g.metrics.map((m) => (
								<li key={m.value}><b>{m.value}</b>{m.label}</li>
							))}
						</ul>
						<p className="for-you"><b>{c.forYou}</b> {g.forYou}</p>
					</div>
				</article>

				<div className="kcustom-grid">
					{c.items.map((item) => (
						<article key={item.tag} className="kcustom-card">
							<Scheme viz={item.viz} />
							<span className="tag">{item.tag}</span>
							<h3>{item.title}</h3>
							<p><Rich t={item.text} /></p>
							<ul className="kcustom-pts">
								{item.points.map((pt) => (
									<li key={pt}>{pt}</li>
								))}
							</ul>
							<p className="for-you"><b>{c.forYou}</b> {item.forYou}</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
