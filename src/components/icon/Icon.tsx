import { iconPaths, type IconName } from './iconPaths';

interface IconProps {
  name: IconName;
  size?: number;
  filled?: boolean;
  className?: string;
}

export function Icon({ name, size = 18, filled, className }: IconProps) {
  return (
    <svg
      className={`ic${filled ? ' ic--fill' : ''}${className ? ` ${className}` : ''}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}
