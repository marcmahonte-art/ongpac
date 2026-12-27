import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Info, Lock } from "lucide-react";
import { assetPath } from "@/lib/content";

export const metadata: Metadata = {
  title: "Connexion équipe",
  description:
    "Espace réservé aux membres habilités de l'équipe ONG PAC — Programme Alimentaire Chrétien.",
};

export default function LoginPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-pac-light py-16">
      <div className="pac-container flex justify-center">
        <div className="w-full max-w-md rounded-none border border-pac-border bg-white p-8 shadow-sm sm:p-10">
          <div className="flex flex-col items-center text-center">
            <Image
              src={assetPath("/images/logo-pac.png")}
              alt="Logo ONG PAC"
              width={64}
              height={64}
              className="h-16 w-16 object-contain"
            />
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-none bg-pac-navy-soft px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-pac-navy">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Espace équipe</span>
            </div>
            <h1 className="mt-3 font-heading text-2xl font-extrabold text-pac-navy">
              Connexion sécurisée
            </h1>
            <p className="mt-2 text-sm text-pac-muted">
              Accès réservé aux administrateurs, éditeurs et contributeurs
              autorisés de l&apos;ONG PAC.
            </p>
          </div>

          <form className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block font-heading text-xs font-bold uppercase tracking-wider text-pac-navy"
              >
                Identifiant email
              </label>
              <input
                id="login-email"
                type="email"
                disabled
                placeholder="prenom@ongpac.fr"
                className="mt-2 w-full cursor-not-allowed rounded-none border border-pac-border bg-pac-light px-4 py-2.5 text-sm text-pac-muted"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block font-heading text-xs font-bold uppercase tracking-wider text-pac-navy"
              >
                Mot de passe
              </label>
              <input
                id="login-password"
                type="password"
                disabled
                placeholder="••••••••"
                className="mt-2 w-full cursor-not-allowed rounded-none border border-pac-border bg-pac-light px-4 py-2.5 text-sm text-pac-muted"
              />
            </div>

            <button
              type="button"
              disabled
              className="mt-2 w-full cursor-not-allowed rounded-none bg-pac-navy/60 px-4 py-3 font-heading text-sm font-bold text-white"
            >
              Authentification en cours d&apos;intégration
            </button>
          </form>

          <div className="mt-6 flex items-start gap-2.5 rounded-none bg-pac-navy-soft p-3.5 text-xs text-pac-navy">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>
              Le fournisseur d&apos;authentification sécurisé (ex. Supabase
              Auth) et la gestion des rôles seront activés en Phase 4. Aucun
              identifiant n&apos;est stocké côté navigateur.
            </p>
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-pac-sky hover:text-pac-navy"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Retour au site public</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
