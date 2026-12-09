import './react-global';
import { useEffect, useState } from 'react';
import { Icon } from 'icon-tree-animate';
import type { IconId, DuotoneIconId } from 'icon-tree-animate';
import { cdn } from '../../lib/links';

const FEATURED = ['heart', 'home', 'notification', 'folder', 'star', 'crown'];
const GRID = [
  'cpu', 'user', 'calendar', 'message', 'setting', 'lock', 'location', 'gift',
  'cup', 'sun', 'moon', 'book', 'bookmark', 'magicpen', 'flash', 'map',
  'smileys', 'key', 'clock', 'eye', 'game', 'airplane', 'document', 'sms',
];
const SWATCHES = ['#ee4b55', '#f08a1c', '#2fb463', '#2f7cf6', '#a55bf0'];
type Lang = 'react' | 'kotlin' | 'flutter' | 'browser';

const LANG_LABEL: Record<Lang, string> = { react: 'React', kotlin: 'Kotlin', flutter: 'Flutter', browser: 'Browser' };

const SNIPPETS: Record<Lang, (id: string, hex: string) => string> = {
  react: (id, c) => `<Icon\n  id="${id}" type="duotone"\n  color="${c}" mode="hover"\n/>`,
  kotlin: (id, c) => `Icon(\n  id = "${id}",\n  type = IconType.Duotone,\n  color = Color(0xFF${c.slice(1).toUpperCase()}),\n)`,
  flutter: (id, c) => `TreeIcon(\n  id: '${id}',\n  type: IconType.duotone,\n  color: Color(0xFF${c.slice(1).toUpperCase()}),\n)`,
  browser: (id, c) => `import { Icon } from "${cdn.esm}";\n\nReact.createElement(Icon, {\n  id: "${id}", type: "duotone",\n  color: "${c}", mode: "hover"\n})`,
};

function useTheme(): 'light' | 'dark' {
  const read = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  useEffect(() => {
    setTheme(read());
    const mo = new MutationObserver(() => setTheme(read()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);
  return theme;
}

export default function DuotoneShowcase({ total, outlineTotal }: { total: number; outlineTotal: number }) {
  const [sel, setSel] = useState('heart');
  const [color, setColor] = useState(SWATCHES[3]);
  const [lang, setLang] = useState<Lang>('react');
  const [copied, setCopied] = useState(false);
  const theme = useTheme();

  const code = SNIPPETS[lang](sel, color);
  const copy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  const openInBrowser = () => {
    try { sessionStorage.setItem('pg-type', 'duotone'); } catch {}
    window.dispatchEvent(new CustomEvent('icontree:type', { detail: 'duotone' }));
    document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="duo">
      <div className="duo-stage">
        <div className="duo-compare">
          <figure className="duo-pair">
            <div className="duo-art"><Icon key={'o' + sel + color} id={sel as IconId} size={132} color={color} mode="loop" className="ti" /></div>
            <figcaption>Outline</figcaption>
          </figure>
          <figure className="duo-pair on">
            <div className="duo-art"><Icon key={'d' + sel + color} id={sel as DuotoneIconId} type="duotone" size={132} color={color} mode="loop" className="ti" /></div>
            <figcaption>Duotone</figcaption>
          </figure>
        </div>
        <div className="duo-pick" role="group" aria-label="Pick an icon">
          {FEATURED.map((id) => (
            <button key={id} type="button" className={`duo-chip${sel === id ? ' on' : ''}`} onClick={() => setSel(id)} title={id} aria-label={id}>
              <Icon key={id + color + theme} id={id as DuotoneIconId} type="duotone" size={28} color={sel === id ? color : theme === 'dark' ? '#f2f2f2' : '#1a1a1a'} mode="static" className="ti" />
            </button>
          ))}
        </div>
        <div className="swatches" role="group" aria-label="Color">
          {SWATCHES.map((c) => <button key={c} type="button" className={`sw${color === c ? ' on' : ''}`} style={{ background: c }} aria-label={c} onClick={() => setColor(c)} />)}
          <label className="sw custom" title="Custom color"><input type="color" value={color} onChange={(e) => setColor(e.target.value)} /></label>
        </div>
      </div>

      <div className="duo-info">
        <div className="duo-stats">
          <div><b>{total}</b><span>duotone icons</span></div>
          <div><b>30%</b><span>fill opacity, any color</span></div>
        </div>
        <p>Each duotone icon keeps its crisp outline and adds a soft fill under closed shapes, all in your one color. Animations, modes and recoloring are identical to the {outlineTotal} outline icons.</p>
        <div className="tabs" role="tablist">
          {(['react', 'kotlin', 'flutter', 'browser'] as Lang[]).map((l) => <button key={l} role="tab" className={`tab${lang === l ? ' on' : ''}`} onClick={() => setLang(l)}>{LANG_LABEL[l]}</button>)}
        </div>
        <pre className="code"><code>{code}</code></pre>
        <div className="cta-row">
          <button className="btn btn-primary" type="button" onClick={copy}>{copied ? 'Copied!' : 'Copy snippet'}</button>
          <button className="btn btn-tint" type="button" onClick={openInBrowser}>Browse all duotone</button>
        </div>
      </div>

      <div className="duo-grid" aria-label="Duotone icon samples">
        {GRID.map((id) => (
          <div key={id + color} className="duo-tile" title={id}>
            <Icon id={id as DuotoneIconId} type="duotone" size={44} color={color} mode="hover" className="ti" />
          </div>
        ))}
      </div>
    </div>
  );
}
