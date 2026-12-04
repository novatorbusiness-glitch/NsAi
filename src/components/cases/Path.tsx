import Rich from "@/components/ui/Rich";
import { keisy } from "@content/pages/keisy";

// 03 · Путь за 10 лет: ниже кейсов и кастомных решений.
export default function Path() {
	const c = keisy.path;
	return (
		<section id="path" className="keisy-sec">
			<div className="wrap">
				<div className="khead">
					<span className="ktag">{c.num} / {c.label}</span>
					<h2><Rich t={c.h2} /></h2>
					<p><Rich t={c.lead} /></p>
				</div>
				<ol className="kpath">
					{c.steps.map((s) => (
						<li key={s.y}>
							<span className="ky">{s.y}</span>
							<h3>{s.t}</h3>
							<p><Rich t={s.d} /></p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
