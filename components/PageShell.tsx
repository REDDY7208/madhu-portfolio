import { ReactNode } from "react";

interface PageShellProps {
  children: ReactNode;
  className?: string;
}

export default function PageShell({ children, className = "" }: PageShellProps) {
  return (
    <main className={`min-h-screen pt-16 ${className}`}>
      {children}
    </main>
  );
}

// ── Banner component used on inner pages ─────────────────────────────────────
interface PageBannerProps {
  label?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  image?: string;
}

export function PageBanner({ label, title, highlight, subtitle, image }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* background */}
      {image ? (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020818]/95 via-[#020818]/80 to-[#020818]/60" />
        </>
      ) : (
        <div className="absolute inset-0 bg-grid hero-glow" />
      )}

      {/* grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {label && (
          <div className="section-label mb-4">
            <span className="glow-dot" />
            {label}
          </div>
        )}
        <h1 className="section-heading">
          {title}{" "}
          {highlight && <span className="gradient-text">{highlight}</span>}
        </h1>
        {subtitle && (
          <p className="mt-4 text-white/50 max-w-xl text-lg leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
