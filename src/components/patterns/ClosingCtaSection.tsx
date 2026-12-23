import { Download, ExternalLink } from 'lucide-react';
import { externalLinks, landingCopy } from '../../constants/landing';

export function ClosingCtaSection() {
  return (
    <section
      aria-labelledby="closing-cta-title"
      className="instrument-panel border-b border-inverse-line"
    >
      <div className="relative z-10 mx-auto max-w-3xl px-5 py-20 text-center lg:px-8 lg:py-28">
        <h2
          id="closing-cta-title"
          className="type-heading text-4xl text-balance text-core-white"
        >
          {landingCopy.closingTitle}
        </h2>
        <p className="type-callout mt-4 text-inverse-muted">
          {landingCopy.closingText}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <a
            className="inline-flex h-11 w-fit items-center justify-center gap-2 rounded-loose border border-transparent bg-brand-01 px-5 type-body text-core-white transition-colors duration-200 hover:bg-accent-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark"
            href="#download"
          >
            {landingCopy.closingPrimaryCta}
            <Download size={16} aria-hidden="true" />
          </a>
          <a
            className="group inline-flex min-h-11 items-center gap-1 rounded-tight text-sm text-core-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark"
            href={externalLinks.marketplace}
            target="_blank"
            rel="noreferrer"
          >
            <span className="border-b border-core-white/60 pb-0.5 transition-colors group-hover:border-core-white">
              {landingCopy.closingSecondaryCta}
            </span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
        <a
          className="mt-10 inline-flex min-h-11 items-center gap-1 rounded-tight text-sm text-inverse-muted underline underline-offset-4 hover:text-core-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark"
          href={externalLinks.issues}
          target="_blank"
          rel="noreferrer"
        >
          {landingCopy.closingFeedbackText}
          <ExternalLink size={14} aria-hidden="true" className="shrink-0" />
        </a>
      </div>
    </section>
  );
}
