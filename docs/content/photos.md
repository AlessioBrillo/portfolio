# Images

Two kinds: pictures of the projects, already in place, and personal photos, still to be
taken. A missing photo leaves no empty frame. Decisions: ADR-0009, ADR-0016.

## Personal photos

Three slots are ready: the portrait (`PORTRAIT` in `src/content/who.ts`), and tennis and
mountain bike by entry id (`IMAGES` in `src/content/sky.ts`). Flying uses the id `vds`.

| Photo            | How                                                                 |
| ---------------- | ------------------------------------------------------------------- |
| Portrait         | Upright 4:5. Window light, plain background, natural look           |
| Desk or hardware | Wide 3:2. Real components. No screen with private data              |
| Tennis, bike     | Wide 3:2, in action. Nobody else recognisable without their consent |
| Flying           | Only a real photo by the author, that does not suggest a licence    |

At least 1600px on the long side, unfiltered. No house number, plate or school badge.

## Project pictures

They live in `src/content/project-images.ts`. A study shows one with
`<Picture id="averyn-list" />`; the featured card on the home uses one too.

| Pictures        | Source                                                                               |
| --------------- | ------------------------------------------------------------------------------------ |
| `transformer-*` | `portfolio/figures/` in from-gradient-to-transformer: exp2, exp3, exp8               |
| `dominus-*`     | `docs/assets/` in dominus, made from its end-to-end test data                        |
| `averyn-*`      | The real web app fed with invented activities                                        |
| `synapse-24-*`  | A diagram of the README, and the output of `SyntheticBoardAdapter`. No person's data |

A caption says when data is invented or simulated. `project-images.test.ts` checks it.

`the-ascent-*` are screenshots of this site: the top of the page and the projects.

## Adding or replacing one

1. Put the original in `photos-src/`, which git ignores. Originals never enter the repository.
2. Run `npm run images -- --src photos-src`. It writes AVIF, WebP and JPEG files to
   `public/photos/`, without metadata such as the GPS position, and prints a block.
   Useful options: `--widths 480,960,1580`, `--sizes "(min-width: 800px) 712px, 100vw"`.
   With a single original in the folder do not use `--prune`: it deletes every other image.
3. Paste the block in the content module and write `alt` and `caption` in Italian and English.
4. Run `npm run photos:check`. It fails if a file is missing, unused, or has other dimensions.

File names contain a hash of the original, so a new picture always has a new address.
