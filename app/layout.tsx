import { Suspense } from "react";
import type { Metadata } from "next";
import { Archivo, Fira_Code } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { NavigationLoader } from "@/components/ui/NavigationLoader";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "rrydrr",
  description:
    "rrydrr's website",
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (stored === "dark" || (stored !== "light" && prefersDark)) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    var storedLocale = localStorage.getItem("locale");
    if (storedLocale === "en" || storedLocale === "id") {
      document.documentElement.lang = storedLocale;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${firaCode.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <Suspense fallback={null}>
          <NavigationLoader />
        </Suspense>
        {children}
        <Footer />
      </body>
    </html>
  );
}
