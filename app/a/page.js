export default function PageA() {
  return (
    <section className="route-card route-a" data-page-root data-page="a">
      <p className="route-label">Page A</p>
      <h2>Target page for the layout selector.</h2>
      <p>
        This route adds <code>data-page=&quot;a&quot;</code>. The layout CSS uses <code>body:has([data-page=&quot;a&quot;])</code>{' '}
        to turn the banner red.
      </p>
      <p>Expected behavior: once you leave this route, the red styling should stop applying.</p>
    </section>
  );
}
