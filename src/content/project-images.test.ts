import { describe, expect, it } from 'vitest';
import { getAllImageAssets } from '@/content/assets';
import { localizeImage } from '@/content/localize-image';
import { PROJECT_IMAGES } from '@/content/project-images';

describe('project images', () => {
  it.each(Object.entries(PROJECT_IMAGES))('%s is described in both languages', (_id, image) => {
    const [it, en] = [localizeImage(image, 'it'), localizeImage(image, 'en')];
    for (const text of [it.alt, it.caption, en.alt, en.caption]) expect(text).toBeTruthy();
    expect(it.alt).not.toBe(en.alt);
    expect(it.src).toBe(en.src);
  });

  it('says when a picture shows test or simulated data', () => {
    for (const [id, { caption }] of Object.entries(PROJECT_IMAGES)) {
      if (/^(dominus|averyn)/.test(id)) expect(caption.en, id).toContain('Test data');
      if (id.startsWith('synapse')) expect(caption.en, id).toMatch(/simulat/i);
    }
  });

  it('reaches the asset contract', () => {
    const listed = getAllImageAssets().map((image) => image.src);
    for (const { src } of Object.values(PROJECT_IMAGES)) expect(listed).toContain(src);
  });
});
