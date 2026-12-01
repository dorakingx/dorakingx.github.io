import type { Metadata } from "next";
import BusinessInfo from "@/components/BusinessInfo";
import { businessCopy } from "@/data/business";

const t = businessCopy.ja;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: { canonical: "/ja/business/", languages: { en: "/en/business/", ja: "/ja/business/" } },
  openGraph: { title: t.metaTitle, description: t.metaDescription, url: "/ja/business/" }
};

export default function Page() {
  return <BusinessInfo locale="ja" />;
}
