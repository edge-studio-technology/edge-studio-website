import { landingCopy, proofReasons } from '../../constants/landing';
import { ProofArt } from './ProofArt';

const artVariants = ['origin', 'time', 'integrity'] as const;

export function WhyProofSection() {
  return (
    <section
      id="why-proof"
      className="scroll-mt-20 border-b border-line bg-core-white sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <span className="label-mono text-brand-01">
          {landingCopy.whyProofEyebrow}
        </span>
        <div className="mt-4 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <h2 className="type-heading max-w-xl text-4xl">
            {landingCopy.whyProofTitle}
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-text-secondary">
            {landingCopy.whyProofText}
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {proofReasons.map(({ title, text }, index) => (
            <article
              className="overflow-hidden rounded-soft border border-line bg-core-white"
              key={title}
            >
              <div className="border-b border-line">
                <ProofArt variant={artVariants[index] ?? 'origin'} />
              </div>
              <div className="p-6">
                <span className="label-mono text-text-secondary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-text-secondary">
                  {text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
