import { Check, Download, ExternalLink } from 'lucide-react';
import { externalLinks, landingCopy } from '../../constants/landing';
import { IntroVideo } from './IntroVideo';

export function LandingHero() {
  return (
    <section className="instrument-panel border-b border-inverse-line">
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 pt-20 pb-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:pt-28 lg:pb-28">
        <div>
          <span className="label-mono flex items-center gap-2 text-accent-on-dark">
            <Check size={14} aria-hidden="true" /> {landingCopy.eyebrow}
          </span>
          <h1 className="type-display mt-5 max-w-xl text-5xl text-core-white sm:text-6xl">
            {landingCopy.heroTitle}{' '}
            <span className="text-accent-on-dark">
              {landingCopy.heroAccent}
            </span>
          </h1>
          <p
            className="type-callout mt-6 max-w-xl text-inverse-muted"
            data-pi-ok
          >
            {landingCopy.heroText}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              className="inline-flex h-11 w-fit items-center justify-center gap-2 rounded-loose border border-transparent bg-brand-01 px-5 type-body text-core-white transition-colors duration-200 hover:bg-accent-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark"
              href="#download"
            >
              {landingCopy.downloadCta}
              <Download size={16} aria-hidden="true" />
            </a>
            <a
              href={externalLinks.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-1 rounded-tight text-sm text-core-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark"
            >
              <span className="border-b border-core-white/60 pb-0.5 transition-colors group-hover:border-core-white">
                {landingCopy.githubLink}
              </span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
          <p className="label-mono mt-6 text-inverse-muted" data-pi-ok>
            {landingCopy.heroPlatforms}
          </p>
        </div>
        <div className="overflow-hidden rounded-soft border border-inverse-line">
          <IntroVideo />
        </div>
      </div>
    </section>
  );
}
