import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, Lock, MapPin } from "lucide-react";
import { SITE_INFO, assetPath } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-pac-navy text-white">
      {/* Subtle yellow brand accent stripe */}
      <div className="h-1.5 w-full bg-pac-yellow" aria-hidden="true" />

      <div className="pac-container py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Col 1 — Identité */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <div className="rounded-none bg-white p-2.5 shadow-sm">
                <Image
                  src={assetPath("/images/logo-pac.png")}
                  alt="Logo ONG PAC"
                  width={52}
                  height={52}
                  className="h-12 w-12 object-contain"
                />
              </div>
              <div>
                <p className="font-heading text-lg font-extrabold text-white">
                  {SITE_INFO.name}
                </p>
                <p className="text-xs font-medium uppercase tracking-wider text-pac-yellow">
                  {SITE_INFO.fullName}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/85">
              L&apos;ONG PAC — Programme Alimentaire Chrétien est une
              organisation humanitaire engagée pour lutter contre la faim,
              soutenir les communautés et promouvoir la dignité humaine, dans
              l&apos;esprit de l&apos;Évangile.
            </p>
            <p className="mt-4 inline-block rounded-none bg-pac-yellow px-3.5 py-1 font-heading text-xs font-bold text-pac-navy">
              « {SITE_INFO.motto} »
            </p>
          </div>

          {/* Col 2 — Découvrir */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-pac-yellow">
              Découvrir
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li>
                <Link href="/a-propos" className="hover:text-pac-yellow transition-colors">
                  À propos de PAC
                </Link>
              </li>
              <li>
                <Link
                  href="/ce-que-nous-faisons"
                  className="hover:text-pac-yellow transition-colors"
                >
                  Ce que nous faisons
                </Link>
              </li>
              <li>
                <Link
                  href="/a-propos#approche-chretienne"
                  className="hover:text-pac-yellow transition-colors"
                >
                  Approche chrétienne
                </Link>
              </li>
              <li>
                <Link
                  href="/a-propos#transparence"
                  className="hover:text-pac-yellow transition-colors"
                >
                  Transparence
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 — Publications */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-pac-yellow">
              Publications
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li>
                <Link
                  href="/publications?cat=actualite"
                  className="hover:text-pac-yellow transition-colors"
                >
                  Actualités
                </Link>
              </li>
              <li>
                <Link
                  href="/publications?cat=rapport"
                  className="hover:text-pac-yellow transition-colors"
                >
                  Rapports
                </Link>
              </li>
              <li>
                <Link
                  href="/publications?cat=appel"
                  className="hover:text-pac-yellow transition-colors"
                >
                  Appels à l&apos;action
                </Link>
              </li>
              <li>
                <Link href="/publications" className="hover:text-pac-yellow transition-colors">
                  Tout voir
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4 — Nous soutenir */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-pac-yellow">
              Impliquez-vous
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li>
                <Link
                  href="/impliquez-vous#soutenir"
                  className="hover:text-pac-yellow transition-colors"
                >
                  Soutenir nos actions
                </Link>
              </li>
              <li>
                <Link
                  href="/impliquez-vous#partenaire"
                  className="hover:text-pac-yellow transition-colors"
                >
                  Devenir partenaire
                </Link>
              </li>
              <li>
                <Link
                  href="/impliquez-vous#benevole"
                  className="hover:text-pac-yellow transition-colors"
                >
                  Devenir bénévole
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-pac-yellow transition-colors">
                  Nous contacter
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5 — Contact */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-pac-yellow">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-pac-yellow" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="break-all hover:text-pac-yellow transition-colors"
                >
                  {SITE_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-pac-yellow" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  {SITE_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="hover:text-pac-yellow transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pac-yellow" aria-hidden="true" />
                <span className="text-xs leading-relaxed text-white/75">
                  Zones et représentations communiquées en cours de confirmation
                  officielle.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/80 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>© 2026 ONG PAC — Programme Alimentaire Chrétien. Tous droits réservés.</p>
            <span className="hidden text-pac-yellow sm:inline">|</span>
            <p className="font-heading font-semibold italic text-pac-yellow">
              Solidarité · Partage · Espérance
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/mentions-legales"
              className="hover:text-pac-yellow transition-colors"
            >
              Mentions légales
            </Link>
            <Link
              href="/politique-de-confidentialite"
              className="hover:text-pac-yellow transition-colors"
            >
              Politique de confidentialité
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 hover:text-pac-yellow transition-colors"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Connexion équipe</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
