import React from "react";

const ANTI_FOUC_SCRIPT = `
(function() {
  try {
    var pref = localStorage.getItem('mit3-theme') || 'mix';
    var resolved = pref;
    if (pref === 'auto') {
      resolved = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    if (resolved !== 'mix' && resolved !== 'light' && resolved !== 'dark') {
      resolved = 'mix';
    }
    document.documentElement.dataset.theme = resolved;
  } catch (e) {
    document.documentElement.dataset.theme = 'mix';
  }
})();
`;

export function ThemeBootScript() {
  return <script dangerouslySetInnerHTML={{ __html: ANTI_FOUC_SCRIPT }} />;
}
