import { statusLabels, type RoadmapItem } from '../../constants/landing';
import { motion, useReducedMotion } from 'motion/react';

export function RoadmapTimeline({ items }: { items: readonly RoadmapItem[] }) {
  const reduceMotion = useReducedMotion();
  return (
    <ol className="space-y-0">
      {items.map((item, index) => {
        const isActive = item.state === 'active';
        const isAvailable = item.phase === statusLabels.availableNow;
        return (
          // No entrance animation: the static HTML must read without JavaScript.
          <li
            className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-4"
            data-pi-ok={item.mentionsPi || undefined}
            data-unreleased={
              item.phase === statusLabels.comingSoon || undefined
            }
            key={item.title}
          >
            <div aria-hidden="true" className="flex flex-col items-center">
              <span
                className={`relative z-10 mt-7 size-3 shrink-0 rounded-full ring-4 ring-core-white ${isActive ? 'bg-brand-01' : 'border border-grey-04 bg-core-white'}`}
              />
              {index < items.length - 1 && (
                <span className="relative z-0 w-px flex-1 bg-line" />
              )}
            </div>
            <div className="pb-4">
              <motion.div
                className={`grid gap-4 rounded-soft border border-line bg-core-white p-6 sm:grid-cols-[1fr_auto] sm:items-center ${isActive ? 'border-l-2 border-l-brand-01' : ''}`}
                whileHover={reduceMotion ? undefined : { x: 4 }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              >
                <div>
                  <h3 className="text-xl font-semibold sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-text-secondary">
                    {item.text}
                  </p>
                </div>
                <span
                  className={`label-mono justify-self-start rounded-full px-3 py-1 text-[11px] sm:justify-self-end ${isAvailable ? 'bg-success-soft text-success-text' : 'border border-line text-text-secondary'}`}
                >
                  {item.phase}
                </span>
              </motion.div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
