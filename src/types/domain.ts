import type { Locale } from '@/lib/locale';

/**
 * Domain model for the portfolio.
 *
 * The site is one page of five sections whose backdrop climbs from paper to
 * night and back (ADR-0010, ADR-0030), plus the case studies it links to.
 */

/** Stable anchor ids for the page sections, top to bottom (ADR-0030). */
export type SectionId = 'hero' | 'about' | 'projects' | 'beyond' | 'contact';

/** Top-level domains a case study can belong to (drives the URL prefix). */
export type CaseStudyDomain = 'ai' | 'work' | 'sky';

/** Surface-level metadata for a case study; the body lives in an MDX file. */
export interface CaseStudyMeta {
  readonly slug: string;
  readonly domain: CaseStudyDomain;
  readonly title: string;
  readonly role: string;
  readonly year: string;
  readonly stack: readonly string[];
  readonly summary: string;
}

/**
 * A responsive photo asset: the image itself, its intrinsic dimensions and the
 * delivery hints. A photo that does not exist yet has no asset at all, so nothing
 * can render a placeholder for it. `sources` lists typed variants (AVIF/WebP) for `<picture>`
 * delivery; `srcSet`/`sizes` pass through to the fallback `<img>`.
 *
 * `width`/`height` are the *intrinsic* pixel dimensions of `src` — they let
 * the browser reserve the true ratio before bytes arrive (CLS ~0, ADR-0009).
 * The optimization script (`scripts/optimize-images.mjs`) prints these values
 * together with the srcSet lines, so content modules never invent numbers.
 */
export interface ImageAsset {
  /** Fallback/primary URL, relative to the site root (`/photos/...`). */
  readonly src: string;
  /** Typed responsive variants, rendered as `<picture>` sources. */
  readonly sources?: ReadonlyArray<{ readonly type: string; readonly srcSet: string }>;
  /** Flat srcSet for the fallback `<img>` (used when no `sources` are given). */
  readonly srcSet?: string;
  /** The `sizes` hint describing how wide the image renders. */
  readonly sizes?: string;
  /** Intrinsic width of the primary image in px. */
  readonly width?: number;
  /** Intrinsic height of the primary image in px. */
  readonly height?: number;
  /** Accessible name; written for the intended photo (ADR-0009). */
  readonly alt: string;
  /** Optional mono caption under the image. */
  readonly caption?: string;
}

/** An image as the content modules write it: alt text and caption in both languages. */
export interface LocalizedImage extends Omit<ImageAsset, 'alt' | 'caption'> {
  readonly alt: Readonly<Record<Locale, string>>;
  readonly caption?: Readonly<Record<Locale, string>>;
}

/** How far a project really is; the wording must match its own README. */
export type ProjectStatus = 'pre-alpha' | 'pre-hardware' | 'self-hosted' | 'in-progress';

/** A card in the projects section. */
export interface ProjectEntry {
  readonly id: string;
  readonly title: string;
  /** One or two sentences: what it is, what works, what is missing. */
  readonly line: string;
  /** Year the repository was started. */
  readonly year: string;
  readonly status: ProjectStatus;
  /** Locale-free path of the project page, such as `/work/the-ascent`. */
  readonly href: string;
  /** Set on the one featured project: its card is wide and shows this picture. */
  readonly image?: ImageAsset;
}

/** A discipline shown in the beyond section. */
export interface SportEntry {
  readonly id: string;
  readonly title: string;
  /** One-line teaser shown under the title. */
  readonly line: string;
  /** Absent until a real, author-owned photo exists. */
  readonly image?: ImageAsset;
}

/** A row of "where to start": who is reading, and the two places to go. */
export interface StartEntry {
  readonly id: string;
  readonly reader: string;
  readonly links: ReadonlyArray<{ readonly label: string; readonly href: string }>;
}

/** One of the statements in the about section. */
export interface WhoStatement {
  readonly id: string;
  readonly title: string;
  readonly line: string;
}
