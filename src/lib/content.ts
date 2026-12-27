const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetPath(path: string): string {
  return `${BASE_PATH}${path}`;
}

export type ProgramItem = {
  id: string;
  slug: string;
  category: "Urgence" | "Accès alimentaire" | "Résilience";
  title: string;
  shortTitle: string;
  summary: string;
  objective: string;
  modalities: string[];
  target: string;
  statusNote: string;
  icon: "wheat" | "heartHandshake" | "package" | "sprout";
};

export type PublicationCategory = "actualite" | "rapport" | "appel";

export type PublicationItem = {
  slug: string;
  category: PublicationCategory;
  categoryLabel: string;
  title: string;
  date: string;
  dateLabel: string;
  zone: string;
  excerpt: string;
  content: string[];
  note: string;
  image?: string;
  imageAlt?: string;
};

export const SITE_INFO = {
  name: "ONG PAC",
  fullName: "Programme Alimentaire Chrétien",
  motto: "Un pour tous, tous pour un",
  signature: "Nourrir, soutenir et espérer",
  heroTitle: "Partage ton pain avec celui qui a faim.",
  heroSubtitle:
    "Avec les communautés et nos partenaires, nous agissons pour améliorer l'accès à l'alimentation et renforcer durablement la sécurité alimentaire.",
  email: "programmealimentairec@gmail.com",
  phones: [
    "+33 7 44 18 09 65",
    "+225 05 54 65 83 57",
    "+226 07 90 60 69",
    "+226 55 98 03 03",
  ],
  mentionedRegions: [
    "Burkina Faso",
    "Côte d'Ivoire",
    "Tchad",
    "Cameroun",
    "Togo",
    "Suisse (Genève)",
    "France (Paris)",
    "Canada",
    "États-Unis",
  ],
  statuteQuote:
    "L'adhésion au P.A.C est ouverte à égalité de droit à toute personne, sans distinction d'ethnie, de sexe, de religion, d'appartenance sociale et d'opinion politique. Une attention particulière est accordée à l'intégration des femmes, des jeunes et des personnes vulnérables (personnes handicapées, déplacées internes et retournées). L'association P.A.C est apolitique.",
  statuteSource: "Extrait des statuts ONG PAC — Article 7",
  bibleVerse: "« Donnez-leur vous-mêmes à manger. »",
  bibleReference: "Luc 9:13",
  bibleNote:
    "Inspirés par cet appel au partage et à la responsabilité collective, nous traduisons notre conviction chrétienne en actions concrètes, dignes et impartiales au service de tous.",
};

export const PROGRAMS: ProgramItem[] = [
  {
    id: "aide-alimentaire",
    slug: "aide-alimentaire",
    category: "Urgence",
    title: "Aide alimentaire",
    shortTitle: "Aide alimentaire",
    summary:
      "Soutien direct aux ménages vulnérables pour répondre aux besoins alimentaires immédiats dans le respect de leur dignité.",
    objective:
      "Garantir un accès rapide et équitable à des denrées essentielles pour les familles confrontées à l'insécurité alimentaire.",
    modalities: [
      "Identification concertée des ménages prioritaires avec les relais locaux, sans discrimination.",
      "Organisation de distributions encadrées respectant la confidentialité et la dignité des bénéficiaires.",
      "Suivi post-distribution pour ajuster les actions aux besoins réels des communautés.",
    ],
    target:
      "Ménages vulnérables, familles déplacées internes ou retournées, femmes cheffes de ménage et personnes en situation de handicap.",
    statusNote:
      "Les calendriers et zones de distribution sont publiés uniquement après confirmation opérationnelle sur le terrain.",
    icon: "heartHandshake",
  },
  {
    id: "subvention-des-denrees",
    slug: "subvention-des-denrees",
    category: "Accès alimentaire",
    title: "Subvention des denrées alimentaires",
    shortTitle: "Subvention des denrées",
    summary:
      "Dispositifs visant à alléger le coût des denrées de première nécessité afin de préserver le pouvoir d'achat alimentaire des familles.",
    objective:
      "Rendre les produits alimentaires essentiels plus accessibles lors des périodes de tension économique ou de soudure.",
    modalities: [
      "Ciblage des produits alimentaires de base essentiels à l'équilibre des foyers.",
      "Partenariats avec des acteurs locaux pour préserver la vitalité des marchés communautaires.",
      "Information claire sur les critères et les points d'accès validés.",
    ],
    target:
      "Familles à faibles revenus exposées aux variations de prix des denrées alimentaires.",
    statusNote:
      "Aucun tarif subventionné ni taux de prise en charge n'est annoncé sans validation officielle du programme concerné.",
    icon: "wheat",
  },
  {
    id: "rations-humanitaires",
    slug: "rations-humanitaires",
    category: "Urgence",
    title: "Rations humanitaires",
    shortTitle: "Rations humanitaires",
    summary:
      "Distribution structurée de rations alimentaires adaptées pour soutenir les foyers traversant une crise aiguë.",
    objective:
      "Assurer un filet de sécurité alimentaire immédiat et prévisible pour couvrir les besoins essentiels des ménages touchés.",
    modalities: [
      "Composition des rations pensée selon les habitudes alimentaires locales et les ressources disponibles.",
      "Traçabilité documentée des volumes distribués et des bénéficiaires accompagnés.",
      "Coordination avec les partenaires locaux pour éviter tout doublon d'assistance.",
    ],
    target:
      "Ménages en situation d'urgence alimentaire identifiés selon des critères de vulnérabilité objectifs.",
    statusNote:
      "La composition exacte, les lieux et les dates sont communiqués avant chaque opération validée.",
    icon: "package",
  },
  {
    id: "semences-et-resilience",
    slug: "semences-et-resilience",
    category: "Résilience",
    title: "Semences résilientes et appui agricole",
    shortTitle: "Semences & résilience",
    summary:
      "Renforcement de l'autonomie alimentaire des communautés rurales par l'appui agricole et l'accompagnement avant les périodes de soudure.",
    objective:
      "Compléter l'aide immédiate par des leviers durables permettant aux ménages ruraux de renforcer leurs propres récoltes.",
    modalities: [
      "Appui en semences adaptées aux réalités climatiques locales, sous réserve de validation par campagne.",
      "Accompagnement de proximité et partage de pratiques agricoles résilientes.",
      "Articulation possible avec des appuis monétaires ciblés avant la période de soudure.",
    ],
    target:
      "Petits producteurs, agricultrices et communautés rurales engagées dans la sécurité alimentaire locale.",
    statusNote:
      "Les résultats détaillés par village et par campagne sont en cours de consolidation avant publication officielle.",
    icon: "sprout",
  },
];

export const VALUES = [
  {
    title: "Solidarité & Partage",
    description:
      "Mettre nos ressources et nos compétences en commun pour ne laisser aucun foyer seul face à la faim.",
  },
  {
    title: "Dignité humaine",
    description:
      "Considérer chaque personne accompagnée comme actrice de son avenir, avec respect et confidentialité.",
  },
  {
    title: "Impartialité",
    description:
      "Conformément à nos statuts (Article 7), agir sans distinction d'ethnie, de sexe, de religion ou d'opinion politique.",
  },
  {
    title: "Intégrité & Transparence",
    description:
      "Assurer une gestion rigoureuse, suivie par un commissariat aux comptes prévu statutairement (Article 24).",
  },
  {
    title: "Responsabilité collective",
    description:
      "Travailler avec les communautés, les partenaires institutionnels et les donateurs pour des actions utiles et durables.",
  },
  {
    title: "Espérance active",
    description:
      "Allier la réponse aux besoins urgents à des initiatives porteuses d'autonomie et de perspective.",
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    slug: "ambition-alimentaire-burkina-faso-2027",
    category: "appel",
    categoryLabel: "Appel à l'action",
    title:
      "Objectif 2027 au Burkina Faso : préparer une mobilisation alimentaire solidaire",
    date: "2026-12-27",
    dateLabel: "Décembre 2026",
    zone: "Burkina Faso",
    excerpt:
      "L'ONG PAC présente son ambition d'accompagner jusqu'à un million de ménages à partir de janvier 2027 et appelle les partenaires à rejoindre la démarche.",
    content: [
      "Dans le cadre de sa feuille de route institutionnelle, l'ONG PAC (Programme Alimentaire Chrétien) a formulé une ambition majeure : mobiliser les partenaires, institutions et soutiens solidaires afin d'accompagner un million de ménages au Burkina Faso à compter de janvier 2027.",
      "Cet objectif est présenté avec transparence comme une ambition opérationnelle en cours de structuration. Le périmètre exact, la capacité logistique, le calendrier de déploiement par zone et la définition retenue de « ménage » feront l'objet d'une publication dédiée dès validation finale.",
      "Les organisations humanitaires, fondations, entreprises mécènes, églises et bénévoles souhaitant contribuer à cette mobilisation sont invités à prendre contact avec nos équipes.",
    ],
    note: "Ambition / objectif annoncé — en cours de cadrage opérationnel et de confirmation de financement.",
    image: assetPath("/images/hero-solidarite.jpg"),
    imageAlt:
      "Illustration éditoriale de solidarité alimentaire entre une volontaire et une mère de famille au Burkina Faso",
  },
  {
    slug: "appui-semences-resilientes-soudure",
    category: "actualite",
    categoryLabel: "Actualité",
    title:
      "Préparer la résilience rurale : semences adaptées et appui avant la soudure",
    date: "2026-12-15",
    dateLabel: "Décembre 2026",
    zone: "Zones rurales — en consolidation",
    excerpt:
      "Au-delà de l'aide immédiate, PAC travaille à structurer un volet de semences résilientes et d'appui communautaire pour renforcer l'autonomie des foyers.",
    content: [
      "L'aide alimentaire d'urgence est indispensable pour répondre aux situations critiques, mais elle ne suffit pas à construire une sécurité alimentaire durable. C'est pourquoi l'ONG PAC intègre la résilience agricole au cœur de sa vision.",
      "Nos équipes travaillent à documenter et consolider les actions menées autour de la distribution de semences résilientes et d'appuis ciblés avant la période de soudure (34 villages mentionnés dans le brief interne, en cours de vérification documentaire).",
      "Les bilans détaillés (dates exactes, localités, volumes distribués et nombre de ménages accompagnés) seront publiés dans la rubrique Rapports dès validation.",
    ],
    note: "Données de terrain en cours de vérification et de consolidation avant publication de chiffres définitifs.",
    image: assetPath("/images/semences-resilience.jpg"),
    imageAlt:
      "Illustration éditoriale d'une agricultrice et d'un agronome inspectant de jeunes pousses de mil",
  },
  {
    slug: "cadre-redevabilite-et-transparence-pac",
    category: "rapport",
    categoryLabel: "Rapport & Gouvernance",
    title:
      "Cadre de gouvernance, impartialité et transparence de l'ONG PAC",
    date: "2026-12-01",
    dateLabel: "Décembre 2026",
    zone: "Institutionnel",
    excerpt:
      "Rappel des principes statutaires de l'ONG PAC : ouverture sans discrimination, caractère apolitique et contrôle périodique par un commissariat aux comptes.",
    content: [
      "La confiance des communautés, des donateurs et des partenaires repose sur une gouvernance claire et des engagements vérifiables. Conformément à l'Article 7 de ses statuts, l'ONG PAC est une association apolitique ouverte à tous, sans distinction d'ethnie, de sexe, de religion, d'appartenance sociale ou d'opinion politique.",
      "Sur le plan financier et organisationnel, l'Article 24 des statuts prévoit un commissariat aux comptes composé de membres élus par l'assemblée générale, chargés de veiller à l'application des résolutions et à la vérification périodique de la gestion.",
      "Cet espace accueillera les rapports d'activités annuels, bilans financiers audités et documents téléchargeables en PDF au fur et à mesure de leur validation officielle.",
    ],
    note: "Aucun rapport financier chiffré n'est mis en ligne avant validation et signature officielle des documents.",
  },
];

export const TRANSPARENCY_PILLARS = [
  {
    label: "Gouvernance statutaire",
    value: "Article 24",
    detail:
      "Commissariat aux comptes prévu par les statuts pour la vérification périodique de la gestion.",
  },
  {
    label: "Principe d'impartialité",
    value: "Article 7",
    detail:
      "Assistance et adhésion sans distinction d'ethnie, de sexe, de religion ou d'opinion politique.",
  },
  {
    label: "Publication des chiffres",
    value: "Vérifiés & datés",
    detail:
      "Chaque indicateur d'impact publié devra préciser sa période, sa zone géographique et sa source.",
  },
];
