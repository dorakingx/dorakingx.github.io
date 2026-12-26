import { portfolioMetadata, portfolioViewport } from "@/lib/portfolio-metadata";
import "../globals.css";

export const metadata = portfolioMetadata("en");
export const viewport = portfolioViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
