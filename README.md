# Next.js Activity + CSS `:has()` reproduction

This repository reproduces a stale CSS `:has()` match when `cacheComponents` is enabled.

## Scenario

1. Enable Cache Components.
2. Add a layout-level CSS `:has()` rule that targets content on page A.
3. Visit page A, then navigate client-side to page B.

Expected: page B should no longer match the page A selector.

Current: page B still matches because the previous page remains in the DOM and Activity hides it with `display: none`.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`, then:

1. Start on page A.
2. Click `Open page B`.
3. Notice the layout banner stays red.
4. The inspector on page B shows that page A is still present in the DOM and hidden, while `body:has([data-page="a"])` remains `true`.

## Files

- `next.config.js` enables `cacheComponents`.
- `app/layout.js` contains the layout and banner.
- `app/globals.css` contains the repro selector: `body:has([data-page='a']) .status-banner`.
- `app/repro-state.js` reports the DOM state after navigation.

## Workaround under test

One possible workaround is to make the selector ignore hidden content if the framework adds a stable attribute or marker to the inactive subtree. Today, filtering on computed styles is not possible in pure CSS, so any workaround depends on implementation details.
