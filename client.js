window.__ModuleLoader__.load({
  id: 'dsh-reading-comfort',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const NS = 'eye-comfort';
    const SOURCE = 'dsh-reading-comfort';
    const PRESET_KEY = 'dsh.eye-comfort.preset.v1';
    const OVERRIDE_KEY = 'dsh.eye-comfort.text-override.v1';
    const MARKET_KEY = 'dsh.eye-comfort.market-size.v1';
    const PAGE_SIZES_KEY = 'dsh.eye-comfort.page-sizes.v1';
    const DEFAULT_TEXT = 14;
    const TEXT_MIN = 10;
    const THEME_MAX = 22;
    const TEXT_MAX = 120;

    const zh = {
      nav: '护眼阅读', kicker: '阅读舒适度',
      title: '给眼睛一个更柔和的阅读环境。',
      subtitle: '调整正文字号，并选择低对比、低蓝光的界面配色。所有修改立即生效。',
      fontTitle: '正文字号',
      fontDesc: '影响对话正文、标题和输入框，可按需要自由调整；右侧文件/代码预览也会跟随此字号。',
      marketTitle: '插件市场字号',
      marketDesc: '「插件市场」可以单独设置字号，不必跟当前会话的正文字号一致；默认跟随正文。',
      marketFollowing: '当前跟随正文字号',
      marketIndependent: '当前使用独立字号',
      marketFollow: '跟随正文',
      decrease: '减小正文字号', increase: '增大正文字号', preview: '字号预览',
      previewText: '长时间阅读时，合适的字号和柔和的背景，比单纯堆高对比度更不容易让眼睛疲劳。',
      backgroundTitle: '界面背景',
      backgroundDesc: '选择适合当前光线的护眼配色。“跟随主题”会恢复 Harness 自带的明暗主题。',
      group: '背景配色', follow: '跟随主题', followDesc: '使用 Harness 当前的明暗主题',
      mint: '浅绿', mintDesc: '柔和豆沙绿，适合白天', sepia: '暖米', sepiaDesc: '低蓝光羊皮纸色',
      ink: '墨黑', inkDesc: '低亮深色，适合夜间', forest: '深青', forestDesc: '幽静深青，弱光环境更舒服',
      shortcut: '按住 Ctrl（macOS 为 ⌘）并滚动鼠标滚轮，可随时调节正文字号。', wheel: '滚轮',
      reset: '恢复默认', resetHint: '字号恢复为 14 px，背景恢复为跟随主题',
      saved: '选择会自动保存在当前浏览器。',
      compat: '已为「插件市场」启用兼容：默认跟随正文字号，也可以在上方单独设置市场字号；面板会放宽、加高。',
    };
    const en = {
      nav: 'Eye Comfort', kicker: 'Reading comfort',
      title: 'Give your eyes a softer place to read.',
      subtitle: 'Adjust body text size and choose a low-contrast, low-blue-light palette. Changes apply immediately.',
      fontTitle: 'Body text size',
      fontDesc: 'Affects conversation text, headings, and the composer, and can be adjusted freely. The right-side file/code preview follows this size too.',
      marketTitle: 'Plugin market text size',
      marketDesc: 'The Plugin Market can use its own text size instead of following the current conversation body size. It follows by default.',
      marketFollowing: 'Following body text size',
      marketIndependent: 'Using an independent size',
      marketFollow: 'Follow body',
      decrease: 'Decrease body text size', increase: 'Increase body text size', preview: 'Size preview',
      previewText: 'When you read for a long time, a comfortable size and a calm background are easier on the eyes than raw contrast.',
      backgroundTitle: 'Background',
      backgroundDesc: 'Pick a palette for the current light. “Follow theme” restores the built-in light and dark themes.',
      group: 'Background palette', follow: 'Follow theme', followDesc: 'Use the current Harness light/dark theme',
      mint: 'Soft green', mintDesc: 'Gentle sage green for daytime', sepia: 'Warm paper', sepiaDesc: 'Low-blue-light parchment tone',
      ink: 'Ink black', inkDesc: 'Dim and deep for night reading', forest: 'Deep teal', forestDesc: 'Quiet dark green for low light',
      shortcut: 'Hold Ctrl (⌘ on macOS) and scroll the mouse wheel to resize body text at any time.', wheel: 'Wheel',
      reset: 'Reset to default', resetHint: 'Reset text to 14 px and follow the current theme',
      saved: 'Your choice is saved in this browser.',
      compat: 'Marketplace compatibility is on: it follows body size by default, or set its own size above; its main panel gets a wider, taller canvas.',
    };

    const CSS = `
.ec-page{box-sizing:border-box;width:100%;max-width:700px;margin:0 auto;padding:2px 2px 32px;color:var(--dsw-alias-label-primary);font-family:inherit;font-size:14px;line-height:1.5}
.ec-hero{padding:0 2px 20px;border-bottom:.5px solid var(--dsw-alias-border-l1)}
.ec-kicker{color:var(--dsw-alias-label-secondary);font-size:10px;font-weight:500;letter-spacing:.12em;line-height:1.4;text-transform:uppercase}
.ec-title{margin:9px 0 8px;color:var(--dsw-alias-label-primary);font-size:24px;font-weight:500;letter-spacing:-.015em;line-height:1.35}
.ec-subtitle{max-width:58ch;margin:0;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:1.7}
.ec-card{margin-top:14px;padding:18px;border:.5px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1);box-shadow:0 8px 24px color-mix(in srgb,var(--dsw-alias-label-primary) 4%,transparent)}
.ec-cardHead{display:flex;align-items:flex-start;justify-content:space-between;gap:18px}
.ec-headText{min-width:0}
.ec-cardTitle{margin:0;color:var(--dsw-alias-label-primary);font-size:14px;font-weight:500;line-height:22px}
.ec-cardDesc{max-width:48ch;margin:4px 0 0;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.6}
.ec-stepper{display:inline-flex;flex:0 0 auto;align-items:center;gap:2px;padding:3px;border:.5px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-base)}
.ec-stepBtn{display:grid;width:34px;height:34px;padding:0;place-items:center;border:0;border-radius:9px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:18px;line-height:1;cursor:pointer}
.ec-stepBtn:hover:not(:disabled){background:color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent)}
.ec-stepBtn:focus-visible,.ec-palette:focus-visible,.ec-reset:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.ec-stepBtn:disabled{opacity:.32;cursor:default}
.ec-sizeValue{min-width:64px;color:var(--dsw-alias-label-primary);font-size:14px;font-variant-numeric:tabular-nums;text-align:center;white-space:nowrap}
.ec-sizeUnit{margin-left:3px;color:var(--dsw-alias-label-secondary);font-size:10px}
.ec-preview{margin-top:16px;padding:14px 16px 16px;border:.5px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-base)}
.ec-previewMeta{color:var(--dsw-alias-label-secondary);font-size:10px;font-weight:500;letter-spacing:.1em;line-height:1.4;text-transform:uppercase}
.ec-previewSample{margin:9px 0 0;color:var(--dsw-alias-label-primary);font-weight:400;line-height:1.65;overflow-wrap:anywhere}
.ec-palettes{display:grid;grid-template-columns:repeat(auto-fit,minmax(158px,1fr));gap:10px;margin-top:16px}
.ec-palette{position:relative;display:flex;flex-direction:column;gap:8px;box-sizing:border-box;width:100%;padding:9px;border:.5px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-base);color:inherit;font:inherit;text-align:left;cursor:pointer;transition:background-color .16s ease,border-color .16s ease}
.ec-palette:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,var(--dsw-alias-bg-base))}
.ec-palette[aria-pressed="true"]{border-color:var(--dsw-alias-brand-primary);box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary)}
.ec-swatch{display:flex;gap:5px;box-sizing:border-box;height:58px;padding:7px;overflow:hidden;border-radius:8px}
.ec-swatchSide{flex:0 0 24px;width:24px;border-radius:5px;opacity:.94}
.ec-swatchCard{display:flex;flex:1;min-width:0;align-items:center;justify-content:center;border-radius:5px;font-size:15px;font-weight:600;letter-spacing:-.02em}
.ec-swatch--follow{padding:0}
.ec-swatchHalf{display:flex;flex:1;align-items:flex-end;padding:7px;font-size:13px;font-weight:600}
.ec-swatchHalf:first-child{background:#f6f6f3;color:#1d2328}
.ec-swatchHalf:last-child{background:#141517;color:#f2f3f1}
.ec-paletteName{display:block;padding-right:24px;color:var(--dsw-alias-label-primary);font-size:13px;font-weight:500;line-height:18px}
.ec-paletteDesc{display:block;margin-top:-4px;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:1.5}
.ec-check{position:absolute;top:15px;right:15px;display:grid;width:18px;height:18px;place-items:center;border-radius:50%;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base);font-size:11px;font-weight:700;line-height:1;opacity:0;transform:scale(.7);transition:opacity .16s ease,transform .16s ease}
.ec-palette[aria-pressed="true"] .ec-check{opacity:1;transform:scale(1)}
.ec-footer{display:flex;flex-direction:column;gap:12px;margin-top:18px}
.ec-shortcut{display:flex;align-items:flex-start;gap:10px;padding:11px 13px;border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,transparent);color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.65}
.ec-keys{display:inline-flex;flex:0 0 auto;align-items:center;gap:4px;padding-top:1px}
.ec-kbd{display:inline-block;min-width:22px;height:21px;box-sizing:border-box;padding:0 6px;border:.5px solid var(--dsw-alias-border-l2);border-radius:5px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-size:10px;font-weight:600;line-height:20px;text-align:center}
.ec-plus{color:var(--dsw-alias-label-secondary);font-size:10px}
.ec-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px}
.ec-reset{padding:7px 12px;border:.5px solid var(--dsw-alias-border-l2);border-radius:9px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;line-height:1.4;cursor:pointer}
.ec-reset:hover:not(:disabled){color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent)}
.ec-reset:disabled{opacity:.4;cursor:default}
.ec-saved{color:var(--dsw-alias-label-secondary);font-size:11px;line-height:1.5}
.ec-marketRow{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-top:12px}
.ec-marketState{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.5}
.ec-compat{display:flex;align-items:flex-start;gap:8px;margin-top:14px;padding:10px 12px;border:.5px solid var(--dsw-alias-border-l1);border-radius:10px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 6%,transparent);color:var(--dsw-alias-label-secondary);font-size:11px;line-height:1.6}
.ec-compatDot{flex:0 0 auto;width:6px;height:6px;margin-top:6px;border-radius:50%;background:var(--dsw-alias-brand-primary)}
[class*="panelHost"] [data-dsh-market-root] > [class*="_head"],[class*="panelHost"] [data-dsh-market-root] > [class*="_body"]{padding-inline:clamp(20px,4vw,64px)!important}
[class*="panelHost"]:has(> [data-dsh-market-root]){height:100%!important;max-height:100%!important;min-height:0!important;flex:1 1 auto!important}
html:not([data-platform="darwin"]) [class*="centerCol"]:has([data-dsh-market-root]),html:not([data-platform="darwin"]) [class*="panelHost"]:has(> [data-dsh-market-root]){height:calc(100vh - var(--dsh-frame-top-clearance,0px))!important;min-height:calc(100vh - var(--dsh-frame-top-clearance,0px))!important;max-height:calc(100vh - var(--dsh-frame-top-clearance,0px))!important}
html[data-windows-titlebar] [class*="panelHost"]:has(> [data-dsh-market-root]){padding-top:28px!important}
[role="dialog"]:has([class*="navTitle"]){width:clamp(800px,64vw,1200px)!important;max-width:calc(100vw - 96px)!important;height:min(1100px,calc(100vh - 96px))!important;max-height:calc(100vh - 96px)!important}
@media (max-width:640px){.ec-cardHead{flex-direction:column;align-items:stretch}.ec-stepper{align-self:flex-start}}
@media (max-width:430px){.ec-page{padding-bottom:24px}.ec-title{font-size:21px}.ec-card{padding:14px}.ec-palettes{grid-template-columns:1fr}}
[data-textpreview-body]{font-size:var(--dsh-content-font-size,14px)!important;line-height:1.6!important}
[data-textpreview-body] .cm-editor,[data-textpreview-body] .cm-content,[data-textpreview-body] .cm-line,[data-textpreview-body] .cm-gutters,[data-textpreview-body] pre,[data-textpreview-body] code{font-size:var(--dsh-content-font-size,14px)!important}
[data-textpreview-body] .cm-gutters{font-size:calc(var(--dsh-content-font-size,14px) - 1px)!important}
[data-textpreview-body] .cm-line,[data-textpreview-body] .cm-gutterElement,[data-textpreview-body] .cm-content,[data-textpreview-body] .cm-scroller,[data-textpreview-body] pre,[data-textpreview-body] code{line-height:1.55!important}
[data-code-block-content] pre,[data-code-block-content] pre code,[data-code-block-content] pre .line{font-size:var(--dsh-content-font-size,14px)!important;line-height:1.55!important}
[data-code-block-banner]{font-size:max(11px,calc(var(--dsh-content-font-size,14px) - 4px))!important;line-height:1.5!important}
[data-code-block-banner] *{font-size:inherit!important}
[data-turn-trigger] button,[data-turn-trigger] button *{font-size:var(--dsh-content-font-size,14px)!important}
[data-turn-trigger] [class*="_time"]{font-size:max(12px,calc(var(--dsh-content-font-size,14px) - 4px))!important}
[data-turn-trigger] [class*="_explanation"],[data-turn-trigger] [class*="_content"],[data-turn-trigger] [class*="_content"] *{font-size:var(--dsh-content-font-size,14px)!important;line-height:1.65!important}
[data-generation-continuation]{font-size:var(--dsh-content-font-size,14px)!important;line-height:1.65!important}
.lc-root{background:var(--dsw-alias-bg-base,#e8f2e4)!important}
body:not([data-ds-dark-theme]){--lc-canvas:var(--dsw-alias-bg-base,#e8f2e4)!important}
.ec-prose-block{background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;margin:10px 0!important;padding:0!important;overflow:visible!important}
.ec-prose-block [data-code-block-banner]{display:none!important}
.ec-prose-block [data-code-block-content]{background:transparent!important;border:0!important;overflow:visible!important}
.ec-prose-block [data-code-block-content] pre{display:none!important}
.ec-prose-rendered{font-family:var(--dsw-font,system-ui,sans-serif);font-size:var(--dsh-content-font-size,14px);line-height:1.75;color:var(--dsw-alias-label-primary);white-space:normal;overflow-wrap:anywhere}
.ec-prose-rendered p{margin:0 0 10px}
.ec-prose-rendered p:last-child{margin-bottom:0}
.ec-prose-rendered h1,.ec-prose-rendered h2,.ec-prose-rendered h3,.ec-prose-rendered h4,.ec-prose-rendered h5,.ec-prose-rendered h6{margin:16px 0 8px;font-weight:650;line-height:1.4}
.ec-prose-rendered h1{font-size:1.35em}.ec-prose-rendered h2{font-size:1.22em}.ec-prose-rendered h3,.ec-prose-rendered h4,.ec-prose-rendered h5,.ec-prose-rendered h6{font-size:1.08em}
.ec-prose-rendered strong{font-weight:650}
.ec-prose-rendered del{opacity:.65}
.ec-prose-rendered code{padding:.1em .32em;border-radius:4px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent);font-family:var(--ds-font-family-code,monospace);font-size:.92em}
.ec-prose-rendered a{color:var(--dsw-alias-brand-primary);text-decoration:underline;text-underline-offset:2px}
.ec-prose-rendered ul,.ec-prose-rendered ol{margin:0 0 10px;padding-left:1.4em}
.ec-prose-rendered li{margin:0 0 4px}
.ec-prose-rendered blockquote{margin:0 0 10px;padding-left:12px;border-left:2px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary)}
`;

    const same = (value) => ({ light: value, dark: value });
    function tokenSet(c) {
      return {
        '--dsw-alias-bg-base': same(c.base), '--dsw-alias-bg-layer-1': same(c.layer1),
        '--dsw-alias-bg-layer-2': same(c.layer2), '--dsw-alias-bg-overlay': same(c.overlay),
        '--dsw-alias-border-l1': same(c.border1), '--dsw-alias-border-l2': same(c.border2),
        '--dsw-alias-brand-primary': same(c.brand), '--dsw-alias-label-primary': same(c.text),
        '--dsw-alias-label-secondary': same(c.secondary), '--dsw-alias-state-error-primary': same(c.error),
        '--dsw-alias-state-idle-primary': same(c.idle), '--dsw-alias-state-success-primary': same(c.success),
        '--dsw-alias-state-warn-primary': same(c.warn), '--dsw-specific-sidebar-fill': same(c.sidebar),
      };
    }

    const PALETTES = [
      { id: 'follow', label: 'follow', desc: 'followDesc', preview: null, tokens: null },
      { id: 'mint', label: 'mint', desc: 'mintDesc', preview: { base: '#e8f2e4', sidebar: '#ddecdb', card: '#f2f8ef', text: '#243128' }, tokens: tokenSet({ base: '#e8f2e4', layer1: '#f2f8ef', layer2: '#fbfdf9', overlay: '#ffffff', border1: '#d5e4d2', border2: '#bfd4bb', brand: '#2f6d4f', text: '#243128', secondary: '#586a5d', error: '#b0473f', idle: '#7a8b7d', success: '#2e7d4e', warn: '#8a661b', sidebar: '#ddecdb' }) },
      { id: 'sepia', label: 'sepia', desc: 'sepiaDesc', preview: { base: '#f3ebd8', sidebar: '#ebe1cc', card: '#faf5e8', text: '#3a3022' }, tokens: tokenSet({ base: '#f3ebd8', layer1: '#faf5e8', layer2: '#fffcf3', overlay: '#fffdf8', border1: '#e3d7bf', border2: '#cfbe9f', brand: '#8a5a1f', text: '#3a3022', secondary: '#6b5c46', error: '#a5433a', idle: '#8a7c66', success: '#4f7a3d', warn: '#8a6417', sidebar: '#ebe1cc' }) },
      { id: 'ink', label: 'ink', desc: 'inkDesc', preview: { base: '#0e0f10', sidebar: '#121416', card: '#16181a', text: '#e8e9e7' }, tokens: tokenSet({ base: '#0e0f10', layer1: '#16181a', layer2: '#1f2225', overlay: '#26292c', border1: '#2a2e31', border2: '#3b4044', brand: '#8fb8ff', text: '#e8e9e7', secondary: '#a5aaa8', error: '#ff8c86', idle: '#8a8f8c', success: '#78d6a0', warn: '#e7c36b', sidebar: '#121416' }) },
      { id: 'forest', label: 'forest', desc: 'forestDesc', preview: { base: '#0b1614', sidebar: '#0f1c19', card: '#12201d', text: '#dcebe3' }, tokens: tokenSet({ base: '#0b1614', layer1: '#12201d', layer2: '#19302b', overlay: '#1e3832', border1: '#24423a', border2: '#345a4f', brand: '#7fd3b0', text: '#dcebe3', secondary: '#97b5a7', error: '#f1958b', idle: '#76998a', success: '#7fd3a0', warn: '#e4c27a', sidebar: '#0f1c19' }) },
    ];

    function readPreset() {
      try {
        const raw = window.localStorage.getItem(PRESET_KEY);
        const id = raw ? JSON.parse(raw).preset : 'follow';
        return PALETTES.some((p) => p.id === id) ? id : 'follow';
      } catch (error) {
        return 'follow';
      }
    }
    function savePreset(id) {
      try { window.localStorage.setItem(PRESET_KEY, JSON.stringify({ preset: id })); } catch (error) {}
    }
    function readOverride() {
      try {
        const raw = window.localStorage.getItem(OVERRIDE_KEY);
        if (!raw) return null;
        const px = Number(raw);
        return Number.isInteger(px) && px > THEME_MAX && px <= TEXT_MAX ? px : null;
      } catch (error) {
        return null;
      }
    }
    function saveOverride(px) {
      try {
        if (px === null) window.localStorage.removeItem(OVERRIDE_KEY);
        else window.localStorage.setItem(OVERRIDE_KEY, String(px));
      } catch (error) {}
    }
    function readMarketSize() {
      try {
        const raw = window.localStorage.getItem(MARKET_KEY);
        if (!raw) return null;
        const px = Number(raw);
        return Number.isInteger(px) && px >= TEXT_MIN && px <= TEXT_MAX ? px : null;
      } catch (error) {
        return null;
      }
    }
    function saveMarketSize(px) {
      try {
        if (px === null) window.localStorage.removeItem(MARKET_KEY);
        else window.localStorage.setItem(MARKET_KEY, String(px));
      } catch (error) {}
    }
    function readPageSizes() {
      try {
        const raw = window.localStorage.getItem(PAGE_SIZES_KEY);
        if (!raw) return {};
        const value = JSON.parse(raw);
        return value !== null && typeof value === 'object' && !Array.isArray(value) ? value : {};
      } catch (error) {
        return {};
      }
    }
    function savePageSizes(value) {
      try { window.localStorage.setItem(PAGE_SIZES_KEY, JSON.stringify(value)); } catch (error) {}
    }

    function createFontOverride() {
      const style = document.createElement('style');
      style.dataset.plugin = SOURCE;
      document.head.appendChild(style);
      return {
        set(px) { style.textContent = px === null ? '' : `body{--dsh-content-font-size:${px}px !important;}`; },
        dispose() { style.remove(); },
      };
    }

    function createController(theme, fontOverride) {
      const themeText = theme.getTheme().fontSizes.text;
      const saved = readOverride();
      const initial = saved !== null && themeText === THEME_MAX ? saved : null;
      if (saved !== null && initial === null) saveOverride(null);
      let state = { text: initial ?? themeText, preset: readPreset(), marketSize: readMarketSize() };
      let override = initial;
      let lastTheme = themeText;
      let suppress = false;
      let layer = null;
      const listeners = new Set();
      const emit = () => { for (const fn of listeners) { try { fn(state); } catch (error) {} } };

      const applyPreset = (id, persist) => {
        const next = PALETTES.find((p) => p.id === id) || PALETTES[0];
        if (layer !== null) { layer(); layer = null; }
        if (next.tokens !== null) {
          try { layer = theme.overrideTokens(SOURCE, next.tokens); } catch (error) { layer = null; }
        }
        const changed = state.preset !== next.id;
        state = { ...state, preset: next.id };
        if (persist) savePreset(next.id);
        if (changed) emit();
      };

      const applyOverride = (px) => {
        const next = Math.min(TEXT_MAX, Math.max(THEME_MAX + 1, Math.round(px)));
        const current = theme.getTheme().fontSizes.text;
        if (override === next && current === THEME_MAX) return;
        if (current !== THEME_MAX) {
          suppress = true;
          try { theme.setFontSize('text', THEME_MAX); } catch (error) {} finally { suppress = false; }
        }
        lastTheme = THEME_MAX;
        override = next;
        fontOverride.set(next);
        saveOverride(next);
        if (state.text !== next) { state = { ...state, text: next }; emit(); }
      };

      const sync = () => {
        const text = theme.getTheme().fontSizes.text;
        if (suppress) { lastTheme = text; return; }
        if (override !== null) {
          if (text !== lastTheme) {
            override = null;
            fontOverride.set(null);
            saveOverride(null);
            lastTheme = text;
            if (state.text !== text) { state = { ...state, text }; emit(); }
            return;
          }
          lastTheme = text;
          return;
        }
        lastTheme = text;
        if (state.text !== text) { state = { ...state, text }; emit(); }
      };

      const setText = (px) => {
        const next = Math.min(TEXT_MAX, Math.max(TEXT_MIN, Math.round(px)));
        if (next > THEME_MAX) { applyOverride(next); return; }
        if (override !== null) { override = null; fontOverride.set(null); saveOverride(null); }
        const current = theme.getTheme().fontSizes.text;
        if (current !== next) { theme.setFontSize('text', next); return; }
        if (state.text !== next) { state = { ...state, text: next }; emit(); }
      };

      const setMarketSize = (px) => {
        const next = px === null ? null : Math.min(TEXT_MAX, Math.max(TEXT_MIN, Math.round(px)));
        if (state.marketSize === next) return;
        state = { ...state, marketSize: next };
        saveMarketSize(next);
        emit();
      };

      return {
        get: () => state,
        subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
        activate() { applyPreset(state.preset, false); fontOverride.set(override); },
        sync, setText, setMarketSize,
        step(delta) { setText(state.text + delta); },
        setPreset(id) { applyPreset(id, true); },
        reset() { applyPreset('follow', true); setText(DEFAULT_TEXT); setMarketSize(null); },
        dispose() {
          fontOverride.set(null);
          if (layer !== null) { layer(); layer = null; }
          listeners.clear();
        },
      };
    }

    function installWheel(controller) {
      let last = 0;
      const onWheel = (event) => {
        if (!(event.ctrlKey || event.metaKey) || event.deltaY === 0) return;
        if (event.defaultPrevented) return;
        event.preventDefault();
        const now = Date.now();
        if (now - last < 60) return;
        last = now;
        controller.step(event.deltaY < 0 ? 1 : -1);
      };
      window.addEventListener('wheel', onWheel, { passive: false });
      return () => window.removeEventListener('wheel', onWheel);
    }

    function Swatch({ palette }) {
      if (palette.preview === null) {
        return h('div', { className: 'ec-swatch ec-swatch--follow', 'aria-hidden': true },
          h('span', { className: 'ec-swatchHalf' }, 'Aa'),
          h('span', { className: 'ec-swatchHalf' }, 'Aa')
        );
      }
      return h('div', { className: 'ec-swatch', style: { background: palette.preview.base }, 'aria-hidden': true },
        h('span', { className: 'ec-swatchSide', style: { background: palette.preview.sidebar } }),
        h('span', { className: 'ec-swatchCard', style: { background: palette.preview.card, color: palette.preview.text } }, 'Aa')
      );
    }

    function Page({ controller, t }) {
      const [state, setState] = React.useState(controller.get());
      React.useEffect(() => controller.subscribe(setState), [controller]);
      const isDefault = state.preset === 'follow' && state.text === DEFAULT_TEXT && state.marketSize === null;
      return h('section', { className: 'ec-page' },
        h('header', { className: 'ec-hero' },
          h('div', { className: 'ec-kicker' }, t('kicker')),
          h('h1', { className: 'ec-title' }, t('title')),
          h('p', { className: 'ec-subtitle' }, t('subtitle'))
        ),
        h('section', { className: 'ec-card' },
          h('div', { className: 'ec-cardHead' },
            h('div', { className: 'ec-headText' },
              h('h2', { className: 'ec-cardTitle' }, t('fontTitle')),
              h('p', { className: 'ec-cardDesc' }, t('fontDesc'))
            ),
            h('div', { className: 'ec-stepper' },
              h('button', { type: 'button', className: 'ec-stepBtn', disabled: state.text <= TEXT_MIN, 'aria-label': t('decrease'), onClick: () => controller.step(-1) }, '−'),
              h('span', { className: 'ec-sizeValue', 'aria-live': 'polite' }, String(state.text), h('span', { className: 'ec-sizeUnit' }, 'px')),
              h('button', { type: 'button', className: 'ec-stepBtn', disabled: state.text >= TEXT_MAX, 'aria-label': t('increase'), onClick: () => controller.step(1) }, '+')
            )
          ),
          h('div', { className: 'ec-preview' },
            h('div', { className: 'ec-previewMeta' }, t('preview')),
            h('p', { className: 'ec-previewSample', style: { fontSize: state.text + 'px' } }, t('previewText'))
          )
        ),
        h('section', { className: 'ec-card' },
          h('div', { className: 'ec-cardHead' },
            h('div', { className: 'ec-headText' },
              h('h2', { className: 'ec-cardTitle' }, t('marketTitle')),
              h('p', { className: 'ec-cardDesc' }, t('marketDesc'))
            ),
            h('div', { className: 'ec-stepper' },
              h('button', { type: 'button', className: 'ec-stepBtn', disabled: (state.marketSize ?? state.text) <= TEXT_MIN, 'aria-label': t('decrease'), onClick: () => controller.setMarketSize((state.marketSize ?? state.text) - 1) }, '−'),
              h('span', { className: 'ec-sizeValue', 'aria-live': 'polite' }, String(state.marketSize ?? state.text), h('span', { className: 'ec-sizeUnit' }, 'px')),
              h('button', { type: 'button', className: 'ec-stepBtn', disabled: (state.marketSize ?? state.text) >= TEXT_MAX, 'aria-label': t('increase'), onClick: () => controller.setMarketSize((state.marketSize ?? state.text) + 1) }, '+')
            )
          ),
          h('div', { className: 'ec-marketRow' },
            h('span', { className: 'ec-marketState' }, state.marketSize === null ? t('marketFollowing') : t('marketIndependent')),
            state.marketSize === null ? null : h('button', { type: 'button', className: 'ec-reset', onClick: () => controller.setMarketSize(null) }, t('marketFollow'))
          )
        ),
        h('section', { className: 'ec-card' },
          h('h2', { className: 'ec-cardTitle' }, t('backgroundTitle')),
          h('p', { className: 'ec-cardDesc' }, t('backgroundDesc')),
          h('div', { className: 'ec-palettes', role: 'group', 'aria-label': t('group') },
            PALETTES.map((palette) => h('button', {
              key: palette.id, type: 'button', className: 'ec-palette',
              'aria-pressed': state.preset === palette.id,
              onClick: () => controller.setPreset(palette.id),
            },
              h(Swatch, { palette }),
              h('span', { className: 'ec-paletteName' }, t(palette.label)),
              h('span', { className: 'ec-paletteDesc' }, t(palette.desc)),
              h('span', { className: 'ec-check', 'aria-hidden': true }, '✓')
            ))
          )
        ),
        h('div', { className: 'ec-compat' }, h('span', { className: 'ec-compatDot', 'aria-hidden': true }), h('span', null, t('compat'))),
        h('footer', { className: 'ec-footer' },
          h('div', { className: 'ec-shortcut' },
            h('span', { className: 'ec-keys' },
              h('kbd', { className: 'ec-kbd' }, 'Ctrl'), h('span', { className: 'ec-plus' }, '+'), h('kbd', { className: 'ec-kbd' }, t('wheel'))
            ),
            h('span', null, t('shortcut'))
          ),
          h('div', { className: 'ec-actions' },
            h('button', { type: 'button', className: 'ec-reset', disabled: isDefault, title: t('resetHint'), onClick: () => controller.reset() }, t('reset')),
            h('span', { className: 'ec-saved' }, t('saved'))
          )
        )
      );
    }

    const CODE_LANGS = new Set([
      'js', 'javascript', 'jsx', 'ts', 'typescript', 'tsx', 'json', 'jsonc',
      'python', 'py', 'bash', 'sh', 'shell', 'zsh', 'powershell', 'ps1',
      'html', 'xml', 'css', 'scss', 'less', 'sql', 'yaml', 'yml', 'toml',
      'ini', 'java', 'c', 'cpp', 'c++', 'csharp', 'cs', 'go', 'rust', 'rs',
      'php', 'ruby', 'rb', 'kotlin', 'kt', 'swift', 'scala', 'lua', 'dart',
      'r', 'matlab', 'objc', 'objective-c', 'vue', 'svelte', 'diff', 'patch',
      'dockerfile', 'makefile', 'nginx', 'hcl', 'terraform', 'graphql', 'gql',
      'proto', 'protobuf',
    ]);

    function codeLanguageOf(wrapper) {
      const label = wrapper.querySelector('[data-code-block-banner] [class*="language"]')?.textContent?.trim().toLowerCase();
      if (!label) return '';
      if (label === '代码块' || label === 'code block' || label === 'text' || label === 'plaintext' || label === 'txt') return '';
      return CODE_LANGS.has(label) ? label : '';
    }

    function looksLikeProseBlock(pre) {
      const text = pre.textContent || '';
      const compact = text.replace(/\s+/g, '');
      if (compact.length < 60) return false;
      const cjk = (text.match(/[\u3400-\u9fff]/g) || []).length;
      if (cjk < 20 || cjk / compact.length < 0.12) return false;
      const lines = text.split(/\r?\n/).length;
      const codeHits = (text.match(/=>|===|!==|\b(?:const|let|var|function|class|import|export|return|await|async|if|else|for|while|switch|case|try|catch|throw|new|public|private|def|fn|impl|struct|enum|package|using|namespace)\b|[{};]|<\/?[A-Za-z][^>]*>/g) || []).length;
      return codeHits <= Math.max(2, Math.floor(lines * 0.12));
    }

    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, (character) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
      }[character]));
    }

    function inlineMarkdown(value) {
      const codes = [];
      let text = escapeHtml(value);
      text = text.replace(/`([^`]+)`/g, (_, code) => {
        const token = `\u0000${codes.length}\u0000`;
        codes.push(`<code>${code}</code>`);
        return token;
      });
      text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
        if (!/^https?:\/\//i.test(url)) return label;
        return `<a href="${escapeHtml(url)}" target="_blank" rel="noreferrer">${label}</a>`;
      });
      text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      text = text.replace(/__([^_]+)__/g, '<strong>$1</strong>');
      text = text.replace(/~~([^~]+)~~/g, '<del>$1</del>');
      text = text.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
      text = text.replace(/(^|[^_])_([^_\n]+)_/g, '$1<em>$2</em>');
      text = text.replace(/\u0000(\d+)\u0000/g, (_, index) => codes[Number(index)]);
      return text;
    }

    function markdownToHtml(value) {
      const lines = value.split(/\r?\n/);
      const html = [];
      let paragraph = [];
      let list = null;
      const flushParagraph = () => {
        if (paragraph.length === 0) return;
        html.push(`<p>${paragraph.map(inlineMarkdown).join('<br>')}</p>`);
        paragraph = [];
      };
      const closeList = () => {
        if (list === null) return;
        html.push(`</${list}>`);
        list = null;
      };
      for (const raw of lines) {
        const line = raw.replace(/\s+$/, '');
        if (line.trim() === '') {
          flushParagraph();
          closeList();
          continue;
        }
        const heading = line.match(/^\s{0,3}(#{1,6})\s+(.*)$/);
        if (heading !== null) {
          flushParagraph();
          closeList();
          const level = heading[1].length;
          html.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`);
          continue;
        }
        const quote = line.match(/^\s*>\s?(.*)$/);
        if (quote !== null) {
          flushParagraph();
          closeList();
          html.push(`<blockquote>${inlineMarkdown(quote[1])}</blockquote>`);
          continue;
        }
        const bullet = line.match(/^\s*[-*+]\s+(.*)$/);
        if (bullet !== null) {
          flushParagraph();
          if (list !== 'ul') {
            closeList();
            html.push('<ul>');
            list = 'ul';
          }
          html.push(`<li>${inlineMarkdown(bullet[1])}</li>`);
          continue;
        }
        const ordered = line.match(/^\s*\d+[.)]\s+(.*)$/);
        if (ordered !== null) {
          flushParagraph();
          if (list !== 'ol') {
            closeList();
            html.push('<ol>');
            list = 'ol';
          }
          html.push(`<li>${inlineMarkdown(ordered[1])}</li>`);
          continue;
        }
        closeList();
        paragraph.push(line.trim());
      }
      flushParagraph();
      closeList();
      return html.join('');
    }

    function renderProseBlock(content, pre) {
      let rendered = content.querySelector(':scope > .ec-prose-rendered');
      if (rendered === null) {
        rendered = document.createElement('div');
        rendered.className = 'ec-prose-rendered';
        content.appendChild(rendered);
      }
      const source = pre.textContent || '';
      if (rendered.__ecSource === source) return;
      rendered.__ecSource = source;
      rendered.innerHTML = markdownToHtml(source);
    }

    function installProseBlocks() {
      let scheduled = false;
      const apply = () => {
        for (const pre of document.querySelectorAll('[data-code-block-content] pre')) {
          const content = pre.closest('[data-code-block-content]');
          const wrapper = content === null ? null : content.parentElement;
          if (wrapper === null) continue;
          const prose = looksLikeProseBlock(pre) && codeLanguageOf(wrapper) === '';
          wrapper.classList.toggle('ec-prose-block', prose);
          if (prose) {
            renderProseBlock(content, pre);
          } else {
            content.querySelector(':scope > .ec-prose-rendered')?.remove();
          }
        }
      };
      const schedule = () => {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
          scheduled = false;
          apply();
        });
      };
      const observer = new MutationObserver(schedule);
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['class'],
      });
      apply();
      return () => {
        observer.disconnect();
        for (const element of document.querySelectorAll('.ec-prose-block')) {
          element.classList.remove('ec-prose-block');
        }
        for (const element of document.querySelectorAll('.ec-prose-rendered')) {
          element.remove();
        }
      };
    }

    const inject = ['slots', 'theme', 'locale'];

    function apply(ctx) {
      if (typeof window === 'undefined' || typeof document === 'undefined') return;
      const slots = ctx.get('slots');
      const theme = ctx.get('theme');
      const locale = ctx.get('locale');
      if (slots === undefined || theme === undefined || locale === undefined) return;

      ctx.effect(() => {
        const zhDispose = locale.register(NS, 'zh', zh);
        const enDispose = locale.register(NS, 'en', en);
        return () => { enDispose(); zhDispose(); };
      }, 'eye-comfort: dictionaries');

      const t = locale.bind(NS);
      const fontOverride = createFontOverride();
      ctx.effect(() => () => fontOverride.dispose(), 'eye-comfort: font override');
      const controller = createController(theme, fontOverride);
      ctx.effect(() => {
        const activeSelector = '[aria-current="page"], [aria-selected="true"], [data-active="true"]';
        const navLabels = new Set(['插件', '插件市场', '自动化任务', '更多']);
        const getPageKey = () => {
          const active = [...document.querySelectorAll(activeSelector)];
          for (const el of active) {
            const row = el.closest('[data-row-key^="session:"]');
            if (row) return `row:${row.getAttribute('data-row-key')}`;
          }
          for (const el of active) {
            if (el.tagName !== 'BUTTON') continue;
            const label = (el.textContent || '').trim().replace(/\s+/g, ' ');
            if (navLabels.has(label)) return `nav:${label}`;
          }
          const heading = document.querySelector('main h1, [role="main"] h1');
          const fallback = (heading && heading.textContent ? heading.textContent : 'default').trim().slice(0, 80);
          return `page:${fallback || 'default'}`;
        };
        const pageSizes = readPageSizes();
        const baseText = controller.get().text;
        let currentPageKey = null;
        let applying = false;
        const syncPage = () => {
          const key = getPageKey();
          if (key === currentPageKey) return;
          currentPageKey = key;
          const saved = Number(pageSizes[key]);
          const target = Number.isInteger(saved) && saved >= TEXT_MIN && saved <= TEXT_MAX ? saved : baseText;
          if (controller.get().text !== target) {
            applying = true;
            try { controller.setText(target); } finally { applying = false; }
          }
        };
        const off = controller.subscribe((state) => {
          if (applying || currentPageKey === null) return;
          if (pageSizes[currentPageKey] !== state.text) {
            pageSizes[currentPageKey] = state.text;
            savePageSizes(pageSizes);
          }
        });
        const timer = setInterval(syncPage, 400);
        syncPage();
        return () => { clearInterval(timer); off(); };
      }, 'eye-comfort: per-page font sizes');

      let marketStyle = null;
      const updateMarket = (text) => {
        if (marketStyle === null) return;
        const cap = Math.round((TEXT_MAX / DEFAULT_TEXT) * 1000) / 1000;
        const scale = Math.min(cap, Math.max(0.8, Math.round((text / DEFAULT_TEXT) * 1000) / 1000));
        marketStyle.textContent = `[data-dsh-market-root]{zoom:${scale};}`;
      };
      const frameWatches = new Map();
      let contextBg = '#e8f2e4';
      const readContextBg = () => {
        try {
          return window.getComputedStyle(document.body).getPropertyValue('--dsw-alias-bg-base').trim() || '#e8f2e4';
        } catch (error) {
          return '#e8f2e4';
        }
      };
      const applyFrame = (doc) => {
        let style = doc.getElementById('ec-context-frame-style');
        if (style === null) {
          style = doc.createElement('style');
          style.id = 'ec-context-frame-style';
          (doc.head || doc.documentElement).appendChild(style);
        }
        const css = `.lc-root{background:${contextBg}!important}body{--lc-canvas:${contextBg}!important;background:${contextBg}!important}`;
        if (style.textContent !== css) style.textContent = css;
        for (const root of doc.querySelectorAll('.lc-root')) {
          if (root.style.background !== contextBg) root.style.background = contextBg;
        }
      };
      const watchFrame = (frame) => {
        let doc = null;
        try { doc = frame.contentDocument; } catch (error) { return; }
        if (doc === null || frameWatches.has(doc)) return;
        const observer = new MutationObserver(() => applyFrame(doc));
        try {
          observer.observe(doc.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['style', 'class'],
          });
        } catch (error) {}
        frameWatches.set(doc, observer);
        frame.addEventListener('load', () => {
          try {
            const next = frame.contentDocument;
            if (next !== null) {
              if (!frameWatches.has(next)) watchFrame(frame);
              applyFrame(next);
            }
          } catch (error) {}
        });
        applyFrame(doc);
      };
      const updateContextBackground = () => {
        contextBg = readContextBg();
        for (const frame of document.querySelectorAll('iframe')) watchFrame(frame);
      };

      ctx.on('theme/change', () => controller.sync());

      ctx.effect(() => {
        controller.activate();
        return () => controller.dispose();
      }, 'eye-comfort: theme and palette');

      ctx.effect(() => installWheel(controller), 'eye-comfort: Ctrl + wheel');

      ctx.effect(() => {
        const style = document.createElement('style');
        style.dataset.plugin = SOURCE;
        style.textContent = CSS;
        document.head.appendChild(style);
        return () => style.remove();
      }, 'eye-comfort: styles');
      ctx.effect(() => installProseBlocks(), 'eye-comfort: prose code blocks');

      ctx.effect(() => {
        const style = document.createElement('style');
        style.dataset.plugin = SOURCE;
        document.head.appendChild(style);
        marketStyle = style;
        const marketText = (state) => state.marketSize ?? state.text;
        const off = controller.subscribe((state) => updateMarket(marketText(state)));
        updateMarket(marketText(controller.get()));
        return () => { off(); marketStyle = null; style.remove(); };
      }, 'eye-comfort: market scale');

      ctx.effect(() => {
        let syncing = false;
        const syncRoots = () => {
          if (syncing) return;
          syncing = true;
          try {
            updateContextBackground();
          } finally {
            syncing = false;
          }
        };
        const observer = new MutationObserver(syncRoots);
        observer.observe(document.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['style', 'class'],
        });
        const off = controller.subscribe(() => updateContextBackground());
        updateContextBackground();
        return () => {
          off();
          observer.disconnect();
          for (const [doc, frameObserver] of frameWatches) {
            frameObserver.disconnect();
            try {
              doc.getElementById('ec-context-frame-style')?.remove();
              for (const root of doc.querySelectorAll('.lc-root')) {
                root.style.removeProperty('background');
              }
            } catch (error) {}
          }
          frameWatches.clear();
        };
      }, 'eye-comfort: context dashboard background');

      slots.inject('settings.section', () => slots.register({
        name: 'settings.section', id: 'eye-comfort', order: 30,
        label: () => t('nav'), locale: NS,
        inject: () => ({ controller, t }),
      }, Page));
    }

    return { inject, apply };
  },
});
