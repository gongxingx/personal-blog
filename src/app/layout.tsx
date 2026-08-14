import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s · ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="flex min-h-full flex-col">
        <header className="border-b border-border">
          <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-6">
            <Link
              href="/"
              className="font-serif text-xl font-semibold tracking-tight"
            >
              {site.name}
            </Link>
            <nav className="flex items-center gap-6 text-sm text-muted">
              <Link href="/" className="transition-colors hover:text-foreground">
                首页
              </Link>
              <Link
                href="/about"
                className="transition-colors hover:text-foreground"
              >
                关于
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-border">
          <div className="mx-auto flex max-w-3xl flex-col gap-1 px-6 py-10 text-sm text-muted">
            <p>
              © {new Date().getFullYear()} {site.name}
            </p>
            <p>{site.description}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}