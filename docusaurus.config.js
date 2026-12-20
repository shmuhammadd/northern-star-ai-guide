// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const repo = 'https://github.com/shmuhammadd/northern-star-ai-guide';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'The Northern Star AI Guide',
  tagline: 'The handbook for a one-year online mentorship in AI and NLP.',
  favicon: 'img/logo.svg',

  url: 'https://shmuhammadd.github.io',
  baseUrl: '/northern-star-ai-guide/',

  organizationName: 'shmuhammadd',
  projectName: 'northern-star-ai-guide',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Docs are the site root (no /docs/ prefix in URLs)
          routeBasePath: '/',
          editUrl: `${repo}/tree/main/`,
          showLastUpdateTime: true,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'The Northern Star AI Guide',
        logo: {
          alt: 'The Northern Star AI Guide logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'guide',
            position: 'left',
            label: 'Chapters',
          },
          {to: '/chapters/calendar', label: 'Calendar', position: 'left'},
          {to: '/chapters/checklist', label: 'Checklist', position: 'left'},
          {href: repo, label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        style: 'light',
        links: [
          {
            title: 'Guide',
            items: [
              {label: 'How the programme works', to: '/chapters/how-it-works'},
              {label: 'The year, month by month', to: '/chapters/calendar'},
              {label: 'Portfolio checklist', to: '/chapters/checklist'},
            ],
          },
          {
            title: 'Companion',
            items: [
              {
                label: 'The Missing NLP Paper Guide',
                href: 'https://shmuhammadd.github.io/missing-guide-nlp/',
              },
              {label: 'ACL Anthology', href: 'https://aclanthology.org'},
            ],
          },
          {
            title: 'More',
            items: [
              {label: 'GitHub', href: repo},
              {label: 'Report a problem', href: `${repo}/issues`},
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} The Northern Star AI Guide Contributors. CC BY 4.0. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['yaml', 'bash'],
      },
    }),
};

export default config;
