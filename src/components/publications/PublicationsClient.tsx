"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import { Calendar, FileText, Info, MapPin, Search } from "lucide-react";
import {
  PUBLICATIONS,
  type PublicationCategory,
  type PublicationItem,
} from "@/lib/content";

const FILTERS: { key: "all" | PublicationCategory; label: string }[] = [
  { key: "all", label: "Toutes" },
  { key: "actualite", label: "Actualités" },
  { key: "rapport", label: "Rapports" },
  { key: "appel", label: "Appels à l'action" },
];

export function PublicationsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const paramCat = searchParams.get("cat");
  const initialCat: "all" | PublicationCategory =
    paramCat === "actualite" || paramCat === "rapport" || paramCat === "appel"
      ? paramCat
      : "all";

  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<PublicationItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLICATIONS.filter((pub) => {
      const matchCat = initialCat === "all" || pub.category === initialCat;
      const matchQuery =
        !q ||
        pub.title.toLowerCase().includes(q) ||
        pub.excerpt.toLowerCase().includes(q) ||
        pub.zone.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [initialCat, query]);

  const setCategory = (cat: "all" | PublicationCategory) => {
    if (cat === "all") {
      router.push("/publications", { scroll: false });
    } else {
      router.push(`/publications?cat=${cat}`, { scroll: false });
    }
  };

  return (
    <div className="space-y-8">
      {/* Toolbar: filters + search */}
      <div className="flex flex-col gap-4 rounded-none border border-pac-border bg-pac-light p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrer par catégorie">
          {FILTERS.map((f) => {
            const active = initialCat === f.key;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(f.key)}
                className={`rounded-none px-4 py-2 font-heading text-xs font-bold transition-colors ${
                  active
                    ? "bg-pac-navy text-white"
                    : "border border-pac-border bg-white text-pac-navy hover:bg-pac-navy-soft"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-pac-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un titre, une zone..."
            aria-label="Rechercher une publication"
            className="w-full rounded-none border border-pac-border bg-white py-2.5 pr-4 pl-10 text-sm text-pac-dark placeholder:text-pac-muted focus:border-pac-sky"
          />
        </div>
      </div>

      {/* Results list */}
      {filtered.length === 0 ? (
        <div className="rounded-none border border-pac-border bg-white p-10 text-center">
          <p className="font-heading text-lg font-bold text-pac-navy">
            Aucune publication ne correspond à votre recherche.
          </p>
          <p className="mt-2 text-sm text-pac-muted">
            Essayez un autre mot-clé ou réinitialisez les filtres.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pub) => (
            <article
              key={pub.slug}
              className="flex flex-col overflow-hidden rounded-none border border-pac-border bg-white shadow-sm transition-shadow hover:shadow-md"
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
                <span
                  className={`w-fit rounded-none px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-wide ${
                    pub.category === "appel"
                      ? "bg-pac-yellow text-pac-navy"
                      : pub.category === "rapport"
                        ? "bg-pac-navy text-white"
                        : "bg-pac-sky-soft text-pac-navy"
                  }`}
                >
                  {pub.categoryLabel}
                </span>

                <h2 className="mt-3.5 font-heading text-lg font-bold leading-snug text-pac-navy">
                  {pub.title}
                </h2>

                <div className="mt-2.5 flex flex-wrap gap-3 text-xs text-pac-muted">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {pub.dateLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {pub.zone}
                  </span>
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-pac-dark">
                  {pub.excerpt}
                </p>

                <button
                  type="button"
                  onClick={() => setSelected(pub)}
                  className="mt-5 w-full rounded-none border border-pac-navy px-4 py-2.5 font-heading text-sm font-bold text-pac-navy transition-colors hover:bg-pac-navy hover:text-white"
                >
                  Lire la publication
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Detail reading drawer / modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-pac-navy/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pub-dialog-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-none border border-pac-border bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="rounded-none bg-pac-yellow px-3 py-1 font-heading text-xs font-bold uppercase text-pac-navy">
                {selected.categoryLabel}
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-none border border-pac-border px-3 py-1 text-xs font-bold text-pac-navy hover:bg-pac-light"
              >
                Fermer
              </button>
            </div>

            <h2
              id="pub-dialog-title"
              className="mt-4 font-heading text-2xl font-extrabold text-pac-navy"
            >
              {selected.title}
            </h2>
            <p className="mt-2 text-xs font-medium text-pac-muted">
              {selected.dateLabel} · {selected.zone}
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-pac-dark">
              {selected.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-none bg-pac-navy-soft p-4 text-xs text-pac-navy">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <p>{selected.note}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
