// Every interface label in the three languages. Page text lives in
// src/content/pages/<lang>/; this file only holds menu labels and short UI words.
export const langs = ['de', 'en', 'fr'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'de';

/** Prefix a site path with the language, e.g. path('en', '/talks/') → '/en/talks/'. */
export function path(lang: Lang, p: string): string {
  return lang === defaultLang ? p : `/${lang}${p}`;
}

export const nav = [
  { key: 'research', href: '/research/' },
  { key: 'publications', href: '/publications/' },
  { key: 'talks', href: '/talks/' },
  { key: 'teaching', href: '/teaching/' },
  { key: 'media', href: '/media/' },
  { key: 'cv', href: '/cv/' },
] as const;

const strings = {
  research: { de: 'Aktuelle Forschung', en: 'Current Research', fr: 'Recherche actuelle' },
  publications: { de: 'Publikationen', en: 'Publications', fr: 'Publications' },
  talks: { de: 'Referate', en: 'Talks', fr: 'Conférences' },
  teaching: { de: 'Lehre', en: 'Teaching', fr: 'Enseignement' },
  media: { de: 'Medien', en: 'Media', fr: 'Médias' },
  cv: { de: 'Lebenslauf', en: 'CV', fr: 'CV' },
  home: { de: 'Startseite', en: 'Home', fr: 'Accueil' },
  menu: { de: 'Menü', en: 'Menu', fr: 'Menu' },
  topics: { de: 'Forschungsthemen', en: 'Research topics', fr: 'Thèmes de recherche' },
  language: { de: 'Sprache', en: 'Language', fr: 'Langue' },
  contact: { de: 'Kontakt für Referate & Medien', en: 'Contact for talks & media', fr: 'Contact pour conférences & médias' },
  email: { de: 'E-Mail', en: 'Email', fr: 'E-mail' },
  profile: { de: 'Profil Uni Freiburg', en: 'University of Fribourg profile', fr: 'Profil Université de Fribourg' },
  currently: { de: 'Derzeit', en: 'Currently', fr: 'Actuellement' },
  recent: { de: 'Aktuell & demnächst', en: 'Recent & upcoming', fr: 'Récent & à venir' },
  about: { de: 'Über mich', en: 'About', fr: 'À propos' },
  upcoming: { de: 'Demnächst', en: 'Upcoming', fr: 'À venir' },
  all: { de: 'Alle anzeigen', en: 'See all', fr: 'Tout afficher' },
  kind_publication: { de: 'Publikation', en: 'Publication', fr: 'Publication' },
  kind_talk: { de: 'Referat', en: 'Talk', fr: 'Conférence' },
  kind_media: { de: 'Medien', en: 'Media', fr: 'Médias' },
  kind_news: { de: 'News', en: 'News', fr: 'Actualité' },
  kind_teaching: { de: 'Lehre', en: 'Teaching', fr: 'Enseignement' },
  copy: { de: 'Zitat kopieren', en: 'Copy citation', fr: 'Copier la citation' },
  copied: { de: 'Kopiert', en: 'Copied', fr: 'Copié' },
  read: { de: 'Volltext', en: 'Full text', fr: 'Texte intégral' },
  open: { de: 'Öffnen', en: 'Open', fr: 'Ouvrir' },
  back: { de: 'Zurück zur Übersicht', en: 'Back to overview', fr: 'Retour à l’aperçu' },
  germanOnly: {
    de: '',
    en: 'Entries are listed in their original language.',
    fr: 'Les entrées sont présentées dans leur langue d’origine.',
  },
  notFound: { de: 'Seite nicht gefunden', en: 'Page not found', fr: 'Page introuvable' },
  notFoundText: {
    de: 'Diese Seite gibt es nicht (mehr). Die Forschungsthemen oben führen weiter.',
    en: 'This page does not exist (any more). The research topics above lead on.',
    fr: 'Cette page n’existe pas (ou plus). Les thèmes de recherche ci-dessus mènent plus loin.',
  },
  skip: { de: 'Zum Inhalt springen', en: 'Skip to content', fr: 'Aller au contenu' },
  cat_dissertation: { de: 'Dissertation', en: 'Dissertation', fr: 'Thèse' },
  cat_books: { de: 'Buchbeiträge', en: 'Book Chapters', fr: 'Contributions à des ouvrages' },
  cat_manuscripts: { de: 'Zeitschriftenartikel', en: 'Journal Articles', fr: 'Articles de revue' },
  cat_conferences: { de: 'Konferenzbeiträge', en: 'Conference Papers', fr: 'Actes de conférences' },
  description: {
    de: 'Dr. Saskia Thomi, Postdoktorandin an der Universität Freiburg i.Ü.: Familienrecht, Erbrecht, Religionsrecht, Care-Arbeit und Gleichstellung.',
    en: 'Dr. Saskia Thomi, postdoctoral researcher at the University of Fribourg: family law, inheritance law, law and religion, care work and equality.',
    fr: 'Dr Saskia Thomi, postdoctorante à l’Université de Fribourg : droit de la famille, des successions, des religions, travail de care et égalité.',
  },
} as const;

export type Key = keyof typeof strings;
export function t(lang: Lang, key: Key): string {
  return strings[key][lang];
}

export const languageNames: Record<Lang, string> = { de: 'Deutsch', en: 'English', fr: 'Français' };

export const locales: Record<Lang, string> = { de: 'de-CH', en: 'en-GB', fr: 'fr-CH' };
