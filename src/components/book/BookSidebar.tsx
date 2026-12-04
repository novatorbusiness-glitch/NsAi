"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Chapter } from "@/lib/book";

// Липкое боковое оглавление читалки: быстрый поиск и переход к любой главе без возврата на /book.
export default function BookSidebar({ currentSlug, items }: { currentSlug: string; items: Chapter[] }) {
	const [query, setQuery] = useState("");
	const q = query.trim().toLowerCase();

	const groups = useMemo(() => {
		const filtered = q
			? items.filter((c) => c.title.toLowerCase().includes(q) || c.num.toLowerCase().includes(q))
			: items;

		const out: { key: string; label: string; chapters: Chapter[] }[] = [];
		for (const c of filtered) {
			const key = c.part > 0 ? `p-${c.part}` : c.slug === "00-nachalo" ? "start" : "end";
			let g = out.find((x) => x.key === key);
			if (!g) {
				const label =
					c.part > 0
						? `Этап ${c.part}. ${c.partTitle.replace(/^Глава \d\.\s*/, "").split(":")[0].trim()}`
						: c.slug === "00-nachalo"
							? "В начале"
							: "В конце";
				g = { key, label, chapters: [] };
				out.push(g);
			}
			g.chapters.push(c);
		}
		return out;
	}, [items, q]);

	const navBody = (
		<>
			<Link className="bk-back" href="/book">
				← О книге
			</Link>
			<p className="bk-stitle">Оглавление</p>
			<label className="bk-search">
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<circle cx="11" cy="11" r="7" />
					<path d="m20 20-3.5-3.5" />
				</svg>
				<input
					type="search"
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					placeholder="Поиск по главам..."
					aria-label="Поиск по главам"
				/>
			</label>
			<nav className="bk-snav" aria-label="Оглавление книги">
				{groups.length === 0 ? (
					<p className="bk-empty">Ничего не нашлось</p>
				) : (
					groups.map((g) => (
						<div key={g.key} className="bk-sgroup">
							<p className="bk-sglabel">{g.label}</p>
							<ul>
								{g.chapters.map((c) => {
									const active = c.slug === currentSlug;
									return (
										<li key={c.slug}>
											<Link
												href={`/book/${c.slug}`}
												className={active ? "bk-slink on" : "bk-slink"}
												aria-current={active ? "page" : undefined}
											>
												<span className="bk-snum">{c.num || "•"}</span>
												<span>{c.title}</span>
											</Link>
										</li>
									);
								})}
							</ul>
						</div>
					))
				)}
			</nav>
		</>
	);

	return (
		<>
			<details className="bk-mnav">
				<summary>
					Оглавление книги <span>{items.length}</span>
				</summary>
				<div className="bk-mnav-body">{navBody}</div>
			</details>
			<aside className="bk-side">{navBody}</aside>
		</>
	);
}
