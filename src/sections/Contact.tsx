import { useState, type ReactElement } from 'react';
import { Band } from '@/components/ui/Band';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { GhostLink } from '@/components/ui/GhostLink';
import { SITE, resumeLink } from '@/lib/site';
import { countLabel } from '@/lib/count-label';

/** 07 — One clear invitation, with every real way to reach the author. */
export function Contact(): ReactElement {
  const [copied, setCopied] = useState(false);
  const resume = resumeLink();
  const channels = [SITE.email, SITE.linkedinUrl, SITE.githubUrl, resume.href].length;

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
    <Band id="contact" ariaLabel="Contact" tone="night">
      <SectionHeader
        eyebrow={`SECTOR 07 · LANDING PROTOCOL · ${countLabel(channels, 'CHANNEL')}`}
        title="Landing Protocol: Establish Communications"
        tone="night"
      />
      <div className="mt-10 flex flex-wrap items-center gap-6">
        <ButtonLink href={`mailto:${SITE.email}`}>Email Me</ButtonLink>
        <GhostLink href={SITE.linkedinUrl} target="_blank" rel="noreferrer">
          LinkedIn
        </GhostLink>
        <GhostLink href={SITE.githubUrl} target="_blank" rel="noreferrer">
          GitHub
        </GhostLink>
        <GhostLink href={resume.href} {...(resume.isFile ? { target: '_blank' } : {})}>
          {resume.label}
        </GhostLink>
        <button
          type="button"
          onClick={copyEmail}
          className="font-mono text-[length:var(--text-micro)] uppercase tracking-[var(--tracking-wide)] text-phosphor-dim no-underline transition-colors hover:text-phosphor"
        >
          Copy email
        </button>
      </div>
      <p
        aria-live="polite"
        className="mt-4 font-mono text-xs uppercase tracking-widest text-phosphor-dim"
      >
        {copied ? `${SITE.email} copied to clipboard` : ''}
      </p>
    </Band>
  );
}
