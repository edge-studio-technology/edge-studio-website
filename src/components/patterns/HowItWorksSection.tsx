import { ChevronRight, ExternalLink } from 'lucide-react';
import {
  howItWorksSteps,
  landingCopy,
  statusLabels,
} from '../../constants/landing';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-b border-line bg-canvas sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <span className="label-mono text-brand-01">
          {landingCopy.howItWorksEyebrow}
        </span>
        <h2 className="type-heading mt-4 max-w-3xl text-4xl">
          {landingCopy.howItWorksTitle}
        </h2>

        <ol className="mt-12 grid gap-6 px-3 sm:px-5 lg:grid-cols-4 lg:gap-3 lg:px-0">
          {howItWorksSteps.map(({ label, text, status, link }, index) => (
            <li
              className="relative flex min-h-64 w-full max-w-xl flex-col justify-self-center rounded-soft border border-line bg-core-white p-6 lg:min-h-72 lg:max-w-none"
              key={label}
            >
              <span className="label-mono text-text-secondary">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 text-2xl font-semibold">{label}</h3>
              <span
                className={`label-mono mt-3 w-fit rounded-full px-3 py-1 text-[11px] ${
                  status === statusLabels.availableNow
                    ? 'bg-success-soft text-success-text'
                    : 'border border-line text-text-secondary'
                }`}
              >
                {status}
              </span>
              <p className="mt-5 leading-relaxed text-text-secondary">{text}</p>
              {link && (
                <a
                  className="mt-auto inline-flex min-h-11 w-fit items-center gap-1.5 pt-5 text-sm font-semibold text-brand-01 underline-offset-4 hover:underline focus-visible:rounded-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-01"
                  href={link.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {link.label}
                  <ExternalLink aria-hidden="true" size={15} />
                </a>
              )}
              {index < howItWorksSteps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-8 left-1/2 z-10 grid size-10 -translate-x-1/2 place-items-center rounded-full border border-line bg-core-white text-brand-01 lg:-right-[26px] lg:bottom-auto lg:left-auto lg:top-1/2 lg:translate-x-0 lg:-translate-y-1/2"
                >
                  <ChevronRight className="rotate-90 lg:rotate-0" size={22} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
