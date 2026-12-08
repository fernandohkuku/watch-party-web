/**
 * Pestañas accesibles sobre `[data-tabs]`. Sin JavaScript todos los paneles quedan visibles.
 * La pestaña activa se refleja en el `#ancla` para poder enlazarla.
 */
for (const root of document.querySelectorAll<HTMLElement>('[data-tabs]')) {
  const list = root.querySelector<HTMLElement>('.tablist')!;
  const tabs = [...list.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')!)!);
  list.hidden = false;

  const select = (i: number) => {
    tabs.forEach((tab, j) => {
      tab.setAttribute('aria-selected', String(i === j));
      tab.tabIndex = i === j ? 0 : -1;
      panels[j]!.hidden = i !== j;
    });
  };
  const fromHash = () => tabs.findIndex((t) => t.dataset.hash === location.hash.slice(1));

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      select(i);
      history.replaceState(null, '', `#${tab.dataset.hash}`);
    });
    tab.addEventListener('keydown', (e) => {
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      const n = (next + tabs.length) % tabs.length;
      tabs[n]!.focus();
      tabs[n]!.click();
    });
  });

  select(Math.max(0, fromHash()));
  const follow = () => {
    const i = fromHash();
    if (i < 0) return;
    select(i);
    root.scrollIntoView();
  };
  addEventListener('hashchange', follow);
  if (fromHash() >= 0) requestAnimationFrame(follow);
}
