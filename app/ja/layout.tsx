import { portfolioMetadata, portfolioViewport } from "@/lib/portfolio-metadata";
import "../globals.css";

export const metadata = portfolioMetadata("ja");
export const viewport = portfolioViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
