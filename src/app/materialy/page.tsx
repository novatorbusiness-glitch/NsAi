import type { Metadata } from "next";
import Link from "next/link";
import Contact from "@/components/home/Contact";
import JsonLd from "@/components/ui/JsonLd";
import { materialy } from "@content/pages/materialy";
import { common } from "@content/pages/common";
import { pageMeta, crumbs } from "@/lib/seo";
import "@/styles/pages/materialy.css";

export const metadata: Metadata = pageMeta(materialy.meta, "/materialy", "materialy");

export default function Page() {
	const h = materialy.hero;
	const s = materialy.shelf;
	const b = materialy.bookStrip;

	return (
		<div className="mat-page">
			<section className="hero mat-hero">
				<div className="mat-arch" aria-hidden="true">
					<svg viewBox="0 0 1440 480" preserveAspectRatio="xMidYMid slice">
						<path className="ma-line" d="M 700,120 C 860,120 920,210 1080,210 C 1240,210 1310,110 1480,110" />
						<path className="ma-line" d="M 760,340 C 900,340 960,210 1080,210 C 1220,210 1320,300 1480,300" />
						<path className="ma-pulse" d="M 700,120 C 860,120 920,210 1080,210 C 1240,210 1310,110 1480,110" />
						<path className="ma-pulse p2" d="M 760,340 C 900,340 960,210 1080,210 C 1220,210 1320,300 1480,300" />
					</svg>
				</div>
				<div className="wrap">
					<p className="crumbs">
						<Link href="/">{common.ui.home}</Link>
						<span>/</span>
						{h.crumb}
					</p>
					<div className="role">
						<span className="pill">{h.pill}</span>
					</div>
					<h1 className="ph1">
						{h.h1Lead}
						<span className="h-acc">{h.h1Accent}</span>
					</h1>
					<p className="lead">{h.lead}</p>
					<div className="cta-row">
						<a className="btn p" href="#shelf">
							{h.primary}
						</a>
						<a
							className="btn s"
							href={h.secondaryHref}
							target="_blank"
							rel="noopener noreferrer"
							data-direct="1"
							data-goal="cta_materials_bot"
						>
							{h.secondary}
						</a>
					</div>

					<div className="mat-facts">
						{h.facts.map((f) => (
							<div key={f.title} className="mat-fact">
								<b>{f.title}</b>
								<span>{f.desc}</span>
							</div>
						))}
					</div>
				</div>
			</section>

			<section className="mat-shelf" id="shelf">
				<div className="wrap">
					<div className="mat-head">
						<span className="mat-tag">{s.tag}</span>
						<h2>{s.h2}</h2>
						<p>{s.lead}</p>
					</div>

					<div className="mat-grid">
						{materialy.items.map((item) => (
							<article key={item.code} className={`mat-card c-${item.theme}`}>
								<div className={`mat-cover t-${item.theme}`}>
									<div className="mat-cover-top">
										<span className="mat-order">{item.order}</span>
										{item.badge && <span className="mat-badge">{item.badge}</span>}
									</div>
									<div className="mat-cover-box">
										{item.coverImage ? (
											<img
												className="mat-cover-shot"
												src={item.coverImage}
												alt={item.title}
												width={640}
												height={436}
												loading="eager"
											/>
										) : (
											<>
												<span className="mat-cover-kicker">{item.coverKicker}</span>
												<span className="mat-cover-title">{item.coverTitle}</span>
												<span className="mat-cover-sub">{item.coverSub}</span>
											</>
										)}
									</div>
								</div>

								<div className="mat-body">
									<h3 className="mat-title">{item.title}</h3>
									<p className="mat-lead">{item.lead}</p>
									<ul className="mat-list">
										{item.inside.map((pt) => (
											<li key={pt}>{pt}</li>
										))}
									</ul>

									<div className="mat-meta">
										<div className="mat-chip">
											<span>Формат</span>
											<b>{item.format}</b>
										</div>
										<div className="mat-chip">
											<span>Время · Цена</span>
											<b>{item.duration} · 0 ₽</b>
										</div>
									</div>

									<a
										className={`mat-btn b-${item.theme}`}
										href={item.href}
										target="_blank"
										rel="noopener noreferrer"
										data-direct="1"
										data-goal={`material_${item.code}`}
									>
										{item.cta}
									</a>
									<p className="mat-note">{item.note}</p>
								</div>
							</article>
						))}
					</div>

					<div className="mat-strip">
						<div>
							<span className="mat-strip-kicker">{b.kicker}</span>
							<span className="mat-strip-title">{b.title}</span>
						</div>
						<Link className="mat-strip-btn" href={b.href}>
							{b.cta}
						</Link>
					</div>
				</div>
			</section>

			<Contact h2={materialy.contactH2} hideOptions />
			<JsonLd data={[crumbs([{ name: h.crumb, path: "/materialy" }])]} />
		</div>
	);
}
