import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [
    'intro',
    'getting-started',
    'plug-into-jsonmapper-and-gson',
    'senml-basics',
    {
      type: 'category',
      label: 'Guides',
      collapsed: false,
      items: [
        'guides/build-packs',
        'guides/receive-packs',
        'guides/encode-decode',
        'guides/choose-backend',
      ],
    },
    {
      type: 'category',
      label: 'Spring Boot',
      link: {type: 'doc', id: 'spring/overview'},
      items: ['spring/http', 'spring/openapi', 'spring/customize', 'spring/examples'],
    },
    'faq',
    'reference',
  ],
};

export default sidebars;
