import type { Metadata } from "next";
import Link from "next/link";
import { book } from "@content/pages/book";
import JsonLd from "@/components/ui/JsonLd";
import { pageMeta, crumbs, bookLd } from "@/lib/seo";
import Hero from "@/components/book/Hero";
import Toc from "@/components/book/Toc";
import Contact from "@/components/home/Contact";
import { chapters } from "@/lib/book";
import "@/styles/pages/book.css";

export const metadata: Metadata = pageMeta(book.meta, "/book", "book");

export default function Page() {
	return (
		<div className="book-page">
			<Hero />
			<Toc />
			<section className="alt" style={{ padding: "40px 0" }}>
				<div className="wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
					<div>
						<span className="lbl" style={{ display: "block", marginBottom: 6 }}>Дополнение к книге · 0 ₽</span>
						<b style={{ fontSize: 18, color: "#111916" }}>Карта-навигатор «Нейро-воронка», чек-листы и ИИ-промпты в одном месте</b>
					</div>
					<Link className="btn p" href="/materialy">Открыть библиотеку материалов →</Link>
				</div>
			</section>
			<Contact h2="Хочешь разобрать, как применить методику книги под твой бизнес?" hideOptions />
			<JsonLd data={[crumbs([{ name: book.hero.crumb, path: "/book" }]), bookLd(book.hero.h1, book.meta.description, chapters().length)]} />
		</div>
	);
}
