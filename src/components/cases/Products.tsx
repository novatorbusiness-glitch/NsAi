import Rich from "@/components/ui/Rich";
import { allCases } from "@/lib/cases";
import { keisy } from "@content/pages/keisy";
import SectionHead from "@/components/ui/SectionHead";

// 02 · Кастомные ИИ-решения: GAZE (из content/cases/gaze.md) + Витрина проектов и ИИ-доска задач.
export default function Products() {
	const c = keisy.products;
	const gaze = allCases().find((k) => k.slug === "gaze");
	const sc = c.showcase;

	return (
		<section id="products">
			<div className="wrap">
				<SectionHead num={c.num} label={c.label} title={c.h2} lead={c.lead} />
				<div className="kprods">
					{gaze && (
						<article className="kp" key={gaze.slug}>
							<div className={`pv v-${gaze.view}`}>
								<img src={gaze.image} alt={gaze.imageAlt} width={gaze.w} height={gaze.h} loading="lazy" />
							</div>
							<div className="kp-t">
								<span className="tag">{gaze.title.split(":")[0]} · {gaze.tag}</span>
								<h3>{gaze.headline}</h3>
								<p><Rich t={gaze.text} /></p>
								{gaze.metrics.length > 0 && (
									<ul className="pf">
										{gaze.metrics.map((m) => (
											<li key={m.value}><b>{m.value}</b>{m.label}</li>
										))}
									</ul>
								)}
								{gaze.forYou && <p className="for-you"><b>{c.forYou}</b> <Rich t={gaze.forYou} /></p>}
							</div>
						</article>
					)}

					<article className="kp kp-board">
						<div className="pv pv-board" aria-hidden="true">
							<div className="kb-win">
								<div className="kb-bar">
									<span className="kb-dots"><i /><i /><i /></span>
									<span className="kb-url">showcase / board.local</span>
									<span className="kb-live">ИИ-доска</span>
								</div>
								<div className="kb-body">
									<div className="kb-side">
										<b>Проекты</b>
										<span className="on">Личный бренд</span>
										<span>GAZE · CRM</span>
										<span>Клиника · Воронка</span>
										<span>Документы</span>
									</div>
									<div className="kb-tasks">
										<div className="kb-task done">
											<i>✓</i>
											<span>Собрать архитектуру и перенести тексты</span>
											<small>закрыто ИИ</small>
										</div>
										<div className="kb-task active">
											<i>2/3</i>
											<span>Разбить задачу на подзадачи и проверить</span>
											<small>в работе</small>
										</div>
										<div className="kb-task">
											<i>•</i>
											<span>Синхронизировать отчёт и статусы</span>
											<small>план</small>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div className="kp-t">
							<span className="tag">{sc.title} · {sc.tag}</span>
							<h3>{sc.headline}</h3>
							<p>{sc.text}</p>
							<ul className="pf">
								{sc.metrics.map((m) => (
									<li key={m.value}><b>{m.value}</b>{m.label}</li>
								))}
							</ul>
							<p className="for-you"><b>{c.forYou}</b> {sc.forYou}</p>
						</div>
					</article>
				</div>
			</div>
		</section>
	);
}
