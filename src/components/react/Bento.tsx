import './react-global';
import { useState } from 'react';
import { Icon } from 'icon-tree-animate';
import type { IconId, DuotoneIconId } from 'icon-tree-animate';
import FeatureIcon from './FeatureIcon';

const blue = '#2f7cf6', green = '#2fb463', orange = '#f08a1c', purple = '#a55bf0', red = '#ee4b55';
const SW = [red, orange, green, blue, purple];

export function RecolorTile() {
  const [c, setC] = useState(blue);
  const ids = ['heart', 'star', 'home', 'notification', 'camera'];
  return (
    <div className="demo">
      <div className="demo-row">
        {ids.map((id) => <Icon key={id + c} id={id as IconId} size={44} color={c} mode="hover" className="ti" />)}
      </div>
      <div className="swatches" role="group" aria-label="Pick a color">
        {SW.map((s) => <button key={s} type="button" className={`sw${c === s ? ' on' : ''}`} style={{ background: s }} aria-label={s} onClick={() => setC(s)} />)}
      </div>
      <code className="demo-code">color="{c}"</code>
    </div>
  );
}

export function ModesTile() {
  const modes: [string, 'static' | 'loop' | 'onClick' | 'hover', string, string][] = [
    ['Static', 'static', 'flash', 'First frame'],
    ['Loop', 'loop', 'sun', 'Always moving'],
    ['Click', 'onClick', 'heart', 'Tap me'],
    ['Hover', 'hover', 'star', 'Point at me'],
  ];
  return (
    <div className="demo modes">
      {modes.map(([label, mode, id, hint]) => (
        <div className="mode" key={mode}>
          <Icon id={id as IconId} size={44} color={mode === 'static' ? '#a39d90' : mode === 'loop' ? orange : mode === 'onClick' ? red : blue} mode={mode} className="ti" />
          <b>{label}</b>
          <span>{hint}</span>
        </div>
      ))}
    </div>
  );
}

export function TriggerTile() {
  const [n, setN] = useState(0);
  return (
    <div className="demo trig">
      <button id="like-demo" className="btn btn-primary" type="button" onClick={() => setN(n + 1)}>Like</button>
      <Icon id="heart" size={44} color={red} mode="onClick" bindId="like-demo" className="ti" />
      <span className="muted">The button is outside the icon. It plays it through <code>bindId</code>. Liked {n}×</span>
    </div>
  );
}

export function DuoTile() {
  const set: [string, string][] = [['heart', red], ['crown', orange], ['folder', blue], ['sun', purple], ['gift', green]];
  return (
    <div className="demo">
      <div className="demo-row">
        {set.map(([id, c]) => <Icon key={id} id={id as DuotoneIconId} type="duotone" size={44} color={c} mode="hover" className="ti" />)}
      </div>
      <a className="btn btn-tint" href="#duotone">See duotone</a>
    </div>
  );
}

export { FeatureIcon };
