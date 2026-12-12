import type { Metadata } from "next";
import Link from "next/link";
import { Libre_Baskerville, Work_Sans } from "next/font/google";
import "./globals.css";
import { ThemeToggle } from "@/components/ThemeToggle";

const baskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: {
    default: "Marcelo Mascarenhas",
    template: "%s | Marcelo Mascarenhas",
  },
  description:
    "Meu nome é Marcelo Mascarenhas, sou um iraraense-soteropolitano, formado em contabilidade e um leitor (quase) contumaz.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${baskerville.variable} ${workSans.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen font-sans selection:bg-[#1E3A8A]/15 selection:text-[#1E3A8A] dark:selection:bg-[#60A5FA]/20 dark:selection:text-[#60A5FA]">
        <header className="sticky top-0 z-30 border-b border-[#E5E2DC]/90 bg-[#FAF9F6]/90 backdrop-blur-md dark:border-[#2C2B29]/90 dark:bg-[#141413]/90">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
            <Link href="/" className="group flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1E3A8A] font-serif text-sm font-bold text-white transition-transform group-hover:scale-105 dark:bg-[#60A5FA] dark:text-[#141413]">
                M
              </span>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold leading-none tracking-tight text-[#1C1B1A] dark:text-[#EFECE6]">
                  Marcelo Mascarenhas
                </span>
                <span className="mt-1 text-[11px] font-medium tracking-wide text-[#5C5852] dark:text-[#A39E93]">
                  Leituras, Contabilidade &amp; Crônicas
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-4">
              <span className="hidden text-xs font-medium text-[#5C5852] sm:inline dark:text-[#A39E93]">
                Irará • Salvador
              </span>
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-4xl px-6 py-12 sm:py-16">{children}</main>

        <footer className="mt-20 border-t border-[#E5E2DC] bg-[#F3F1EC]/60 py-10 dark:border-[#2C2B29] dark:bg-[#1D1D1B]/40">
          <div className="mx-auto flex max-w-4xl flex-col justify-between gap-4 px-6 text-xs text-[#5C5852] sm:flex-row sm:items-center dark:text-[#A39E93]">
            <div>
              <p className="font-serif text-sm font-bold text-[#1C1B1A] dark:text-[#EFECE6]">
                Marcelo Mascarenhas
              </p>
              <p className="mt-0.5">
                Caderno aberto entre romances do século XIX, contabilidade e cotidiano.
              </p>
            </div>
            <p>© {new Date().getFullYear()} • Publicado em Markdown</p>
          </div>
        </footer>
      </body>
    </html>
  );
}