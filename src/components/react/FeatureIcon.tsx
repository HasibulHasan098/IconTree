import './react-global';
import { Icon } from 'icon-tree-animate';
import type { IconId } from 'icon-tree-animate';

/** Feature-card icon from the library; plays when the card is hovered. */
export default function FeatureIcon({ id }: { id: IconId }) {
  return (
    <span className="ficon">
      <Icon id={id} size={44} color="currentColor" mode="hover" className="ti" />
    </span>
  );
}
