// ==UserScript==
// @name         eBay Scam Filter — hide 0-feedback sellers
// @namespace    https://github.com/brandon-fryslie/ebay-scam-filter
// @version      2.1.0
// @description  Hides eBay search results from sellers with 0 feedback.
// @author       Brandon Fryslie
// @homepageURL  https://github.com/brandon-fryslie/ebay-scam-filter
// @supportURL   https://github.com/brandon-fryslie/ebay-scam-filter/issues
// @updateURL    https://github.com/brandon-fryslie/ebay-scam-filter/raw/main/ebay-scam-filter.user.js
// @downloadURL  https://github.com/brandon-fryslie/ebay-scam-filter/raw/main/ebay-scam-filter.user.js
// @match        *://*.ebay.com/*
// @match        *://*.ebay.co.uk/*
// @match        *://*.ebay.de/*
// @run-at       document-idle
// @grant        unsafeWindow
// ==/UserScript==

(function () {
  'use strict';

  const TAG = '[eBay Scam Filter]';
  let hidden = 0;

  let badge;
  const updateBadge = () => {
    if (!badge) {
      badge = document.createElement('div');
      Object.assign(badge.style, {
        position: 'fixed',
        bottom: '210px',
        right: '2px',
        width: '65px',
        zIndex: 10,
        textAlign: 'center',
        background: 'var(--color-background-secondary, #fff)',
        color: '#c00',
        border: '2px solid #c00',
        borderRadius: '3px',
        padding: '4px 2px',
        font: 'bold 11px/1.2 -apple-system, system-ui, sans-serif',
        boxShadow: '0 1px 2px rgba(0,0,0,0.15)',
        pointerEvents: 'none',
      });
      document.body.appendChild(badge);
    }
    badge.innerHTML =
      `<div style="font-size:9px;font-weight:normal;opacity:0.75;letter-spacing:0.3px;text-transform:uppercase;">Scam Filter</div>` +
      `<div style="font-size:18px;line-height:1;margin:2px 0;">${hidden}</div>` +
      `<div style="font-size:9px;font-weight:normal;opacity:0.75;">0-feedback<br>seller${hidden === 1 ? '' : 's'}<br>hidden</div>`;
  };

  const run = () => {
    document.querySelectorAll('.s-card__attribute-row').forEach((row) => {
      if (row.dataset.scamChecked) return;
      if (!/0%\s*positive\s*\(0\)/i.test(row.innerHTML)) {
        row.dataset.scamChecked = '1';
        return;
      }
      row.dataset.scamChecked = '1';
      const card = row.closest('[id^="item"]') || row.closest('.su-card-container') || row.closest('li');
      if (!card) return;
      card.style.setProperty('display', 'none', 'important');
      hidden++;
      updateBadge();
      console.warn(TAG, 'hid', hidden, row.textContent.trim());
    });
  };

  updateBadge();
  run();
  new MutationObserver(run).observe(document.body, { childList: true, subtree: true });
})();
