'use client';

import { useCallback, useId, useRef, useState } from 'react';
import Icon from './Icon';
import NavLinkList from './NavLinkList';
import type { NavLink } from './content';
import { menuButtonLabel, nextMenuOpen, type MenuEvent } from './menuState';
import useDismiss from './useDismiss';

/** Phone/tablet menu: a ☰ button that opens the in-page links in a drop-down panel. */
export default function MobileMenu({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const send = useCallback((event: MenuEvent) => setOpen((o) => nextMenuOpen(o, event)), []);

  const onDismiss = useCallback(
    (reason: 'escape' | 'outside') => {
      send(reason);
      if (reason === 'escape') buttonRef.current?.focus();
    },
    [send],
  );
  useDismiss(open, rootRef, onDismiss);

  return (
    <div className="menu" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={menuButtonLabel(open)}
        onClick={() => send('toggle')}
      >
        <Icon name={open ? 'close' : 'menu'} />
      </button>
      <nav id={panelId} className="menu-panel" aria-label="Main menu" hidden={!open}>
        <NavLinkList links={links} onNavigate={() => send('link')} />
      </nav>
    </div>
  );
}
