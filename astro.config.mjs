// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: process.env.SITE_URL,
  redirects: {
    '/guides/example': '/guides/happy-numbers/',
    '/reference/example': '/reference/loop-patterns/',
  },
  integrations: [
    starlight({
      title: 'Python Logic Creator',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/tasaddaqbinsadiq-debug/Python-Logic-Creator',
        },
      ],
      sidebar: [
        { label: 'Guide', items: [{ slug: 'guides/happy-numbers' }] },
        { label: 'Reference', items: [{ slug: 'reference/loop-patterns' }] },
      ],
    }),
  ],
});
