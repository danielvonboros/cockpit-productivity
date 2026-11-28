import { Icon } from '../../components/icon/Icon';
import type { IconName } from '../../components/icon/iconPaths';

// Kleine Kennzahl mit Icon, z. B. „Offen heute 3“
export function StatCard({ icon, label, value }: { icon: IconName; label: string; value: string | number }) {
  return (
    <div className="stat">
      <span className="stat__icon">
        <Icon name={icon} size={16} />
      </span>
      <span className="stat__label">{label}</span>
      <span className="stat__value">{value}</span>
    </div>
  );
}
