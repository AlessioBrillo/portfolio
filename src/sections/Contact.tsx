import { useState, type ReactElement } from 'react';
import { Band } from '@/components/ui/Band';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { GhostLink } from '@/components/ui/GhostLink';
import { useCopy } from '@/hooks/useCopy';
import { SITE } from '@/lib/site';

/** 04 — One clear invitation, with every real way to reach the author. */
export function Contact(): ReactElement {
  const copy = useCopy();
  const [copied, setCopied] = useState(false);

  const copyEmail = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
    } catch {
      // Clipboard can be denied; the adjacent mailto CTA remains available.
      setCopied(false);
    }
  };

  return (
    <Band id="contact" ariaLabel={copy.nav.contact} tone="night">
      <SectionHeader
        eyebrow={copy.nav.contact}
        title={copy.contact.title}
        intro={copy.contact.intro}
        tone="night"
      />
      <div className="mt-10 flex flex-wrap items-center gap-6">
        <ButtonLink href={`mailto:${SITE.email}`}>{copy.contact.email}</ButtonLink>
        <GhostLink href={SITE.linkedinUrl} target="_blank" rel="noreferrer">
          LinkedIn
        </GhostLink>
        <GhostLink href={SITE.githubProfileUrl} target="_blank" rel="noreferrer">
          GitHub
        </GhostLink>
        <button
          type="button"
          onClick={copyEmail}
          className="text-sm font-medium text-phosphor-dim no-underline transition-colors hover:text-phosphor"
        >
          {copy.contact.copy}
        </button>
      </div>
      <p aria-live="polite" className="mt-4 text-sm font-medium text-phosphor-dim">
        {copied ? `${copy.contact.copied}: ${SITE.email}` : ''}
      </p>
    </Band>
  );
}
