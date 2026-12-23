import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

export function CopyableCode({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore clipboard failures in non-secure contexts
    }
  }

  return (
    <div className="flex min-w-0 items-start gap-2 rounded-loose border border-inverse-line bg-white/[0.04] p-2 pl-3">
      <span
        aria-hidden="true"
        className="py-3 font-mono text-xs font-semibold text-accent-on-dark"
      >
        $
      </span>
      <code className="min-w-0 flex-1 py-3 font-mono text-xs leading-relaxed break-all text-grey-02">
        {value}
      </code>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? 'Copied' : 'Copy command to clipboard'}
        title={copied ? 'Copied' : 'Copy'}
        className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-loose border border-inverse-line text-core-white transition-colors hover:bg-white/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark"
      >
        {copied ? (
          <Check size={16} aria-hidden="true" />
        ) : (
          <Copy size={16} aria-hidden="true" />
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied to clipboard' : ''}
      </span>
    </div>
  );
}
