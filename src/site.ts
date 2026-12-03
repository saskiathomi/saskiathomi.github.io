// Contact details and profile links, shown in the header, home page and footer.
export const site = {
  name: 'Saskia Thomi',
  email: 'saskia.thomi@unifr.ch',
  orcid: 'https://orcid.org/0009-0000-1676-4476',
  unifr: 'https://www.unifr.ch/directory/en/people/113526/e9cc2',
};

// The four topic tabs. `section` is the start of the matching heading on the
// research page in each language; the tab links straight to that section.
export const topics = [
  {
    label: { de: 'Care-Arbeit', en: 'Care work', fr: 'Travail de care' },
    sub: { de: 'Verantwortungsgemeinschaft', en: 'Verantwortungsgemeinschaft', fr: 'Verantwortungsgemeinschaft' },
    section: { de: 'Care-Arbeit', en: 'Care work', fr: 'Travail de care' },
  },
  {
    label: { de: 'Erbrecht', en: 'Inheritance', fr: 'Successions' },
    sub: { de: 'Testierfähigkeit · digitaler Nachlass', en: 'Testamentary capacity · digital estates', fr: 'Capacité de tester · succession numérique' },
    section: { de: 'Habilitation', en: 'Habilitation', fr: 'Habilitation' },
  },
  {
    label: { de: 'Lebensformen', en: 'Ways of living', fr: 'Modes de vie' },
    sub: { de: 'Lebensgemeinschaften · Regenbogenfamilien', en: 'Cohabitation · rainbow families', fr: 'Concubinage · familles arc-en-ciel' },
    section: { de: 'Familienrecht', en: 'Family law', fr: 'Le droit de la famille' },
  },
  {
    label: { de: 'Religionsrecht', en: 'Law & religion', fr: 'Droit des religions' },
    sub: { de: 'CUREDI · Religionsgemeinschaften', en: 'CUREDI · religious communities', fr: 'CUREDI · communautés religieuses' },
    section: { de: 'Religionsrecht', en: 'Law and religion', fr: 'Droit des religions' },
  },
] as const;
