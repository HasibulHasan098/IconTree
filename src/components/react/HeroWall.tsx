import './react-global';
import { useState } from 'react';
import { Icon } from 'icon-tree-animate';
import type { IconId, DuotoneIconId } from 'icon-tree-animate';

const blue = '#2f7cf6', green = '#2fb463', orange = '#f08a1c', purple = '#a55bf0', red = '#ee4b55';
// All of these exist in both the outline and the duotone set.
const WALL: [string, string][] = [
  ['heart', red], ['star', orange], ['notification', purple], ['setting', green],
  ['home', blue], ['folder', orange], ['calendar', red], ['message', green],
  ['gift', red], ['bookmark', purple], ['location', blue], ['lock', orange],
  ['sun', orange], ['flash', purple], ['user', blue], ['crown', green],
];

export default function HeroWall() {
  const [style, setStyle] = useState<'outline' | 'duotone'>('duotone');
  return (
    <div className="wall">
      <div className="wall-bar">
        <div className="seg" role="group" aria-label="Icon style">
          <button className={style === 'outline' ? 'on' : ''} onClick={() => setStyle('outline')}>Outline</button>
          <button className={style === 'duotone' ? 'on' : ''} onClick={() => setStyle('duotone')}>Duotone</button>
        </div>
        <span className="wall-hint">Hover or tap an icon</span>
      </div>
      <div className="wall-grid">
        {WALL.map(([id, color]) => (
          <div className="wall-tile" key={style + id}>
            {style === 'duotone'
              ? <Icon id={id as DuotoneIconId} type="duotone" size={52} color={color} mode="hover" className="ti" />
              : <Icon id={id as IconId} size={52} color={color} mode="hover" className="ti" />}
          </div>
        ))}
      </div>
    </div>
  );
}
