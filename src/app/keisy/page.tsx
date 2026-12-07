import type { Metadata } from "next";
import Hero from "@/components/cases/Hero";
import Cases from "@/components/cases/Cases";
import SchemeGallery from "@/components/home/SchemeGallery";
import Products from "@/components/cases/Products";
import Path from "@/components/cases/Path";
import Quotes from "@/components/cases/Quotes";
import Contact from "@/components/home/Contact";
import { keisy } from "@content/pages/keisy";
import JsonLd from "@/components/ui/JsonLd";
import { allCases } from "@/lib/cases";
import { pageMeta, crumbs, casesLd } from "@/lib/seo";
import "@/styles/pages/keisy.css";

export const metadata: Metadata = pageMeta(keisy.meta, "/keisy", "keisy");

// Кейсы: единый переливающийся фон, сначала кейсы, затем кастомные ИИ-решения, затем путь, отзывы и связь.
export default function Page() {
	return (
		<div className="keisy-page">
			<Hero />
			<Cases />
			<SchemeGallery />
			<Products />
			<Path />
			<Quotes />
			<Contact h2={keisy.contactH2} hideOptions />
			<JsonLd data={[crumbs([{ name: keisy.hero.crumb, path: "/keisy" }]), casesLd(allCases())]} />
		</div>
	);
}
