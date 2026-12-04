import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import HomeFunnel from "@/components/home/HomeFunnel";
import HomeCases from "@/components/home/HomeCases";
import HomeBookFinal from "@/components/home/HomeBookFinal";
import { home } from "@content/pages/home";
import { pageMeta } from "@/lib/seo";
import "@/styles/pages/home.css";

export const metadata: Metadata = pageMeta(home.meta, "/", "home", { absolute: true });

export default function Page() {
	return (
		<div className="home-page">
			<Hero />
			<HomeFunnel />
			<HomeCases />
			<HomeBookFinal />
		</div>
	);
}
