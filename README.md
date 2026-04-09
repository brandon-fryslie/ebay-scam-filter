# eBay Scam Filter

A tiny Tampermonkey userscript that hides eBay search results from sellers with **0 feedback**.

On high-value electronics searches (think "Mac mini M4 Pro"), almost every listing from a brand-new 0-feedback seller is a scam — fake listings posted at implausible prices to harvest payment info. This script makes them disappear from the results page so you can actually shop.

## What it does

- Scans every listing on `ebay.com` search results pages.
- If the seller badge reads `0% positive (0)` → the card is hidden.
- Re-scans as you scroll (eBay lazy-loads more listings).
- Shows a small red-outlined badge in the bottom-right corner with a running count of hidden listings.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) for your browser.
2. Click here to install the script: **[ebay-scam-filter.user.js](https://github.com/brandon-fryslie/ebay-scam-filter/raw/main/ebay-scam-filter.user.js)**
3. Tampermonkey will prompt you to confirm — click **Install**.
4. Visit any eBay search results page. Scam listings vanish. Badge appears.

Updates come automatically via Tampermonkey's `@updateURL`.

## Supported sites

- `ebay.com`
- `ebay.co.uk`
- `ebay.de`

Add more by editing the `@match` lines at the top of the script.

## How it works

eBay renders each search result with a `.s-card__attribute-row` element containing the seller handle and feedback fragment, e.g.:

```html
<div class="s-card__attribute-row">
  <span>hockh0 </span>
  <span>0% positive (0)</span>
</div>
```

The script queries all `.s-card__attribute-row` nodes, regex-matches `0% positive (0)` on the inner HTML, and sets `display: none !important` on the nearest listing container (`[id^="item"]`). A `MutationObserver` on `document.body` keeps the filter applied as new cards stream in during scroll.

The whole thing is ~50 lines. No dependencies, no build step.

## Caveats

- A 0-feedback seller is not *always* a scammer — genuine new sellers exist. This script is opinionated: on electronics searches, the false-positive rate is well worth the peace of mind.
- If eBay changes the seller-row class name, the regex will stop matching and nothing will be hidden (nothing legit will be broken). Open an issue and I'll update the selector.

## License

MIT
