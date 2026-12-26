import { Check, X } from 'lucide-react';

/** Whether a check found a planted mistake. */
export function Found({ yes }: { yes: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium ${
        yes ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
      }`}
    >
      {yes ? (
        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <X className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      {yes ? 'Found' : 'Missed'}
    </span>
  );
}
