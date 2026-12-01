import type { Metadata } from "next";
import BusinessInfo from "@/components/BusinessInfo";
import { businessCopy } from "@/data/business";

const t = businessCopy.en;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: { canonical: "/en/business/", languages: { en: "/en/business/", ja: "/ja/business/" } },
  openGraph: { title: t.metaTitle, description: t.metaDescription, url: "/en/business/" }
};

export default function Page() {
  return <BusinessInfo locale="en" />;
}
