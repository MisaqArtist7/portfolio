import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Vazirmatn,
} from "next/font/google";
import { Footer } from "@/components/footer";
import { PageLoader } from "@/components/page-loader";
import { ScrollProgress } from "@/components/scroll-progress";
import { ScrollToTop } from "@/components/scroll-to-top";
import { SocialDock } from "@/components/social-dock";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Misaq Babakhani — Software Engineer & Fullstack Specialist",
  description:
    "Portfolio of Misaq Babakhani — Software Engineer & Fullstack Specialist with 7+ years of experience building scalable web platforms.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} ${vazirmatn.variable} dark h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white selection:bg-[#E0234E]/40 selection:text-white">
        <LanguageProvider>
          <PageLoader />
          <ScrollProgress />
          <SocialDock />
          <ScrollToTop />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
