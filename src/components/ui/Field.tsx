import { useId } from 'react';
import type { ReactNode } from 'react';

interface FieldChildProps {
  id: string;
  describedBy: string | undefined;
  invalid: boolean;
}

interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  // Shows a red star after the label. The control still needs its own
  // `required` attribute; that is what the browser and screen readers use.
  required?: boolean;
  children: (props: FieldChildProps) => ReactNode;
}

// Field owns the id and hands it to the control. A render prop removes every
// chance of a label that points at the wrong control.
export function Field({ label, hint, error, className = '', required = false, children }: FieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  const describedBy =
    [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-ink-900">
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-0.5 text-crimson">
            *
          </span>
        ) : null}
      </label>
      <div className="mt-1.5">{children({ id, describedBy, invalid: Boolean(error) })}</div>
      {hint ? (
        <p id={hintId} className="mt-1.5 text-[13px] leading-[1.5] text-ink-400">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="mt-1.5 text-[13px] leading-[1.5] text-ink-900">
          {error}
        </p>
      ) : null}
    </div>
  );
}

// The key for the red stars. Put it at the top of a form that uses them.
export function RequiredNote({ className = '' }: { className?: string }) {
  return (
    <p className={`text-[13px] text-ink-400 ${className}`}>
      <span aria-hidden="true" className="text-crimson">
        *
      </span>{' '}
      Required
    </p>
  );
}
