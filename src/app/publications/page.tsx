import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { PublicationsClient } from "@/components/publications/PublicationsClient";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Actualités, rapports institutionnels et appels à l'action de l'ONG PAC — Programme Alimentaire Chrétien.",
};

export default function PublicationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Centre de ressources"
        title="Publications, rapports & appels à l'action"
        description="Retrouvez nos actualités, nos notes de gouvernance et nos appels à mobilisation. Les documents PDF audités seront ajoutés ici dès validation officielle."
        breadcrumb="Publications"
      />

      <section className="bg-pac-white py-12 sm:py-16">
        <div className="pac-container">
          <Suspense
            fallback={
              <div className="rounded-none border border-pac-border bg-pac-light p-8 text-sm text-pac-muted">
                Chargement des publications...
              </div>
            }
          >
            <PublicationsClient />
          </Suspense>
        </div>
      </section>
    </>
  );
}
