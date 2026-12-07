import Link from "next/link";
import Rich from "@/components/ui/Rich";
import { home } from "@content/pages/home";

// Экран 1: Hero с архитектурным чертежом связей (от разрозненных точек входа к единой системе продаж).
export default function Hero() {
	const c = home.hero;
	return (
		<section className="home-hero">
			<div className="home-arch" aria-hidden="true">
				<svg viewBox="0 0 1440 620" preserveAspectRatio="xMidYMid slice">
					{/* Тонкие направляющие архитектуры в правой зоне (не пересекают заголовок слева) */}
					<path className="ha-line" d="M 640,95 C 800,95 880,210 1040,210 C 1180,210 1240,145 1340,145 L 1480,145" />
					<path className="ha-line" d="M 640,310 C 820,310 890,210 1040,210 C 1190,210 1280,315 1480,315" />
					<path className="ha-line" d="M 720,455 C 880,455 980,365 1140,365 C 1270,365 1350,245 1480,245" />

					{/* Бегущие изумрудные импульсы по маршрутам системы */}
					<path className="ha-pulse p1" d="M 640,95 C 800,95 880,210 1040,210 C 1180,210 1240,145 1340,145 L 1480,145" />
					<path className="ha-pulse p2" d="M 640,310 C 820,310 890,210 1040,210 C 1190,210 1280,315 1480,315" />
					<path className="ha-pulse p3" d="M 720,455 C 880,455 980,365 1140,365 C 1270,365 1350,245 1480,245" />

					{/* Узлы связки строго в точках пересечения и излома линий */}
					<g className="ha-nodes">
						<circle cx="1040" cy="210" r="5" />
						<circle cx="1040" cy="210" r="16" className="ha-ring" />
						<circle cx="1140" cy="365" r="4.5" />
						<circle cx="1140" cy="365" r="13" className="ha-ring" />
						<circle cx="1340" cy="145" r="4" />
					</g>
				</svg>
			</div>
			<div className="wrap home-wrap">
				<div className="home-role">
					<img className="home-avatar" src="/images/site/ilya-avatar.jpg" alt="Илья Новицкий" width={56} height={56} />
					<span className="home-pill">{c.pill}</span>
				</div>
				<h1 className="home-h1"><Rich t={c.h1} /></h1>
				<p className="home-h1-sub">{c.sub}</p>
				<div className="home-facts">
					{c.facts.map((f) =>
						"href" in f && f.href ? (
							<Link key={f.text} className="home-fact" href={f.href}>
								<b>{f.num}</b>
								<span>{f.text}</span>
							</Link>
						) : (
							<div key={f.text} className="home-fact">
								<b>{f.num}</b>
								<span>{f.text}</span>
							</div>
						),
					)}
				</div>
				<div className="home-cta">
					<a className="home-btn-p" href={c.primaryHref} target="_blank" rel="noopener noreferrer" data-direct="1" data-goal="cta_start">
						{c.primaryCta}
					</a>
					<Link className="home-btn-s" href={c.secondaryHref}>
						{c.secondaryCta}
					</Link>
				</div>
				<p className="home-subnote">
					{c.subNoteBefore}
					<a href="#strategy">{c.subNoteLink}</a>
					{c.subNoteAfter}
				</p>
			</div>
		</section>
	);
}
