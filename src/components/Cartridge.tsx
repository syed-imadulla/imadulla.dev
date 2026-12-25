import type { ReactNode } from 'react';
import type { Plugin } from '../data/projects';
import { CopyCommand } from './CopyCommand';

/** Drawn from each plugin's own logo, so they stay sharp at any size. */
const ICONS: Record<Plugin['icon'], ReactNode> = {
  pen: (
    <svg viewBox="22 12 76 98" fill="none" stroke="#f7f3ea" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M60 22 86 52 60 94 34 52zM60 22v40" />
      <circle cx="60" cy="67" r="6.5" fill="#ffe27a" stroke="none" />
      <path d="M34 104h52" stroke="#ffe27a" />
    </svg>
  ),
  seal: (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="none" stroke="#f0ead6" strokeWidth="4" />
      <circle cx="50" cy="50" r="37" fill="#d9503f" />
      <text x="50" y="61" textAnchor="middle" fill="#f0ead6">HK</text>
    </svg>
  ),
};

/** A plugin drawn as something you plug in. */
export function Cartridge({ plugin }: { plugin: Plugin }) {
  return (
    <article className={`cart cart-${plugin.icon}`}>
      <div className="cart-body">
        <div className="cart-label">
          <div className="cart-art">{ICONS[plugin.icon]}</div>
          <div className="cart-text">
            <h3><a href={plugin.page}>{plugin.name}</a></h3>
            <p>{plugin.summary}</p>
            <p className="cart-works">{plugin.worksIn}</p>
          </div>
        </div>
        <CopyCommand command={plugin.install} label={plugin.name} />
        <p className="card-links">
          <a href={plugin.page}>See the engineering<span className="sr-only"> behind {plugin.name}</span></a>
          <a href={plugin.code}>Code<span className="sr-only"> for {plugin.name}</span></a>
          <span>v{plugin.version}, MIT</span>
        </p>
      </div>
      <div className="cart-pins" aria-hidden="true" />
    </article>
  );
}
