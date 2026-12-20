import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'JSenML',
  tagline: 'SenML for Java. Parse sensor data, resolve it, validate it, ship it.',
  favicon: 'img/logo.svg',

  future: {
    v4: true,
  },

  url: 'https://jsenml.github.io',
  baseUrl: '/',
  trailingSlash: false,

  organizationName: 'jsenml',
  projectName: 'jsenml.github.io',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
    format: 'detect',
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'JSenML',
      logo: {
        alt: 'JSenML logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docs',
          position: 'left',
          label: 'Documentation',
        },
        {
          href: 'https://github.com/jsenml',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {label: 'Introduction', to: '/docs/intro'},
            {label: 'Getting started', to: '/docs/getting-started'},
            {label: 'Spring Boot', to: '/docs/spring/overview'},
          ],
        },
        {
          title: 'Repositories',
          items: [
            {label: 'jsenml-api', href: 'https://github.com/jsenml/jsenml-api'},
            {label: 'jsenml-facade', href: 'https://github.com/jsenml/jsenml-facade'},
            {label: 'jsenml-jackson', href: 'https://github.com/jsenml/jsenml-jackson'},
            {label: 'jsenml-jackson2', href: 'https://github.com/jsenml/jsenml-jackson2'},
            {label: 'jsenml-gson', href: 'https://github.com/jsenml/jsenml-gson'},
            {label: 'jsenml-spring', href: 'https://github.com/jsenml/jsenml-spring'},
          ],
        },
        {
          title: 'Specification',
          items: [
            {label: 'RFC 8428 (SenML)', href: 'https://www.rfc-editor.org/rfc/rfc8428'},
            {label: 'Maven Central', href: 'https://central.sonatype.com/namespace/io.github.jsenml'},
          ],
        },
      ],
      copyright: `Licensed under the Apache License 2.0. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['java', 'kotlin', 'bash', 'json', 'properties', 'yaml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
