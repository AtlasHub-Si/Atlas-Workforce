import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Atlas Workforce | AtlasHub.SI",
    template: "%s | Atlas Workforce",
  },
  description:
    "The AtlasHub library of specialist agents, reusable skills and governed AI teams.",
  applicationName: "Atlas Workforce",
};

const navigation = [
  { href: "/agents", label: "Agents" },
  { href: "/teams", label: "Teams" },
  { href: "/skills", label: "Skills" },
  { href: "/frameworks", label: "Frameworks", accent: true },
];

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="topbar">
          <Link className="brand" href="/" aria-label="Atlas Workforce home">
            <span className="brand-mark">A</span>
            <span className="brand-copy">
              <strong>AtlasHub<span>.SI</span></strong>
              <small>WORKFORCE</small>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                className={item.accent ? "nav-link nav-link-accent" : "nav-link"}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="topbar-meta">
            <span className="status-dot" />
            <span>Library preview</span>
            <Link className="topbar-cta" href="/teams">
              Explore workforce <span aria-hidden>↗</span>
            </Link>
          </div>
        </header>

        <main>{children}</main>

        <footer className="footer">
          <div>
            <strong>Atlas Workforce</strong>
            <span>One library. Multiple runtimes. Governed capabilities.</span>
          </div>
          <div className="footer-links">
            <Link href="/agents">Agents</Link>
            <Link href="/teams">Teams</Link>
            <Link href="/skills">Skills</Link>
            <Link href="/frameworks">Frameworks</Link>
            <a href="https://github.com/AtlasHub-Si/Atlas-Workforce" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
          <small>Definitions are not running agents and do not grant operational permissions.</small>
        </footer>
      </body>
    </html>
  );
}
