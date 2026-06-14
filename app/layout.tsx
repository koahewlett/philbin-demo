import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ToastProvider } from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: { default: "Paw & Pantry | Pet essentials picked with care", template: "%s | Paw & Pantry" },
  description: "A warm neighborhood ecommerce storefront for trusted pet food, treats, toys, and accessories.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-pantry-ink antialiased">
        <ToastProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </ToastProvider>
      </body>
    </html>
  );
}
