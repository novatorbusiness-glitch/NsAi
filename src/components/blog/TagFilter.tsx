"use client";
import { useState } from "react";

// Поиск и фильтры тем над списком статей: фильтруют карточки в #posts по теме и тексту.
export default function TagFilter({ tags, all }: { tags: string[]; all: string }) {
	const [cur, setCur] = useState("");
	const [query, setQuery] = useState("");

	const apply = (tag: string, q: string) => {
		const norm = q.trim().toLowerCase();
		document.querySelectorAll<HTMLElement>("#posts [data-tag]").forEach((e) => {
			const tagOk = !tag || e.dataset.tag === tag;
			const textOk = !norm || (e.textContent || "").toLowerCase().includes(norm);
			e.hidden = !(tagOk && textOk);
		});
	};

	const pick = (t: string) => {
		setCur(t);
		apply(t, query);
	};

	const onSearch = (val: string) => {
		setQuery(val);
		apply(cur, val);
	};

	return (
		<div className="bcontrols">
			<label className="bsearch">
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<circle cx="11" cy="11" r="7" />
					<path d="m20 20-3.5-3.5" />
				</svg>
				<input
					type="search"
					value={query}
					onChange={(e) => onSearch(e.target.value)}
					placeholder="Поиск по статьям..."
					aria-label="Поиск по статьям"
				/>
			</label>
			<div className="btags" role="group" aria-label="Фильтр по темам">
				{["", ...tags].map((t) => (
					<button
						key={t || "all"}
						type="button"
						className={t === cur ? "tagb on" : "tagb"}
						aria-pressed={t === cur}
						onClick={() => pick(t)}
					>
						{t || all}
					</button>
				))}
			</div>
		</div>
	);
}
