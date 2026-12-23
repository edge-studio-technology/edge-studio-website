import {
  useEffect,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import { FakeCursor } from '../ui/FakeCursor';
import { features, landingCopy } from '../../constants/landing';
import devicesImage from '../../assets/images/es_data_source_devices.png';
import workflowsImage from '../../assets/images/es_workflows_canvas.png';
import proofsImage from '../../assets/images/es_integritas_stamp_ok.png';
import marketplaceImage from '../../assets/images/es_marketplace.png';
import minimaImage from '../../assets/images/es_minima.png';

const tabColumns = [
  'calc(100% - 17rem) 3.5rem 3.5rem 3.5rem 3.5rem',
  '3.5rem calc(100% - 17rem) 3.5rem 3.5rem 3.5rem',
  '3.5rem 3.5rem calc(100% - 17rem) 3.5rem 3.5rem',
  '3.5rem 3.5rem 3.5rem calc(100% - 17rem) 3.5rem',
  '3.5rem 3.5rem 3.5rem 3.5rem calc(100% - 17rem)',
] as const;

const typewriterWords = ['Connect', 'Automate', 'Prove', 'Share'] as const;

const noopSubscribe = () => () => {};

// The server cannot know the visitor's motion preference, so the first client
// render must match the server HTML before the reduced-motion text is shown.
function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

function TypewriterWords({
  reduceMotion: prefersReducedMotion,
}: {
  reduceMotion: boolean;
}) {
  const reduceMotion = useHydrated() && prefersReducedMotion;
  const [wordIndex, setWordIndex] = useState(0);
  const [characterCount, setCharacterCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const word = typewriterWords[wordIndex];

  useEffect(() => {
    if (reduceMotion) return;

    const atEnd = characterCount === word.length;
    const atStart = characterCount === 0;
    let delay = deleting ? 55 : 90;

    if (!deleting && atEnd) delay = 1300;
    if (deleting && atStart) delay = 260;

    const timeout = window.setTimeout(() => {
      if (!deleting && atEnd) {
        setDeleting(true);
        return;
      }

      if (deleting && atStart) {
        setDeleting(false);
        setWordIndex((current) => (current + 1) % typewriterWords.length);
        return;
      }

      setCharacterCount((current) => current + (deleting ? -1 : 1));
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [characterCount, deleting, reduceMotion, word.length]);

  return (
    <div className="mb-5 flex min-h-8 items-center font-mono text-lg font-semibold uppercase tracking-[0.14em] text-brand-01">
      <span className="sr-only">Connect, automate, prove and share</span>
      <span aria-hidden="true" className="inline-flex min-w-[9ch] items-center">
        {reduceMotion
          ? typewriterWords.join(' · ')
          : word.slice(0, characterCount)}
        {!reduceMotion && (
          <motion.span
            className="ml-1 h-6 w-0.5 bg-brand-01"
            animate={{ opacity: [1, 1, 0, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
          />
        )}
      </span>
    </div>
  );
}

type FeaturePreview = {
  src: string;
  alt: string;
  position: string;
  scale: number;
  cursor?: readonly { x: string; y: string }[];
};

const featurePreviews: readonly FeaturePreview[] = [
  {
    src: devicesImage,
    alt: 'Edge Studio device input source picker',
    position: '50% 48%',
    scale: 1.08,
    cursor: [
      { x: '35%', y: '44%' },
      { x: '65%', y: '44%' },
      { x: '65%', y: '69%' },
      { x: '65%', y: '69%' },
    ],
  },
  {
    src: workflowsImage,
    alt: 'Edge Studio visual workflow canvas and block toolkit',
    position: '53% 60%',
    scale: 1.13,
    cursor: [
      { x: '84%', y: '50%' },
      { x: '76%', y: '50%' },
      { x: '58%', y: '64%' },
      { x: '58%', y: '64%' },
    ],
  },
  {
    src: proofsImage,
    alt: 'Edge Studio Integritas proof confirmed on-chain',
    position: '45% 50%',
    scale: 1,
    cursor: [
      { x: '72%', y: '28%' },
      { x: '53%', y: '40%' },
      { x: '47%', y: '79%' },
      { x: '47%', y: '79%' },
    ],
  },
  {
    // The live Marketplace as it is today (no listings yet); no fake cursor,
    // so the slide shows the page as it is.
    src: marketplaceImage,
    alt: 'The Edge Data Marketplace home page, where listings published from Edge Studio appear',
    position: '62% 18%',
    scale: 1,
  },
  {
    src: minimaImage,
    alt: 'Edge Studio Minima ledger, node and container health dashboard',
    position: '50% 50%',
    scale: 1,
    cursor: [
      { x: '80%', y: '48%' },
      { x: '75%', y: '62%' },
      { x: '51%', y: '86%' },
      { x: '51%', y: '86%' },
    ],
  },
];

function Preview({ index }: { index: number }) {
  const preview = featurePreviews[index] ?? featurePreviews[0];

  return (
    <div className="relative h-full overflow-hidden rounded-soft border border-line bg-grey-02">
      <img
        src={preview.src}
        alt={preview.alt}
        className="h-full w-full object-cover"
        style={{
          objectPosition: preview.position,
          transform: `scale(${preview.scale})`,
        }}
      />
      {preview.cursor && <FakeCursor points={preview.cursor} />}
    </div>
  );
}

export function FeatureSection() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const feature = features[active];
  const FeatureIcon = feature.Icon;

  return (
    <section
      id="features"
      className="scroll-mt-20 border-b border-line bg-core-white sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="mb-10">
          <span className="label-mono text-brand-01">
            {landingCopy.featuresEyebrow}
          </span>
          <h2 className="type-heading mt-4 max-w-2xl text-4xl">
            {landingCopy.featuresTitle}
          </h2>
        </div>
        <div className="mb-14 grid overflow-hidden rounded-soft border border-line bg-core-white sm:mb-16 sm:grid-cols-2">
          <div className="flex flex-col justify-center border-b border-line bg-canvas p-8 sm:border-b-0 sm:border-r sm:p-10">
            <TypewriterWords reduceMotion={Boolean(reduceMotion)} />
            <h3 className="type-title">{landingCopy.dashboardTitle}</h3>
            <p className="mt-2 text-sm text-text-secondary">
              {landingCopy.dashboardText}
            </p>
          </div>
          <ul className="flex flex-col justify-center space-y-3 p-8 text-sm sm:p-10">
            {landingCopy.dashboardBullets.map((item) => (
              <li className="flex items-center gap-3" key={item}>
                <span className="rounded-full bg-success-soft p-1 text-success-text">
                  <Check aria-hidden="true" size={12} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <div className="flex flex-col rounded-soft bg-core-white p-6 sm:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={feature.title}
                className="flex min-h-60 flex-1 flex-col items-center justify-center text-center sm:min-h-64 lg:items-start lg:text-left"
                initial={
                  reduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  reduceMotion ? undefined : { opacity: 0, y: -18, scale: 1.02 }
                }
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <motion.span
                  className="inline-flex w-fit rounded-loose border border-accent-line bg-accent-soft p-3 text-brand-01"
                  initial={reduceMotion ? false : { rotate: -8, scale: 0.8 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ duration: 0.35, ease: 'backOut' }}
                >
                  <FeatureIcon size={26} />
                </motion.span>
                <h3 className="mt-5 min-h-[2.25rem] text-2xl font-semibold">
                  {feature.title}
                </h3>
                <p className="mt-3 min-h-[3.5rem] max-w-md text-base leading-relaxed text-text-secondary">
                  {feature.detail}
                </p>
              </motion.div>
            </AnimatePresence>
            <div
              className="feature-tabs mt-6 h-14"
              style={
                {
                  '--feature-tab-columns': tabColumns[active],
                } as CSSProperties
              }
            >
              {features.map(({ title, Icon }, index) => {
                const isActive = active === index;
                return (
                  <button
                    type="button"
                    aria-label={title}
                    aria-pressed={isActive}
                    data-active={isActive}
                    onClick={() => setActive(index)}
                    key={title}
                    className={`feature-tab relative h-14 min-w-0 overflow-hidden border-b-2 border-transparent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-01 ${isActive ? 'border-b-brand-01 bg-core-white text-brand-01' : 'text-text-secondary hover:border-b-grey-03 hover:bg-grey-01'}`}
                  >
                    <span className="feature-tab-icon absolute top-1/2 flex size-5 items-center justify-center">
                      <Icon size={20} />
                    </span>
                    <span className="feature-tab-label absolute inset-y-0 left-12 right-3 hidden min-w-0 items-center justify-center overflow-hidden whitespace-nowrap text-sm font-semibold sm:flex">
                      {title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="h-80 overflow-hidden sm:h-96 lg:h-auto">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={feature.title}
                className="h-full"
                initial={reduceMotion ? false : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, x: -18 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <Preview index={active} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
