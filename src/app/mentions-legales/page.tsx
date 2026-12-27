import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SITE_INFO } from "@/lib/content";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales de l'ONG PAC — Programme Alimentaire Chrétien.",
};

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Informations réglementaires"
        title="Mentions légales"
        description="Éléments d'identification de l'ONG PAC — Programme Alimentaire Chrétien (à compléter avec les pièces officielles avant mise en production)."
        breadcrumb="Mentions légales"
      />
      <section className="bg-pac-white py-14 sm:py-20">
        <div className="pac-container max-w-3xl space-y-8 text-base leading-relaxed text-pac-dark">
          <div>
            <h2 className="font-heading text-xl font-bold text-pac-navy">
              Éditeur du site
            </h2>
            <p className="mt-2">
              <strong>{SITE_INFO.name} — {SITE_INFO.fullName}</strong>. Le
              numéro de récépissé, le statut juridique exact, le pays
              d&apos;enregistrement et l&apos;adresse du siège officiel seront
              publiés dès validation administrative finale.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-pac-navy">
              Contact
            </h2>
            <p className="mt-2">
              Email :{" "}
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="font-semibold text-pac-sky underline"
              >
                {SITE_INFO.email}
              </a>
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-pac-navy">
              Propriété intellectuelle
            </h2>
            <p className="mt-2">
              Le logo officiel, les textes validés et les éléments de la charte
              graphique sont la propriété de l&apos;ONG PAC. Toute reproduction
              non autorisée est interdite.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
