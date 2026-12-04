import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import { home } from "@content/pages/home";
import { pageMeta } from "@/lib/seo";
import "@/styles/pages/home.css";

export const metadata: Metadata = pageMeta(home.meta, "/", "home", { absolute: true });

export default function Page() {
	return <Hero />;
}
