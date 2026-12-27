import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  FileText,
  Handshake,
  Heart,
  ShieldCheck,
  Target,
  Users,
  Wheat,
} from "lucide-react";
import {
  PROGRAMS,
  PUBLICATIONS,
  SITE_INFO,
  TRANSPARENCY_PILLARS,
  assetPath,
} from "@/lib/content";
import { ProgramIcon } from "@/components/ui/ProgramIcon";
import {
  BrandWave,
  SubtleCrossMotif,
  WheatMotif,
} from "@/components/ui/BrandMotifs";

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-pac-white">
        <WheatMotif className="absolute top-6 right-[42%] hidden h-64 w-32 text-pac-yellow/30 lg:block" />

        <div className="pac-container relative z-10 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Text column */}
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-none bg-pac-yellow px-4 py-1.5 font-heading text-xs font-bold uppercase tracking-wider text-pac-navy shadow-xs">
                <span>Agir ensemble pour {SITE_INFO.signature.toLowerCase()}</span>
              </p>

              <h1 className="mt-6 font-heading text-3xl font-extrabold leading-tight text-pac-navy sm:text-4xl lg:text-[2.95rem] lg:leading-[1.12]">
                Partage ton pain avec celui qui a{" "}
                <span className="text-pac-sky">faim</span>.
              </h1>

              <p className="mt-5 max-w-xl text-lg leading-relaxed text-pac-dark">
                {SITE_INFO.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-col flex-wrap gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/ce-que-nous-faisons"
                  className="inline-flex whitespace-nowrap items-center justify-center gap-2 rounded-none bg-pac-navy px-6 py-3.5 font-heading text-sm font-bold text-white shadow-sm transition-colors hover:bg-pac-navy-dark"
                >
                  <span>Découvrir nos actions</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/impliquez-vous"
                  className="inline-flex whitespace-nowrap items-center justify-center gap-2 rounded-none bg-pac-yellow px-6 py-3.5 font-heading text-sm font-bold text-pac-navy shadow-sm transition-colors hover:bg-pac-yellow-hover"
                >
                  <Heart className="h-4 w-4 shrink-0 fill-pac-navy" aria-hidden="true" />
                  <span>Nous soutenir</span>
                </Link>
                <Link
                  href="/a-propos"
                  className="inline-flex whitespace-nowrap items-center justify-center gap-2 rounded-none border-2 border-pac-navy bg-white px-6 py-3 font-heading text-sm font-bold text-pac-navy transition-colors hover:bg-pac-navy-soft"
                >
                  <span>En savoir plus</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Image column */}
            <div className="relative lg:col-span-6">
              <div className="relative overflow-hidden rounded-none border border-pac-border bg-pac-light shadow-lg">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={assetPath("/images/hero-solidarite.jpg")}
                    alt="Solidarité alimentaire : remise d'un sac de céréales dans une cour communautaire au Burkina Faso"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-pac-border bg-white px-5 py-3 text-xs text-pac-muted">
                  <span>
                    Solidarité alimentaire et dignité humaine au cœur de nos
                    actions.
                  </span>
                  <span className="shrink-0 font-semibold text-pac-navy">
                    Illustration
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Brand wave transitioning directly into the 3-pillar Navy strip */}
        <BrandWave className="h-12 w-full sm:h-16" />

        {/* 3-pillar identity strip directly from Brand Guide */}
        <div className="bg-pac-navy text-white">
          <div className="pac-container py-6">
            <div className="grid grid-cols-1 divide-y divide-white/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="flex items-center justify-center gap-3 py-3 sm:py-1">
                <Wheat className="h-6 w-6 shrink-0 text-pac-yellow" aria-hidden="true" />
                <span className="font-heading text-sm font-bold tracking-wide">
                  Alimentation pour tous
                </span>
              </div>
              <div className="flex items-center justify-center gap-3 py-3 sm:py-1">
                <Users className="h-6 w-6 shrink-0 text-pac-yellow" aria-hidden="true" />
                <span className="font-heading text-sm font-bold tracking-wide">
                  Solidarité communautaire
                </span>
              </div>
              <div className="flex items-center justify-center gap-3 py-3 sm:py-1">
                <Handshake className="h-6 w-6 shrink-0 text-pac-yellow" aria-hidden="true" />
                <span className="font-heading text-sm font-bold tracking-wide">
                  Foi et partage
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BLOC DE CONVICTION BIBLIQUE — LUC 9:13 */}
      <section className="bg-pac-light py-14 sm:py-16">
        <div className="pac-container">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-none border border-pac-border border-l-4 border-l-pac-yellow bg-pac-white p-8 shadow-sm sm:p-10">
            <SubtleCrossMotif className="absolute -right-2 -bottom-4 h-40 w-32 text-pac-navy/6" />
            <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:gap-8">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-none bg-pac-navy text-pac-yellow">
                <BookOpen className="h-7 w-7" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-pac-sky">
                  Notre source d&apos;inspiration — {SITE_INFO.bibleReference}
                </p>
                <blockquote className="mt-2 font-heading text-2xl font-bold text-pac-navy sm:text-[1.75rem]">
                  {SITE_INFO.bibleVerse}
                </blockquote>
                <p className="mt-3 text-base leading-relaxed text-pac-dark">
                  {SITE_INFO.bibleNote}
                </p>
                <p className="mt-3 text-xs text-pac-muted">
                  La traduction biblique définitive sera confirmée par
                  l&apos;ONG avant la mise en ligne officielle.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRÉSENTATION DE PAC & IMPARTIALITÉ */}
      <section className="bg-pac-white py-16 sm:py-20">
        <div className="pac-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="font-heading text-xs font-bold uppercase tracking-wider text-pac-sky">
                Qui sommes-nous
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-pac-navy sm:text-3xl">
                Une organisation humanitaire chrétienne au service de tous
              </h2>
              <p className="mt-4 text-base leading-relaxed text-pac-dark">
                L&apos;ONG PAC — Programme Alimentaire Chrétien — se mobilise
                pour répondre aux besoins alimentaires urgents et soutenir des
                dynamiques locales plus durables. Notre identité chrétienne est
                assumée avec sobriété : elle fonde notre engagement pour le
                partage, la dignité et la solidarité.
              </p>
              <p className="mt-4 text-base leading-relaxed text-pac-dark">
                Notre action s&apos;inscrit dans un cadre impartial et
                apolitique, au bénéfice des ménages et des communautés selon
                leurs besoins prioritaires.
              </p>
              <div className="mt-7">
                <Link
                  href="/a-propos"
                  className="inline-flex items-center gap-2 font-heading text-sm font-bold text-pac-sky transition-colors hover:text-pac-navy"
                >
                  <span>En savoir plus sur l&apos;ONG PAC</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-none border border-pac-border bg-pac-navy p-8 text-white shadow-sm">
                <div className="flex items-center gap-2.5 text-pac-yellow">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  <p className="font-heading text-xs font-bold uppercase tracking-wider">
                    {SITE_INFO.statuteSource}
                  </p>
                </div>
                <p className="mt-4 text-base leading-relaxed text-white/95">
                  « {SITE_INFO.statuteQuote} »
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4 text-xs text-white/75">
                  <span>Devise : {SITE_INFO.motto}</span>
                  <Link
                    href="/a-propos#transparence"
                    className="font-semibold text-pac-yellow hover:underline"
                  >
                    Voir notre gouvernance →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. NOS PROGRAMMES (Urgence, Accès alimentaire, Résilience) */}
      <section className="border-y border-pac-border bg-pac-light py-16 sm:py-20">
        <div className="pac-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-heading text-xs font-bold uppercase tracking-wider text-pac-sky">
                Ce que nous faisons
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-pac-navy sm:text-3xl">
                Nos programmes de sécurité alimentaire
              </h2>
              <p className="mt-3 text-base text-pac-dark">
                Inspirés des standards humanitaires internationaux, nos axes
                articulent la réponse immédiate et le renforcement durable des
                communautés.
              </p>
            </div>
            <Link
              href="/ce-que-nous-faisons"
              className="inline-flex shrink-0 items-center gap-2 rounded-none border border-pac-navy bg-white px-4 py-2.5 font-heading text-sm font-bold text-pac-navy transition-colors hover:bg-pac-navy hover:text-white"
            >
              <span>Tous les programmes</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROGRAMS.map((program) => (
              <article
                key={program.id}
                className="flex flex-col rounded-none border border-pac-border bg-pac-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-none bg-pac-sky-soft text-pac-navy">
                    <ProgramIcon name={program.icon} className="h-6 w-6" />
                  </div>
                  <span className="rounded-none bg-pac-navy-soft px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-wide text-pac-navy">
                    {program.category}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-lg font-bold text-pac-navy">
                  {program.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-pac-dark">
                  {program.summary}
                </p>

                <Link
                  href={`/ce-que-nous-faisons#${program.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-pac-sky transition-colors hover:text-pac-navy"
                >
                  <span>En savoir plus</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. NOTRE AMBITION AU BURKINA FASO */}
      <section className="bg-pac-white py-16 sm:py-20">
        <div className="pac-container">
          <div className="overflow-hidden rounded-none border border-pac-border bg-pac-navy text-white shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-7 lg:p-12">
                <div className="inline-flex w-fit items-center gap-2 rounded-none bg-pac-yellow px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-wider text-pac-navy">
                  <Target className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ambition / Objectif annoncé</span>
                </div>

                <h2 className="mt-5 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                  Burkina Faso : préparer l&apos;objectif 2027
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/90">
                  À partir de janvier 2027, l&apos;ONG PAC porte l&apos;ambition
                  de mobiliser des ressources et des partenaires pour
                  accompagner jusqu&apos;à{" "}
                  <strong className="text-pac-yellow">
                    1 million de ménages
                  </strong>{" "}
                  au Burkina Faso.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  Cet objectif est affiché comme une{" "}
                  <strong>ambition en cours de structuration</strong> — et non
                  comme un résultat déjà atteint. Le calendrier, la capacité
                  opérationnelle et les zones détaillées seront confirmés avec
                  nos partenaires.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/impliquez-vous#partenaire"
                    className="inline-flex items-center gap-2 rounded-none bg-pac-yellow px-6 py-3 font-heading text-sm font-bold text-pac-navy transition-colors hover:bg-pac-yellow-hover"
                  >
                    <span>Soutenir cette ambition</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/publications?cat=appel"
                    className="inline-flex items-center gap-2 rounded-none border-2 border-white/40 px-6 py-3 font-heading text-sm font-bold text-white transition-colors hover:bg-white/10"
                  >
                    <span>Lire l&apos;appel à l&apos;action</span>
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[280px] lg:col-span-5">
                <Image
                  src={assetPath("/images/semences-resilience.jpg")}
                  alt="Résilience agricole et accompagnement communautaire au Burkina Faso"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. RÉSULTATS, GOUVERNANCE & TRANSPARENCE */}
      <section className="border-y border-pac-border bg-pac-light py-16 sm:py-20">
        <div className="pac-container">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-bold uppercase tracking-wider text-pac-sky">
              Transparence &amp; Redevabilité
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-pac-navy sm:text-3xl">
              Des engagements clairs, des chiffres uniquement vérifiés
            </h2>
            <p className="mt-3 text-base text-pac-dark">
              À l&apos;image des grandes ONG internationales, aucun indicateur
              chiffré n&apos;est publié sans période, périmètre géographique et
              source documentée.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TRANSPARENCY_PILLARS.map((pillar) => (
              <div
                key={pillar.label}
                className="rounded-none border border-pac-border bg-pac-white p-6 shadow-sm"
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
        </div>
      </section>

      {/* 7. ACTUALITÉS RÉCENTES (3 cartes max) */}
      <section className="bg-pac-white py-16 sm:py-20">
        <div className="pac-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-heading text-xs font-bold uppercase tracking-wider text-pac-sky">
                Publications
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-pac-navy sm:text-3xl">
                Actualités, rapports &amp; appels à l&apos;action
              </h2>
            </div>
            <Link
              href="/publications"
              className="inline-flex items-center gap-2 font-heading text-sm font-bold text-pac-sky transition-colors hover:text-pac-navy"
            >
              <span>Voir toutes les publications</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PUBLICATIONS.map((pub) => (
              <article
                key={pub.slug}
                className="flex flex-col overflow-hidden rounded-none border border-pac-border bg-pac-white shadow-sm transition-shadow hover:shadow-md"
              >
                {pub.image ? (
                  <div className="relative aspect-[16/10] w-full bg-pac-light">
                    <Image
                      src={pub.image}
                      alt={pub.imageAlt ?? pub.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/10] w-full items-center justify-center bg-pac-navy-soft text-pac-navy">
                    <FileText className="h-12 w-12 opacity-70" aria-hidden="true" />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span
                      className={`rounded-none px-3 py-1 font-heading font-bold uppercase tracking-wide ${
                        pub.category === "appel"
                          ? "bg-pac-yellow text-pac-navy"
                          : pub.category === "rapport"
                            ? "bg-pac-navy text-white"
                            : "bg-pac-sky-soft text-pac-navy"
                      }`}
                    >
                      {pub.categoryLabel}
                    </span>
                    <span className="font-medium text-pac-muted">
                      {pub.dateLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-pac-navy">
                    {pub.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-pac-dark">
                    {pub.excerpt}
                  </p>

                  <Link
                    href={`/publications?cat=${pub.category}`}
                    className="mt-5 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-pac-sky transition-colors hover:text-pac-navy"
                  >
                    <span>Lire la suite</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. APPEL AUX PARTENAIRES, DONATEURS & ÉGLISES */}
      <section className="border-t border-pac-border bg-pac-navy-soft py-16 sm:py-20">
        <div className="pac-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-wider text-pac-sky">
              Agir ensemble
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-pac-navy sm:text-3xl">
              Chaque partenariat renforce notre impact sur le terrain
            </h2>
            <p className="mt-4 text-base leading-relaxed text-pac-dark">
              Institutions, fondations, entreprises mécènes, églises,
              communautés chrétiennes ou bénévoles : rejoignez la mobilisation
              pour un accès digne à l&apos;alimentation.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-none border border-pac-border bg-white p-6 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-none bg-pac-navy-soft text-pac-navy">
                <Handshake className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-pac-navy">
                Partenaires &amp; Institutions
              </h3>
              <p className="mt-2 text-sm text-pac-dark">
                Co-construisez des actions alimentaires, agricoles ou
                logistiques adaptées aux besoins locaux.
              </p>
            </div>

            <div className="rounded-none border border-pac-border bg-white p-6 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-none bg-pac-yellow text-pac-navy">
                <Heart className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-pac-navy">
                Donateurs &amp; Mécènes
              </h3>
              <p className="mt-2 text-sm text-pac-dark">
                Contactez nos équipes pour contribuer de manière sécurisée et
                suivre l&apos;affectation de votre soutien.
              </p>
            </div>

            <div className="rounded-none border border-pac-border bg-white p-6 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-none bg-pac-sky-soft text-pac-navy">
                <Users className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-pac-navy">
                Bénévoles &amp; Églises
              </h3>
              <p className="mt-2 text-sm text-pac-dark">
                Mettez vos compétences et votre communauté au service des
                actions solidaires de PAC.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/impliquez-vous#partenaire"
              className="inline-flex items-center gap-2 rounded-none bg-pac-navy px-7 py-3.5 font-heading text-sm font-bold text-white shadow-sm transition-colors hover:bg-pac-navy-dark"
            >
              <span>Devenir partenaire</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-none border-2 border-pac-navy bg-white px-7 py-3.5 font-heading text-sm font-bold text-pac-navy transition-colors hover:bg-pac-light"
            >
              <span>Nous contacter</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
