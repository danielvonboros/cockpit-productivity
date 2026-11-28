import type { ReactNode } from 'react';

interface SwitchRowProps {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  children?: ReactNode;
}

// Zeile mit Beschriftung und Schalter
export function SwitchRow({ label, hint, checked, onChange, children }: SwitchRowProps) {
  return (
    <div className="setting-row">
      <span className="setting-row__text">
        {label}
        {hint && <span className="setting-row__hint">{hint}</span>}
      </span>
      {children}
      <button type="button" role="switch" className="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} />
    </div>
  );
}
