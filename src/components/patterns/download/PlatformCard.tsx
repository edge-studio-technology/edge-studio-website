import type { ReactNode } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import {
  landingCopy,
  statusLabels,
  type PlatformId,
} from '../../../constants/landing';
import type { DownloadFile } from '../../../constants/downloads';
import { cx } from '../../../lib/cx';
import { PlatformIcon } from '../../ui/PlatformIcon';
import { formatSize } from './format';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark';

export function PlatformCard({
  platform,
  name,
  summary,
  summaryPiOk,
  isVisitorPlatform,
  piOk,
  anchorId,
  children,
  footer,
}: {
  platform: PlatformId;
  name: string;
  summary: string;
  summaryPiOk?: boolean;
  isVisitorPlatform: boolean;
  piOk?: boolean;
  /** Keeps old links such as /#install working. */
  anchorId?: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  const titleId = `download-${platform}-title`;
  return (
    <article
      id={anchorId}
      aria-labelledby={titleId}
      data-pi-ok={piOk ? '' : undefined}
      className={cx(
        'relative z-10 flex scroll-mt-24 flex-col rounded-soft border bg-core-black p-6',
        isVisitorPlatform ? 'border-accent-on-dark/70' : 'border-inverse-line',
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <PlatformIcon
          platform={platform}
          size={28}
          className="text-accent-on-dark"
        />
        <div className="flex flex-wrap justify-end gap-2">
          {isVisitorPlatform && (
            <span className="label-mono rounded-tight bg-white/10 px-2 py-1 text-core-white">
              {landingCopy.downloadYourComputer}
            </span>
          )}
          <span className="label-mono rounded-tight border border-accent-on-dark/60 px-2 py-1 text-accent-on-dark">
            {statusLabels.available}
          </span>
        </div>
      </div>
      <h3 id={titleId} className="type-title mt-5 text-core-white">
        {name}
      </h3>
      <p
        data-pi-ok={summaryPiOk ? '' : undefined}
        className="mt-2 text-sm leading-relaxed text-inverse-muted"
      >
        {summary}
      </p>
      <div className="mt-6 flex flex-1 flex-col gap-5">{children}</div>
      <div className="mt-6 flex flex-col border-t border-inverse-line pt-3">
        {footer}
      </div>
    </article>
  );
}

export function DownloadButton({
  href,
  label,
  ariaLabel,
}: {
  href: string;
  label: string;
  ariaLabel: string;
}) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={cx(
        'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-loose bg-brand-01 px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-accent-strong',
        focusRing,
      )}
    >
      <Download size={16} aria-hidden="true" />
      {label}
    </a>
  );
}

export function FileMeta({ file }: { file: DownloadFile }) {
  return (
    <p className="mt-2 font-mono text-xs whitespace-nowrap text-inverse-muted">
      v{file.version} · {formatSize(file.sizeBytes)}
    </p>
  );
}

export function Note({
  label,
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <div>
      {label && <p className="label-mono text-accent-on-dark">{label}</p>}
      <p
        className={cx(
          'text-sm leading-relaxed text-inverse-muted',
          label && 'mt-1.5',
        )}
      >
        {children}
      </p>
    </div>
  );
}

export function CardLink({
  href,
  children,
  newTab = true,
}: {
  href: string;
  children: ReactNode;
  newTab?: boolean;
}) {
  return (
    <a
      href={href}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noreferrer' : undefined}
      className={cx(
        'inline-flex min-h-11 w-fit items-center gap-1 rounded-tight text-sm text-core-white underline decoration-inverse-line underline-offset-4 hover:decoration-accent-on-dark',
        focusRing,
      )}
    >
      {children}
      <ArrowUpRight size={14} aria-hidden="true" className="shrink-0" />
    </a>
  );
}
