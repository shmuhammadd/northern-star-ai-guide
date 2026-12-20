// @ts-check

/**
 * Docusaurus strips numeric prefixes ("01-") from doc IDs, so
 * chapters/01-admission.md has the ID "chapters/admission".
 * The sidebar is hand-maintained: a new chapter file needs a line here.
 *
 * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  guide: [
    'index',
    {
      type: 'category',
      label: 'The programme',
      collapsed: false,
      link: {type: 'doc', id: 'chapters/README'},
      items: [
        'chapters/how-it-works',
        'chapters/admission',
        'chapters/weekly-rhythm',
        'chapters/gates-and-portfolio',
      ],
    },
    {
      type: 'category',
      label: 'Learning',
      collapsed: false,
      items: ['chapters/learning-to-learn', 'chapters/using-ai'],
    },
    {
      type: 'category',
      label: 'Technical',
      collapsed: false,
      items: [
        'chapters/foundations',
        'chapters/deep-learning',
        'chapters/nlp-core',
        'chapters/reading-papers',
        'chapters/capstone',
      ],
    },
    {
      type: 'category',
      label: 'Writing and people',
      collapsed: false,
      items: [
        'chapters/writing',
        'chapters/writing-the-paper',
        'chapters/speaking-and-teamwork',
      ],
    },
    {
      type: 'category',
      label: 'Career',
      collapsed: false,
      items: ['chapters/applications'],
    },
    {
      type: 'category',
      label: 'Reference',
      collapsed: false,
      items: [
        'chapters/calendar',
        'chapters/resources',
        'chapters/checklist',
        'mentors',
      ],
    },
  ],
};

export default sidebars;
