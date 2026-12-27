import type { Metadata } from "next";
import { Mail, Phone, ShieldAlert } from "lucide-react";
import { SITE_INFO } from "@/lib/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez l'équipe de l'ONG PAC — Programme Alimentaire Chrétien pour toute demande d'information, de partenariat ou de bénévolat.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Échanger avec nous"
        title="Contactez l'équipe ONG PAC"
        description="Pour toute question institutionnelle, proposition de partenariat ou demande d'information, utilisez le formulaire ci-dessous ou nos coordonnées directes."
        breadcrumb="Contact"
      />

      <section className="bg-pac-white py-14 sm:py-20">
        <div className="pac-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact info */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-none border border-pac-border bg-pac-light p-6 sm:p-8">
              <h2 className="font-heading text-xl font-extrabold text-pac-navy">
                Coordonnées communiquées
              </h2>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-pac-navy text-pac-yellow">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-heading text-xs font-bold uppercase tracking-wider text-pac-sky">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="mt-1 block break-all font-semibold text-pac-navy hover:text-pac-sky"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-pac-navy text-pac-yellow">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-heading text-xs font-bold uppercase tracking-wider text-pac-sky">
                      Téléphones
                    </p>
                    <ul className="mt-1 space-y-1 font-semibold text-pac-navy">
                      {SITE_INFO.phones.map((phone) => (
                        <li key={phone}>
                          <a
                            href={`tel:${phone.replace(/\s+/g, "")}`}
                            className="hover:text-pac-sky"
                          >
                            {phone}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2.5 rounded-none border border-pac-border bg-white p-4 text-xs text-pac-muted">
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-pac-sky"
                  aria-hidden="true"
                />
                <p>
                  L&apos;attribution exacte de chaque numéro à un bureau ou à
                  WhatsApp sera affichée après confirmation officielle par
                  l&apos;ONG.
                </p>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-7">
            <div className="rounded-none border border-pac-border bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-heading text-xl font-extrabold text-pac-navy">
                Envoyer un message
              </h2>
              <p className="mt-2 text-sm text-pac-muted">
                Les champs marqués d&apos;un astérisque (*) sont obligatoires.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
