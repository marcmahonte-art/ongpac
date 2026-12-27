import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { PROGRAMS } from "@/lib/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProgramIcon } from "@/components/ui/ProgramIcon";

export const metadata: Metadata = {
  title: "Ce que nous faisons",
  description:
    "Découvrez les programmes d'aide alimentaire, de subvention des denrées, de rations humanitaires et de semences résilientes de l'ONG PAC.",
};

export default function CeQueNousFaisonsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Nos programmes"
        title="Ce que nous faisons pour la sécurité alimentaire"
        description="Une approche structurée en deux temps : répondre aux besoins alimentaires immédiats avec dignité et soutenir la résilience durable des communautés."
        breadcrumb="Ce que nous faisons"
      />

      {/* Quick anchor navigation */}
      <div className="border-b border-pac-border bg-pac-light">
        <div className="pac-container flex flex-wrap gap-2 py-4">
          {PROGRAMS.map((program) => (
            <a
              key={program.id}
              href={`#${program.slug}`}
              className="rounded-none border border-pac-border bg-white px-4 py-1.5 font-heading text-xs font-bold text-pac-navy transition-colors hover:border-pac-sky hover:text-pac-sky"
            >
              {program.shortTitle}
            </a>
          ))}
        </div>
      </div>

      {/* Program details */}
      <section className="bg-pac-white py-14 sm:py-20">
        <div className="pac-container space-y-12">
          {PROGRAMS.map((program, index) => (
            <article
              key={program.id}
              id={program.slug}
              className={`scroll-mt-32 rounded-none border border-pac-border p-8 shadow-sm sm:p-10 ${
                index % 2 === 1 ? "bg-pac-light" : "bg-pac-white"
              }`}
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-none bg-pac-navy text-pac-yellow">
                  <ProgramIcon name={program.icon} className="h-8 w-8" />
                </div>

                <div className="flex-1">
                  <span className="inline-block rounded-none bg-pac-sky-soft px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-pac-navy">
                    {program.category}
                  </span>
                  <h2 className="mt-3 font-heading text-2xl font-extrabold text-pac-navy sm:text-3xl">
                    {program.title}
                  </h2>
                  <p className="mt-3 max-w-3xl text-base leading-relaxed text-pac-dark">
                    {program.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="rounded-none border border-pac-border bg-white p-5">
                      <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-pac-sky">
                        Objectif
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-pac-dark">
                        {program.objective}
                      </p>
                      <h3 className="mt-5 font-heading text-sm font-bold uppercase tracking-wider text-pac-sky">
                        Publics ciblés
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-pac-dark">
                        {program.target}
                      </p>
                    </div>

                    <div className="rounded-none border border-pac-border bg-white p-5">
                      <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-pac-sky">
                        Modalités d&apos;intervention
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {program.modalities.map((mod) => (
                          <li
                            key={mod}
                            className="flex items-start gap-2.5 text-sm text-pac-dark"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-pac-sky"
                              aria-hidden="true"
                            />
                            <span>{mod}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 flex items-start gap-2.5 rounded-none bg-pac-navy-soft px-4 py-3 text-xs text-pac-navy">
                    <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <p>{program.statusNote}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-pac-border bg-pac-navy-soft py-14">
        <div className="pac-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-pac-navy">
              Vous souhaitez soutenir un programme ?
            </h2>
            <p className="mt-2 text-base text-pac-dark">
              Partenaires institutionnels, mécènes, églises et bénévoles peuvent
              entrer en contact avec nos équipes.
            </p>
          </div>
          <Link
            href="/impliquez-vous#partenaire"
            className="inline-flex shrink-0 items-center gap-2 rounded-none bg-pac-yellow px-7 py-3.5 font-heading text-sm font-bold text-pac-navy shadow-sm transition-colors hover:bg-pac-yellow-hover"
          >
            <span>Devenir partenaire</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
