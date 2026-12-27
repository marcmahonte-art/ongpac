"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm({
  defaultSubject = "Information générale",
}: {
  defaultSubject?: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consent) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-none border border-pac-border bg-pac-sky-soft p-8 text-pac-navy">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="h-6 w-6 text-pac-sky" aria-hidden="true" />
          <h3 className="font-heading text-lg font-bold">
            Message préparé avec succès
          </h3>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-pac-dark">
          Merci <strong>{name}</strong>. Dans cette version MVP, l&apos;envoi
          automatisé côté serveur n&apos;est pas encore connecté. Vous pouvez
          également écrire directement à{" "}
          <a
            href="mailto:programmealimentairec@gmail.com"
            className="font-semibold text-pac-sky underline"
          >
            programmealimentairec@gmail.com
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
          className="mt-5 rounded-none bg-pac-navy px-4 py-2 font-heading text-xs font-bold text-white hover:bg-pac-navy-dark"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-heading text-xs font-bold uppercase tracking-wider text-pac-navy"
          >
            Nom complet *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Votre nom et prénom"
            className="mt-2 w-full rounded-none border border-pac-border bg-white px-4 py-2.5 text-sm text-pac-dark placeholder:text-pac-muted focus:border-pac-sky"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-heading text-xs font-bold uppercase tracking-wider text-pac-navy"
          >
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="vous@exemple.org"
            className="mt-2 w-full rounded-none border border-pac-border bg-white px-4 py-2.5 text-sm text-pac-dark placeholder:text-pac-muted focus:border-pac-sky"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-country"
            className="block font-heading text-xs font-bold uppercase tracking-wider text-pac-navy"
          >
            Pays
          </label>
          <input
            id="contact-country"
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Ex. Burkina Faso, France..."
            className="mt-2 w-full rounded-none border border-pac-border bg-white px-4 py-2.5 text-sm text-pac-dark placeholder:text-pac-muted focus:border-pac-sky"
          />
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block font-heading text-xs font-bold uppercase tracking-wider text-pac-navy"
          >
            Objet *
          </label>
          <select
            id="contact-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="mt-2 w-full rounded-none border border-pac-border bg-white px-4 py-2.5 text-sm text-pac-dark focus:border-pac-sky"
          >
            <option>Information générale</option>
            <option>Partenariat institutionnel</option>
            <option>Soutien / Don</option>
            <option>Bénévolat</option>
            <option>Église / Communauté solidaire</option>
            <option>Presse / Média</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-heading text-xs font-bold uppercase tracking-wider text-pac-navy"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Expliquez-nous votre demande..."
          className="mt-2 w-full rounded-none border border-pac-border bg-white px-4 py-2.5 text-sm text-pac-dark placeholder:text-pac-muted focus:border-pac-sky"
        />
      </div>

      <label className="flex items-start gap-3 text-xs leading-relaxed text-pac-dark">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded-none border-pac-border accent-pac-navy"
        />
        <span>
          J&apos;accepte que les informations saisies soient utilisées uniquement
          pour répondre à ma demande, conformément à la{" "}
          <Link
            href="/politique-de-confidentialite"
            className="font-semibold text-pac-sky underline"
          >
            politique de confidentialité
          </Link>
          .
        </span>
      </label>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-pac-navy px-7 py-3.5 font-heading text-sm font-bold text-white shadow-sm transition-colors hover:bg-pac-navy-dark sm:w-auto"
      >
        <span>Envoyer</span>
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
