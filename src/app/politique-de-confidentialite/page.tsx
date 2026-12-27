import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SITE_INFO } from "@/lib/content";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Engagement de l'ONG PAC en matière de protection des données personnelles et de confidentialité.",
};

export default function PolitiqueConfidentialitePage() {
  return (
    <>
      <PageHeader
        eyebrow="Protection des données"
        title="Politique de confidentialité"
        description="Principes appliqués au traitement des données personnelles collectées via les formulaires du site ONG PAC."
        breadcrumb="Politique de confidentialité"
      />
      <section className="bg-pac-white py-14 sm:py-20">
        <div className="pac-container max-w-3xl space-y-8 text-base leading-relaxed text-pac-dark">
          <div>
            <h2 className="font-heading text-xl font-bold text-pac-navy">
              Finalité des données collectées
            </h2>
            <p className="mt-2">
              Les informations transmises via le formulaire de contact sont
              utilisées exclusivement pour répondre aux demandes d&apos;information,
              de partenariat ou de bénévolat. Aucune donnée n&apos;est vendue ou
              cédée à des tiers.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-pac-navy">
              Données des bénéficiaires
            </h2>
            <p className="mt-2">
              Conformément à nos engagements de dignité et de protection, aucune
              donnée personnelle de bénéficiaire n&apos;est publiée sur le site
              public.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-pac-navy">
              Vos droits
            </h2>
            <p className="mt-2">
              Pour demander l&apos;accès, la rectification ou la suppression de
              vos données, écrivez à{" "}
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="font-semibold text-pac-sky underline"
              >
                {SITE_INFO.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
