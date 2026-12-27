import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
}) {
  return (
    <section className="border-b border-pac-border bg-pac-navy text-white">
      <div className="pac-container py-12 sm:py-16">
        <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5 text-xs text-white/75">
          <Link href="/" className="hover:text-pac-yellow transition-colors">
            Accueil
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-semibold text-pac-yellow">{breadcrumb}</span>
        </nav>

        <p className="mt-5 font-heading text-xs font-bold uppercase tracking-wider text-pac-yellow">
          {eyebrow}
        </p>
        <h1 className="mt-2 max-w-3xl font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
          {description}
        </p>
      </div>
      <div className="h-1.5 w-full bg-pac-yellow" aria-hidden="true" />
    </section>
  );
}
