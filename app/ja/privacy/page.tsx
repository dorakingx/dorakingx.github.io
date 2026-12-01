import type { Metadata } from "next";
import PrivacyPolicy from "@/components/PrivacyPolicy";
import { privacyCopy } from "@/data/business";

const t = privacyCopy.ja;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: { canonical: "/ja/privacy/", languages: { en: "/en/privacy/", ja: "/ja/privacy/" } },
  openGraph: { title: t.metaTitle, description: t.metaDescription, url: "/ja/privacy/" }
};

export default function Page() {
  return <PrivacyPolicy locale="ja" />;
}
