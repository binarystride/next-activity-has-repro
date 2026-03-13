'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export function ReproState() {
  const pathname = usePathname();
  const [state, setState] = useState({
    activePath: pathname,
    bodyMatchesPageASelector: false,
    pageARoots: 0,
    hiddenPageARoots: 0,
  });

  useEffect(() => {
    const update = () => {
      const pageARoots = Array.from(document.querySelectorAll('[data-page="a"]'));
      const hiddenPageARoots = pageARoots.filter((node) => getComputedStyle(node).display === 'none');

      setState({
        activePath: window.location.pathname,
        bodyMatchesPageASelector: document.body.matches(':has([data-page="a"])'),
        pageARoots: pageARoots.length,
        hiddenPageARoots: hiddenPageARoots.length,
      });
    };

    update();

    const timeoutId = window.setTimeout(update, 150);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [pathname]);

  return (
    <section className="inspector">
      <h2>DOM inspector</h2>
      <dl>
        <div>
          <dt>Current path</dt>
          <dd>{state.activePath}</dd>
        </div>
        <div>
          <dt>`body:has([data-page=&quot;a&quot;])`</dt>
          <dd>{String(state.bodyMatchesPageASelector)}</dd>
        </div>
        <div>
          <dt>Page A roots in DOM</dt>
          <dd>{state.pageARoots}</dd>
        </div>
        <div>
          <dt>Hidden page A roots</dt>
          <dd>{state.hiddenPageARoots}</dd>
        </div>
      </dl>
    </section>
  );
}
