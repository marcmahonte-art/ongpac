import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Church,
  Handshake,
  Heart,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Impliquez-vous",
  description:
    "Soutenez l'ONG PAC : partenariats institutionnels, dons sécurisés, bénévolat et mobilisation des églises et communautés solidaires.",
};

export default function ImpliquezVousPage() {
  return (
    <>
      <PageHeader
        eyebrow="Agir à nos côtés"
        title="Impliquez-vous pour la sécurité alimentaire"
        description="Plusieurs voies d'engagement complémentaires permettent de soutenir concrètement l'action de l'ONG PAC auprès des ménages vulnérables."
        breadcrumb="Impliquez-vous"
      />

      <section className="bg-pac-white py-14 sm:py-20">
        <div className="pac-container space-y-10">
          {/* 1. Faire un don / Soutenir */}
          <article
            id="soutenir"
            className="scroll-mt-28 rounded-none border border-pac-border border-l-4 border-l-pac-yellow bg-pac-light p-8 sm:p-10"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-none bg-pac-yellow text-pac-navy">
                <Heart className="h-7 w-7" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <span className="font-heading text-xs font-bold uppercase tracking-wider text-pac-sky">
                  Contributions financières &amp; matérielles
                </span>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-pac-navy">
                  Faire un don en toute sécurité
                </h2>
                <p className="mt-3 max-w-3xl text-base leading-relaxed text-pac-dark">
                  Le module de don en ligne par carte bancaire sera activé{" "}
                  <strong>uniquement</strong> après intégration et validation
                  d&apos;un prestataire de paiement certifié. Par sécurité, nous
                  ne collectons jamais de numéro de carte bancaire dans un
                  formulaire maison.
                </p>
                <div className="mt-4 flex items-start gap-2.5 rounded-none bg-white p-4 text-sm text-pac-navy border border-pac-border">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-pac-sky"
                    aria-hidden="true"
                  />
                  <p>
                    En attendant l&apos;ouverture du paiement en ligne, vous
                    pouvez contacter directement notre équipe pour connaître les
                    modalités de soutien validées et les justificatifs
                    associés.
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-none bg-pac-navy px-6 py-3 font-heading text-sm font-bold text-white transition-colors hover:bg-pac-navy-dark"
                  >
                    <span>Contacter l&apos;équipe pour soutenir</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </article>

          {/* 2. Devenir partenaire */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article
              id="partenaire"
              className="scroll-mt-28 flex flex-col rounded-none border border-pac-border bg-white p-7 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-none bg-pac-navy-soft text-pac-navy">
                <Handshake className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-heading text-xl font-bold text-pac-navy">
                Devenir partenaire
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-pac-dark">
                ONG, fondations, institutions publiques et entreprises mécènes :
                unissons nos expertises techniques, logistiques ou financières
                sur les programmes prioritaires.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-pac-sky hover:text-pac-navy"
              >
                <span>Proposer un partenariat</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>

            <article
              id="benevole"
              className="scroll-mt-28 flex flex-col rounded-none border border-pac-border bg-white p-7 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-none bg-pac-sky-soft text-pac-navy">
                <Users className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-heading text-xl font-bold text-pac-navy">
                Devenir bénévole
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-pac-dark">
                Transmettez votre profil, vos compétences et vos disponibilités.
                Chaque participation est étudiée et validée par l&apos;équipe
                PAC avant toute affectation.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-pac-sky hover:text-pac-navy"
              >
                <span>Manifester son intérêt</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>

            <article
              id="eglises"
              className="scroll-mt-28 flex flex-col rounded-none border border-pac-border bg-white p-7 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-none bg-pac-yellow text-pac-navy">
                <Church className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-heading text-xl font-bold text-pac-navy">
                Églises &amp; communautés
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-pac-dark">
                Mobilisez votre assemblée ou votre réseau solidaire autour
                d&apos;actions concrètes de partage alimentaire, de collecte ou
                de sensibilisation.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-pac-sky hover:text-pac-navy"
              >
                <span>Organiser une action solidaire</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
