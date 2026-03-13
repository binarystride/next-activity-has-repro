export default function PageB() {
  return (
    <section className="route-card route-b" data-page-root data-page="b">
      <p className="route-label">Page B</p>
      <h2>Observe the stale <code>:has()</code> match here.</h2>
      <p>
        After client-side navigation from page A, the previous page remains in the DOM with <code>display: none</code>.
      </p>
      <p>
        Expected: the layout banner returns to neutral. Current: it stays red because <code>:has()</code> still sees the
        hidden page A subtree.
      </p>
    </section>
  );
}
