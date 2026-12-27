import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Globe, ShieldCheck, ArrowRight } from "lucide-react";
import {
  SITE_INFO,
  TRANSPARENCY_PILLARS,
  VALUES,
} from "@/lib/content";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "À propos de PAC",
  description:
    "Découvrez la mission, la vision, les valeurs, l'approche chrétienne et les principes de transparence statutaire de l'ONG PAC.",
};

export default function AProposPage() {
  return (
    <>
      <PageHeader
        eyebrow="Notre identité"
        title="À propos de l'ONG PAC — Programme Alimentaire Chrétien"
        description="« Un pour tous, tous pour un » : une organisation humanitaire chrétienne résolument engagée pour la sécurité alimentaire, la dignité et la solidarité."
        breadcrumb="À propos"
      />

      {/* Mission & Vision */}
      <section className="bg-pac-white py-14 sm:py-20">
        <div className="pac-container grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-none border border-pac-border bg-pac-light p-8">
            <p className="font-heading text-xs font-bold uppercase tracking-wider text-pac-sky">
              Notre mission
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-pac-navy">
              Partager les ressources et protéger la dignité
            </h2>
            <p className="mt-4 text-base leading-relaxed text-pac-dark">
              L&apos;ONG PAC agit pour améliorer l&apos;accès à l&apos;alimentation
              des ménages vulnérables à travers l&apos;aide alimentaire, la
              subvention des denrées de première nécessité, les rations
              humanitaires et le soutien à la résilience agricole.
            </p>
          </div>

          <div className="rounded-none border border-pac-border bg-pac-navy p-8 text-white">
            <p className="font-heading text-xs font-bold uppercase tracking-wider text-pac-yellow">
              Notre vision
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-white">
              Un monde où chacun accède à une alimentation suffisante
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Nous œuvrons aux côtés des communautés locales et des partenaires
              pour bâtir des solutions solidaires, responsables et durables face
              à l&apos;insécurité alimentaire en Afrique et ailleurs.
            </p>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="border-y border-pac-border bg-pac-light py-14 sm:py-20">
        <div className="pac-container">
          <p className="font-heading text-xs font-bold uppercase tracking-wider text-pac-sky">
            Nos fondements
          </p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-pac-navy sm:text-3xl">
            Les valeurs qui guident notre action
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="rounded-none border border-pac-border bg-white p-6 shadow-sm"
              >
                <h3 className="font-heading text-lg font-bold text-pac-navy">
                  {value.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-pac-dark">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approche chrétienne */}
      <section id="approche-chretienne" className="scroll-mt-28 bg-pac-white py-14 sm:py-20">
        <div className="pac-container">
          <div className="rounded-none border border-pac-border border-l-4 border-l-pac-yellow bg-pac-light p-8 sm:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-start">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-none bg-pac-navy text-pac-yellow">
                <BookOpen className="h-7 w-7" aria-hidden="true" />
              </div>
              <div>
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-pac-sky">
                  Identité chrétienne &amp; impartialité
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-pac-navy">
                  Une foi assumée, une aide accordée sans distinction
                </h2>
                <blockquote className="mt-4 font-heading text-xl font-bold text-pac-navy">
                  {SITE_INFO.bibleVerse}{" "}
                  <span className="text-base font-semibold text-pac-sky">
                    — {SITE_INFO.bibleReference}
                  </span>
                </blockquote>
                <p className="mt-3 text-base leading-relaxed text-pac-dark">
                  Notre identité chrétienne motive notre engagement en faveur du
                  partage et de la justice sociale. Dans le même temps, notre
                  action demeure strictement humanitaire, institutionnelle et
                  ouverte à toute personne dans le besoin, sans condition de
                  croyance ni d&apos;origine.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparence & Gouvernance */}
      <section
        id="transparence"
        className="scroll-mt-28 border-t border-pac-border bg-pac-light py-14 sm:py-20"
      >
        <div className="pac-container">
          <div className="flex items-center gap-2.5 text-pac-sky">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            <p className="font-heading text-xs font-bold uppercase tracking-wider">
              Transparence &amp; Redevabilité
            </p>
          </div>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-pac-navy sm:text-3xl">
            Gouvernance statutaire et rigueur de publication
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TRANSPARENCY_PILLARS.map((pillar) => (
              <div
                key={pillar.label}
                className="rounded-none border border-pac-border bg-white p-6 shadow-sm"
              >
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-pac-sky">
                  {pillar.label}
                </p>
                <p className="mt-2 font-heading text-2xl font-extrabold text-pac-navy">
                  {pillar.value}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-pac-dark">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-none border border-pac-border bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-pac-navy">
              <Globe className="h-5 w-5 text-pac-sky" aria-hidden="true" />
              <h3 className="font-heading text-lg font-bold">
                Zones et pays mentionnés (en cours de clarification)
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-pac-dark">
              Les documents préparatoires de l&apos;ONG PAC mentionnent les pays
              et villes suivants. Avant l&apos;affichage d&apos;une carte de
              présence mondiale officielle, une distinction claire sera établie
              entre <strong>pays d&apos;intervention humanitaire</strong>,{" "}
              <strong>bureaux/représentations</strong> et{" "}
              <strong>réseaux de partenaires</strong>.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SITE_INFO.mentionedRegions.map((region) => (
                <span
                  key={region}
                  className="rounded-none border border-pac-border bg-pac-light px-3.5 py-1 text-xs font-semibold text-pac-navy"
                >
                  {region}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/publications?cat=rapport"
              className="inline-flex items-center gap-2 rounded-none bg-pac-navy px-6 py-3 font-heading text-sm font-bold text-white transition-colors hover:bg-pac-navy-dark"
            >
              <span>Consulter la rubrique Rapports</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
