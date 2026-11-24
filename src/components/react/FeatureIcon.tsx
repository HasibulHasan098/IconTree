import './react-global';
import { Icon } from 'icon-tree-animate';
import type { IconId } from 'icon-tree-animate';

/** Icon from the library, drawn directly in a system accent color (no box behind it). */
export default function FeatureIcon({ id, size = 32, color = '#2f7cf6' }: { id: IconId; size?: number; color?: string }) {
  return (
    <span className="ficon" style={{ width: size, height: size }}>
      <Icon id={id} size={size} color={color} mode="hover" className="ti" />
    </span>
  );
}
