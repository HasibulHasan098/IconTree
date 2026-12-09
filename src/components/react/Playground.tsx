import './react-global';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from 'icon-tree-animate';
import type { IconId, DuotoneIconId } from 'icon-tree-animate';
import { cdn } from '../../lib/links';
import ids from '../../data/icons.json';
import duoIds from '../../data/duotone-icons.json';

type Mode = 'static' | 'loop' | 'onClick' | 'hover';
type Lang = 'react' | 'kotlin' | 'flutter' | 'browser';
type Style = 'outline' | 'duotone';

const MODES: [Mode, string][] = [['hover', 'Hover'], ['loop', 'Loop'], ['onClick', 'Click'], ['static', 'Static']];
const SWATCHES = ['#ee4b55', '#f08a1c', '#2fb463', '#2f7cf6', '#a55bf0'];
const PAGE = 72;

const LANG_LABEL: Record<Lang, string> = { react: 'React', kotlin: 'Kotlin', flutter: 'Flutter', browser: 'Browser' };
const kotlinMode = { static: 'Static', loop: 'Loop', onClick: 'OnClick', hover: 'Hover' };
const flutterMode = { static: 'static', loop: 'loop', onClick: 'onClick', hover: 'hover' };

function snippet(lang: Lang, id: string, color: string | null, mode: Mode, size: number, style: Style) {
  const hex = color?.replace('#', '').toUpperCase();
  const duo = style === 'duotone';
  if (lang === 'react')
    return `<Icon\n  id="${id}"${duo ? '\n  type="duotone"' : ''}\n  size={${size}}${color ? `\n  color="${color}"` : ''}\n  mode="${mode}"\n/>`;
  if (lang === 'kotlin')
    return `Icon(\n  id = "${id}",${duo ? '\n  type = IconType.Duotone,' : ''}\n  size = ${size}.dp,${color ? `\n  color = Color(0xFF${hex}),` : ''}\n  mode = IconMode.${kotlinMode[mode]},\n)`;
  if (lang === 'browser')
    return `import { Icon } from "${cdn.esm}";\n\nReact.createElement(Icon, {\n  id: "${id}",${duo ? '\n  type: "duotone",' : ''}\n  size: ${size},${color ? `\n  color: "${color}",` : ''}\n  mode: "${mode}",\n})`;
  return `TreeIcon(\n  id: '${id}',${duo ? '\n  type: IconType.duotone,' : ''}\n  size: ${size},${color ? `\n  color: Color(0xFF${hex}),` : ''}\n  mode: IconMode.${flutterMode[mode]},\n)`;
}

function search(query: string, pool: string[]): string[] {
  const terms = query.trim().toLowerCase().split(/[\s,]+/).filter(Boolean);
  if (!terms.length) return pool;
  return pool.filter((id) => terms.some((t) => id.toLowerCase().includes(t)));
}

const INK = { light: '#1a1a1a', dark: '#f2f2f2' };

/** Current site theme; updates when the toggle flips data-theme. */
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

function useCopy() {
  const [done, setDone] = useState<string | null>(null);
  return [done, (key: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setDone(key);
    setTimeout(() => setDone(null), 1400);
  }] as const;
}

function Tile({ id, style, selected, size, color, mode, onPick }: {
  id: string; style: Style; selected: boolean; size: number; color: string; mode: Mode; onPick: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '120px' });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  // Looping icons only animate while on screen.
  const effective: Mode = mode === 'loop' && !visible ? 'static' : mode;
  return (
    <button ref={ref} type="button" className={`gtile${selected ? ' sel' : ''}`} onClick={onPick} title={id}>
      <span className="gicon" style={{ width: size, height: size }}>
        {style === 'duotone'
          ? <Icon id={id as DuotoneIconId} type="duotone" size={size} color={color} mode={effective} className="ti" />
          : <Icon id={id as IconId} size={size} color={color} mode={effective} className="ti" />}
      </span>
      <span className="gname">{id}</span>
    </button>
  );
}

export default function Playground() {
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<Mode>('hover');
  const [color, setColor] = useState<string | null>(null);
  const [size, setSize] = useState(56);
  const [shown, setShown] = useState(PAGE);
  const [selected, setSelected] = useState('heart');
  const [lang, setLang] = useState<Lang>('react');
  const [style, setStyle] = useState<Style>('outline');
  const [copied, copy] = useCopy();
  const theme = useTheme();
  const ink = color ?? INK[theme];
  const sentinel = useRef<HTMLDivElement>(null);

  // The duotone showcase can switch this grid to duotone (event, or a flag if we hydrated later).
  useEffect(() => {
    try { if (sessionStorage.getItem('pg-type') === 'duotone') setStyle('duotone'); } catch {}
    const on = (e: Event) => setStyle((e as CustomEvent).detail === 'duotone' ? 'duotone' : 'outline');
    window.addEventListener('icontree:type', on);
    return () => window.removeEventListener('icontree:type', on);
  }, []);
  const pool = (style === 'duotone' ? duoIds : ids) as string[];
  const results = useMemo(() => search(query, pool), [query, pool]);
  useEffect(() => {
    if (style === 'duotone' && !(duoIds as string[]).includes(selected)) setSelected('heart');
  }, [style]);
  useEffect(() => setShown(PAGE), [query, style]);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown((n) => n + PAGE), { rootMargin: '400px' });
    if (sentinel.current) io.observe(sentinel.current);
    return () => io.disconnect();
  }, [results]);

  const code = snippet(lang, selected, color, mode === 'static' ? 'static' : mode, size, style);

  return (
    <div className="pg">
      <div className="pg-main">
        <div className="pg-controls">
          <label className="search">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder='Search icons, e.g. "arrow right" or "heart,star"' autoComplete="off" />
          </label>
          <div className="ctl-row">
            <div className="seg" role="group" aria-label="Icon style">
              {(['outline', 'duotone'] as Style[]).map((st) => <button key={st} className={style === st ? 'on' : ''} onClick={() => setStyle(st)}>{st === 'outline' ? 'Outline' : 'Duotone'}</button>)}
            </div>
            <div className="seg" role="group" aria-label="Playback mode">
              {MODES.map(([m, label]) => <button key={m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>{label}</button>)}
            </div>
            <div className="swatches" role="group" aria-label="Color">
              <button className={`sw auto${color === null ? ' on' : ''}`} title="Match theme" aria-label="Match theme" onClick={() => setColor(null)} />
              {SWATCHES.map((c) => <button key={c} className={`sw${color === c ? ' on' : ''}`} style={{ background: c }} aria-label={c} onClick={() => setColor(c)} />)}
              <label className="sw custom" title="Custom color"><input type="color" value={color ?? '#ffffff'} onChange={(e) => setColor(e.target.value)} /></label>
            </div>
            <label className="size">Size <input type="range" min={32} max={96} value={size} onChange={(e) => setSize(+e.target.value)} /></label>
          </div>
          <div className="count" aria-live="polite">{results.length} icon{results.length === 1 ? '' : 's'}</div>
        </div>
        <div className="grid">
          {results.slice(0, shown).map((id) => (
            <Tile key={id + theme + style} id={id} style={style} size={size} color={ink} mode={mode} selected={selected === id} onPick={() => setSelected(id)} />
          ))}
        </div>
        {results.length === 0 && <p className="empty">No icons match “{query}”.</p>}
        <div ref={sentinel} className="more" />
      </div>
      <aside className="pg-side">
        <div className="side-preview">{style === 'duotone'
          ? <Icon key={'d' + selected + ink} id={selected as DuotoneIconId} type="duotone" size={150} color={ink} mode="loop" className="ti" />
          : <Icon key={selected + ink} id={selected as IconId} size={150} color={ink} mode="loop" className="ti" />}</div>
        <div className="side-id"><code>{selected}</code>
          <button className="copy" type="button" onClick={() => copy('id', selected)}>{copied === 'id' ? 'Copied' : 'Copy ID'}</button></div>
        <div className="tabs" role="tablist">
          {(['react', 'kotlin', 'flutter', 'browser'] as Lang[]).map((l) => <button key={l} role="tab" className={`tab${lang === l ? ' on' : ''}`} onClick={() => setLang(l)}>{LANG_LABEL[l]}</button>)}
        </div>
        <pre className="code"><code>{code}</code></pre>
        <button className="btn btn-primary full" type="button" onClick={() => copy('code', code)}>{copied === 'code' ? 'Copied!' : 'Copy snippet'}</button>
      </aside>
    </div>
  );
}
