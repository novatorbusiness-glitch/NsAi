import type { Metadata } from "next";
import Hero from "@/components/cases/Hero";
import Path from "@/components/cases/Path";
import Cases from "@/components/cases/Cases";
import Products from "@/components/cases/Products";
import Quotes from "@/components/cases/Quotes";
import Contact from "@/components/home/Contact";
import { keisy } from "@content/pages/keisy";
import JsonLd from "@/components/ui/JsonLd";
import { allCases } from "@/lib/cases";
import { pageMeta, crumbs, casesLd } from "@/lib/seo";
import "@/styles/pages/keisy.css";

export const metadata: Metadata = pageMeta(keisy.meta, "/keisy", "keisy");

// Кейсы: сначала денежные кейсы (через роль архитектора), затем кастомные решения, затем путь, отзывы и связь.
export default function Page() {
	return (
		<>
			<Hero />
			<Cases />
			<Products />
			<Path />
			<Quotes />
			<Contact h2={keisy.contactH2} hideOptions />
			<JsonLd data={[crumbs([{ name: keisy.hero.crumb, path: "/keisy" }]), casesLd(allCases())]} />
		</>
	);
}
