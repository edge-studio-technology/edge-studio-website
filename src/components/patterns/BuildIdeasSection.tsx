import {
  buildIdeas,
  landingCopy,
  moreBuildIdeas,
} from '../../constants/landing';

export function BuildIdeasSection() {
  return (
    <section
      id="build-ideas"
      className="scroll-mt-20 border-b border-line bg-grey-01 sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <span className="label-mono text-brand-01">
          {landingCopy.buildIdeasEyebrow}
        </span>
        <div className="mt-4 grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <h2 className="type-heading max-w-xl text-4xl">
            {landingCopy.buildIdeasTitle}
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-text-secondary">
            {landingCopy.buildIdeasText}
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {buildIdeas.map(({ title, text, worksOn, Icon, mentionsPi }) => (
            <li
              className="flex flex-col rounded-soft border border-line bg-core-white p-6"
              key={title}
            >
              <Icon aria-hidden="true" className="text-brand-01" size={28} />
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-text-secondary">
                {text}
              </p>
              <p className="mt-5 border-t border-line pt-4 text-sm">
                <span className="label-mono block text-text-secondary">
                  {landingCopy.buildIdeasWorksOn}
                </span>
                <span
                  className="mt-1 block"
                  data-pi-ok={mentionsPi || undefined}
                >
                  {worksOn}
                </span>
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-6">
          <span className="label-mono mr-2 text-text-secondary">
            {landingCopy.buildIdeasMoreLabel}
          </span>
          {moreBuildIdeas.map((idea) => (
            <span
              className="rounded-full border border-line bg-core-white px-3 py-1.5 text-sm"
              key={idea}
            >
              {idea}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
