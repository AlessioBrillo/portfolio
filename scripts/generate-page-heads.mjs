/**
 * Writes one HTML file per page after the build, each with its own language,
 * title and description. The app sets the same values at runtime, but link
 * previews read the HTML without running it. Unknown URLs still get the shell
 * through the SPA fallback.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { COPY } from '../src/content/copy.ts';
import { getPublishedCaseStudies } from '../src/content/case-studies/registry.ts';
import { withPageHead } from '../src/lib/dist-finalize.ts';
import { LEGAL_ROUTES } from '../src/lib/legal.ts';

const NAME = 'Alessio Brillo';
const shell = readFileSync('dist/index.html', 'utf8');
const pages = [
  ...['it', 'en'].flatMap((lang) => [
    {
      lang,
      path: lang === 'en' ? 'en' : '',
      title: COPY[lang].homeTitle,
      description: COPY[lang].tagline,
    },
    ...getPublishedCaseStudies(lang).map((meta) => ({
      lang,
      path: join(lang === 'en' ? 'en' : '', meta.domain, meta.slug),
      title: meta.title,
      description: meta.summary,
    })),
  ]),
  ...LEGAL_ROUTES.map(({ path, title, description }) => ({
    lang: 'it',
    path: path.slice(1),
    title,
    description,
  })),
];

for (const { path, title, ...head } of pages) {
  const directory = join('dist', path);
  mkdirSync(directory, { recursive: true });
  writeFileSync(
    join(directory, 'index.html'),
    withPageHead(shell, { ...head, title: `${title} — ${NAME}` }),
    'utf8',
  );
}
console.log(`[heads] wrote ${pages.length} page heads.`);
