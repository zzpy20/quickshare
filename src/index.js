import PostalMime from 'postal-mime';

const STYLE = `
  :root { color-scheme: light dark; }
  *, *::before, *::after { box-sizing: border-box; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif;
    max-width: 640px;
    margin: 0 auto;
    padding: 40px 20px 80px;
    background: #fff;
    color: #1d1d1f;
    overflow-x: hidden;
  }
  @media (min-width: 900px) {
    body { max-width: 1000px; }
  }
  @media (prefers-color-scheme: dark) {
    body { background: #1c1c1e; color: #f5f5f7; }
    #drop { border-color: #48484a !important; background: #2c2c2e !important; }
    input[type=password], input[type=search], .meta-input { background: #2c2c2e; color: #f5f5f7; border-color: #48484a; }
    .row { background: #2c2c2e !important; }
    .row.batch { background: #1c2e42 !important; }
    .field-label { color: #f5f5f7; }
    .tag-chip, .file-tag { background: #2c2c2e !important; color: #f5f5f7 !important; }
  }
  h1 { font-size: 22px; font-weight: 600; margin-bottom: 4px; }
  p.sub { color: #86868b; margin-top: 0; font-size: 14px; }
  .site-nav { display: flex; gap: 24px; margin: 14px 0 0; }
  .nav-tab {
    color: #86868b; text-decoration: none; font-size: 15px; font-weight: 500;
    padding-bottom: 6px; border-bottom: 2px solid transparent;
  }
  .nav-tab:hover { color: #1d1d1f; }
  .nav-tab.active { color: #1d1d1f; font-weight: 700; border-bottom-color: #0071e3; }
  @media (prefers-color-scheme: dark) {
    .nav-tab:hover { color: #f5f5f7; }
    .nav-tab.active { color: #f5f5f7; }
  }
  #auth { display: flex; gap: 8px; margin: 20px 0; }
  #lockAuth { display: none; gap: 8px; margin: 10px 0; }
  #lockAuth.show { display: flex; }
  input[type=password], input[type=search], .meta-input {
    flex: 1; padding: 10px 12px; border-radius: 10px; border: 1px solid #d2d2d7;
    font-size: 14px; width: 100%;
  }
  textarea.meta-input { font-family: inherit; resize: vertical; min-height: 44px; }
  #pasteBox { min-height: 88px; max-height: 50vh; overflow-y: auto; cursor: text; }
  #pasteBox:empty:before { content: attr(data-placeholder); color: #86868b; }
  #searchRow { display: flex; flex-wrap: wrap; gap: 8px; margin: 20px 0 0; }
  #searchBox { flex: 1 1 220px; min-width: 0; }
  #periodFilter {
    padding: 10px 12px; border-radius: 10px; border: 1px solid #d2d2d7; background: #fff;
    color: #1d1d1f; font-size: 14px; font-family: inherit; cursor: pointer;
  }
  #periodFilter.active { border-color: #0071e3; color: #0071e3; font-weight: 600; }
  @media (prefers-color-scheme: dark) {
    #periodFilter { background: #2c2c2e; color: #f5f5f7; border-color: #48484a; }
    #periodFilter.active { border-color: #409cff; color: #409cff; }
  }
  .month-head { display: flex; align-items: baseline; gap: 8px; margin: 26px 0 10px; font-size: 17px; font-weight: 700; }
  .month-head:first-child { margin-top: 4px; }
  .month-head .count { font-size: 12px; font-weight: 500; color: #86868b; }
  .month-head::after { content: ''; flex: 1; height: 1px; background: #d2d2d7; align-self: center; }
  @media (prefers-color-scheme: dark) { .month-head::after { background: #38383a; } }
  button.all-time-btn { background: none; border: none; padding: 0; color: #0071e3; font-size: inherit; }
  button.all-time-btn:hover { background: none; text-decoration: underline; }
  .field-label { display: block; font-size: 13px; font-weight: 500; margin: 16px 0 6px; }
  #tagFilters { display: flex; flex-wrap: wrap; gap: 6px; margin: 14px 0 0; }
  .tag-chip {
    padding: 4px 12px; border-radius: 999px; background: #e8e8ed; color: #1d1d1f;
    font-size: 12px; cursor: pointer; border: none; font-weight: 500;
  }
  .tag-chip.active { background: #0071e3; color: #fff; }
  #statusFilters { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin: 8px 0 0; }
  .highlight-filter-chip.active { background: #ffd60a !important; color: #1d1d1f !important; }
  .archived-filter-chip.active { background: #5856d6 !important; color: #fff !important; font-weight: 700; }
  #archivedFilter::before, #lockedFilter::before { content: '|'; color: #86868b; margin-right: 8px; }
  .highlight-filter-chip, .archived-filter-chip, .locked-filter-chip { font-size: 14px; }
  .archive-toggle.active, button.archive-batch.active { background: #5856d6 !important; color: #fff !important; }
  .file-tag {
    padding: 2px 6px 2px 9px; border-radius: 999px; background: #e8e8ed; font-size: 11px;
    flex-shrink: 0; display: inline-flex; align-items: center; gap: 4px;
  }
  .file-tag button.tag-remove {
    background: none; border: none; padding: 0; margin: 0; color: inherit;
    font-size: 13px; line-height: 1; cursor: pointer; opacity: 0.55;
  }
  .file-tag button.tag-remove:hover { opacity: 1; background: none; }
  .group .caption { width: 100%; display: flex; align-items: center; gap: 4px 8px; flex-wrap: wrap; font-size: 13px; color: #515154; }
  .group .caption .caption-text { white-space: pre-line; overflow-wrap: anywhere; line-height: 1.45; }
  @media (prefers-color-scheme: dark) { .group .caption { color: #aeaeb2; } }
  button.caption-add-btn {
    background: none; border: none; padding: 0; color: #0071e3; font-size: 12px;
    font-weight: 500; cursor: pointer;
  }
  button.caption-add-btn:hover { background: none; text-decoration: underline; }
  a.caption-readmore { font-size: 12px; font-weight: 500; color: #0071e3; text-decoration: none; }
  a.caption-readmore:hover { text-decoration: underline; }
  .caption-hint { width: 100%; font-size: 11px; color: #86868b; }
  .caption-input {
    flex: 1; min-width: 140px; padding: 6px 10px; border-radius: 8px;
    border: 1px solid #d2d2d7; font-size: 12px; font-family: inherit;
  }
  textarea.caption-input { resize: vertical; min-height: 40px; }
  .tag-add-slot { display: inline-flex; align-items: center; gap: 4px; }
  .tag-add-slot input.tag-add-input { flex: none; width: 100px; min-width: 0; }
  .field-wrap, .tag-add-wrap { display: inline-block; }
  .field-wrap { display: block; }
  .tag-suggest {
    position: fixed; background: #fff;
    border: 1px solid #d2d2d7; border-radius: 8px; box-shadow: 0 4px 14px rgba(0,0,0,0.14);
    max-height: 180px; overflow-y: auto; z-index: 1500; min-width: 140px;
  }
  .tag-suggest div { padding: 6px 10px; font-size: 13px; cursor: pointer; white-space: nowrap; }
  .tag-suggest div:hover, .tag-suggest div.active { background: #0071e3; color: #fff; }
  @media (prefers-color-scheme: dark) {
    .caption-input { background: #2c2c2e; color: #f5f5f7; border-color: #48484a; }
    .tag-suggest { background: #2c2c2e; border-color: #48484a; }
  }
  button {
    padding: 10px 16px; border-radius: 10px; border: none; background: #0071e3;
    color: #fff; font-size: 14px; font-weight: 500; cursor: pointer;
  }
  button:hover { background: #0077ed; }
  button.secondary { background: #e8e8ed; color: #1d1d1f; }
  button.secondary:hover, .tag-chip:hover, .type-chip:hover { background: #dcdce1; }
  .tag-chip.active:hover, .type-chip.active:hover { background: #0077ed; }
  .file-row button.del { color: #d70015; }
  .file-row button.del:hover { background: #ffe5e7; }
  a.action-btn {
    display: inline-flex; align-items: center; padding: 10px 16px; border-radius: 10px;
    background: #e8e8ed; color: #1d1d1f; font-size: 14px; font-weight: 500; text-decoration: none;
  }
  a.action-btn:hover { background: #dcdce1; }
  a.action-btn.small { padding: 5px 10px; font-size: 12px; }
  .switch-label { font-size: 13px; font-weight: 500; margin: 20px 0 6px; }
  #uploadTabs { display: flex; max-width: 420px; padding: 3px; border-radius: 11px; background: #e8e8ed; }
  .upload-tab {
    flex: 1; padding: 8px 6px; border-radius: 8px; background: none; color: #515154;
    font-size: 14px; cursor: pointer; border: none; font-weight: 500; white-space: nowrap;
  }
  .upload-tab:hover { background: rgba(0,0,0,0.05); }
  .upload-tab.active { background: #fff; color: #1d1d1f; font-weight: 600; box-shadow: 0 1px 3px rgba(0,0,0,0.18); }
  @media (prefers-color-scheme: dark) {
    #uploadTabs { background: #3a3a3c; }
    .upload-tab { color: #aeaeb2; }
    .upload-tab:hover { background: rgba(255,255,255,0.06); }
    .upload-tab.active { background: #636366; color: #fff; }
  }
  #captionNote { font-size: 13px; line-height: 1.4; color: #b25000; overflow-wrap: anywhere; }
  #captionNote:not(:empty) { margin-top: 6px; }
  #captionInput.over { border-color: #ff9500; }
  @media (prefers-color-scheme: dark) { #captionNote { color: #ffb340; } }
  #uploadFilesBtn.idle { opacity: 0.4; cursor: default; }
  .tab-panel { display: none; margin-top: 16px; }
  .tab-panel.active { display: block; }
  #drop {
    border: 2px dashed #d2d2d7; border-radius: 16px; padding: 72px 20px;
    text-align: center; color: #86868b; cursor: pointer; transition: border-color .15s;
    font-size: 17px;
  }
  #drop.hover { border-color: #0071e3; color: #0071e3; }
  #fileInput { display: none; }
  #stagedList { margin-top: 14px; display: flex; flex-direction: column; gap: 10px; }
  #list { margin-top: 24px; display: flex; flex-direction: column; gap: 10px; }
  .row {
    display: flex; align-items: center; gap: 12px; row-gap: 10px; flex-wrap: wrap;
    background: #f5f5f7; border-radius: 10px; padding: 14px 16px; font-size: 13px;
  }
  .row.batch { background: #eaf3ff; font-weight: 600; }
  .row .copy-btn { padding: 16px 32px; font-size: 17px; font-weight: 700; border-radius: 12px; }
  .row .name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .row .status { color: #86868b; flex-shrink: 0; }
  .row a { color: #0071e3; text-decoration: none; flex-shrink: 0; }
  .row.error .status { color: #ff3b30; }
  .row .remove-staged {
    background: none; border: none; color: #86868b; font-size: 18px; line-height: 1;
    cursor: pointer; padding: 0 4px; flex-shrink: 0;
  }
  .row .remove-staged:hover { color: #ff3b30; }
  #banner { display: none; margin-bottom: 16px; padding: 10px 14px; border-radius: 10px; font-size: 13px; }
  #banner.error { display: block; background: #ffebe9; color: #cf222e; }
  #toast {
    position: fixed;
    left: 50%;
    bottom: 28px;
    transform: translateX(-50%) translateY(16px);
    background: #1a7f37;
    color: #fff;
    padding: 12px 20px;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 500;
    box-shadow: 0 6px 20px rgba(0,0,0,0.25);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s ease, transform 0.2s ease;
    z-index: 1000;
    max-width: calc(100vw - 40px);
    text-align: center;
  }
  #toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
  img.preview { max-width: 100%; border-radius: 10px; display: block; margin-bottom: 6px; }
  #toolbar {
    display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin: 20px 0;
    position: sticky; top: 0; z-index: 100; background: #fff;
    padding: 10px 0; box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  }
  @media (prefers-color-scheme: dark) { #toolbar { background: #1c1c1e; box-shadow: 0 2px 8px rgba(0,0,0,0.4); } }
  #toolbar label { display: flex; align-items: center; gap: 6px; font-size: 13px; }
  #bulkDelete { margin-left: auto; background: #ff3b30; }
  button.delete-batch { background: #ff3b30; color: #fff; }
  button.delete-batch:hover { background: #ff2d1f; }
  .t-image { --accent: #248a3d; }
  .t-link { --accent: #0071e3; }
  .t-pdf { --accent: #d70015; }
  .t-video { --accent: #8944ab; }
  .t-audio { --accent: #d30f45; }
  .t-document { --accent: #b25000; }
  .t-archive { --accent: #7f6545; }
  .t-other { --accent: #6e6e73; }
  .t-batch { --accent: #4f46e5; }
  .group {
    border: 1px solid #e5e5ea; border-left: 4px solid var(--accent, #e5e5ea); border-radius: 12px;
    padding: 12px 14px; margin-bottom: 14px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  }
  @media (prefers-color-scheme: dark) {
    .group { border-color: #38383a; border-left-color: var(--accent, #38383a); }
    .file-row { border-top-color: #2c2c2e !important; }
  }
  .type-badge {
    padding: 3px 10px; border-radius: 999px; font-weight: 600; color: var(--accent);
    background: color-mix(in srgb, var(--accent) 12%, transparent);
  }
  @media (prefers-color-scheme: dark) {
    .type-badge { color: color-mix(in srgb, var(--accent) 45%, #fff); background: color-mix(in srgb, var(--accent) 35%, transparent); }
  }
  .batch-heading {
    margin: -12px -14px 10px; padding: 12px 14px;
    background: color-mix(in srgb, var(--accent) 7%, transparent);
  }
  @media (prefers-color-scheme: dark) { .batch-heading { background: color-mix(in srgb, var(--accent) 22%, transparent); } }
  .entry-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
  .entry-title { font-size: 16px; font-weight: 600; line-height: 1.35; overflow-wrap: anywhere; }
  .batch-heading .entry-title { font-size: 18px; margin-bottom: 3px; }
  .entry-title.fallback { font-weight: 500; }
  .entry-sub { font-size: 12px; color: #86868b; overflow-wrap: anywhere; }
  .entry-sub a { color: #0071e3; }
  .group-head { display: flex; align-items: center; gap: 10px; row-gap: 6px; flex-wrap: wrap; margin-bottom: 8px; font-size: 12px; color: #86868b; }
  .group-head a { color: #0071e3; }
  .entry-id { font-family: ui-monospace, monospace; color: #1d1d1f; font-weight: 600; }
  @media (prefers-color-scheme: dark) { .entry-id { color: #f5f5f7; } }
  .file-row { padding: 8px 0; font-size: 13px; border-top: 1px solid #f0f0f2; }
  .file-row:first-of-type { border-top: none; }
  .file-row-top { display: flex; align-items: center; gap: 10px; }
  .file-row-top input { flex-shrink: 0; }
  .highlight-star {
    margin-left: 10px; flex-shrink: 0; background: none; border: none; padding: 0;
    width: 22px; font-size: 20px; line-height: 1; color: #c7c7cc; cursor: pointer;
  }
  .highlight-star:hover { background: none; color: #ffd60a; }
  .highlight-star.active { color: #ffd60a; }
  .name-marker { background: #ffd60a; color: #1d1d1f; font-weight: 700; padding: 1px 6px; border-radius: 5px; }
  .thumb { width: 44px; height: 44px; border-radius: 8px; object-fit: cover; flex-shrink: 0; cursor: zoom-in; background: #f5f5f7; }
  @media (min-width: 900px) { .thumb { width: 72px; height: 72px; border-radius: 10px; } }
  @media (prefers-color-scheme: dark) { .thumb { background: #2c2c2e; } }
  #lightbox {
    display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.85);
    align-items: center; justify-content: center; z-index: 2000; cursor: zoom-out; padding: 24px;
  }
  #lightbox.open { display: flex; }
  #lightboxContent {
    display: flex; flex-direction: column; align-items: center; gap: 12px;
    max-width: 100%; max-height: 100%; cursor: default;
  }
  #lightboxMedia img, #lightboxMedia video { max-width: 100%; max-height: 74vh; border-radius: 10px; display: block; }
  #lightboxMedia iframe { width: min(90vw, 900px); height: 74vh; border: none; border-radius: 10px; display: block; background: #fff; }
  #lightboxMedia audio { width: min(90vw, 480px); display: block; }
  #lightboxMedia pre {
    width: min(90vw, 800px); max-height: 74vh; overflow: auto; text-align: left; box-sizing: border-box;
    background: rgba(28,28,30,0.85); color: #fff; padding: 16px; border-radius: 10px;
    font-family: ui-monospace, monospace; font-size: 13px; white-space: pre-wrap; word-break: break-word; margin: 0;
  }
  #lightboxMedia .lightbox-loading { color: #fff; opacity: 0.7; font-size: 14px; padding: 40px; }
  .thumb.type-tile-thumb { display: flex; align-items: center; justify-content: center; font-size: 20px; }
  @media (min-width: 900px) { .thumb.type-tile-thumb { font-size: 28px; } }
  .file-row .thumb.type-tile-thumb { background: color-mix(in srgb, var(--accent) 14%, transparent); }
  #lightboxInfo {
    background: rgba(28,28,30,0.85); color: #fff; border-radius: 10px;
    padding: 10px 16px; max-width: 90vw; text-align: center; font-size: 13px; cursor: text;
  }
  #lightboxName { font-weight: 600; word-break: break-all; user-select: text; }
  #lightboxCaption { font-style: italic; opacity: 0.85; margin-top: 4px; user-select: text; white-space: pre-line; }
  #lightboxDate { opacity: 0.6; font-size: 12px; margin-top: 4px; }
  #lightboxCopyName { margin-top: 8px; }
  #confirmOverlay {
    display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.45);
    align-items: center; justify-content: center; z-index: 3000; padding: 20px;
  }
  #confirmOverlay.open { display: flex; }
  #confirmBox {
    background: #fff; color: #1d1d1f; border-radius: 14px; padding: 20px 22px;
    max-width: 380px; width: 100%; box-shadow: 0 10px 40px rgba(0,0,0,0.28);
  }
  @media (prefers-color-scheme: dark) { #confirmBox { background: #2c2c2e; color: #f5f5f7; } }
  #confirmMessage { font-size: 14px; line-height: 1.5; margin: 0 0 18px; }
  #confirmActions { display: flex; justify-content: flex-end; gap: 8px; }
  #tagMgrOverlay {
    display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.45);
    align-items: center; justify-content: center; z-index: 3000; padding: 20px;
  }
  #tagMgrOverlay.open { display: flex; }
  #tagMgrBox {
    background: #fff; color: #1d1d1f; border-radius: 14px; padding: 18px 20px;
    max-width: 420px; width: 100%; max-height: 70vh; display: flex; flex-direction: column;
    box-shadow: 0 10px 40px rgba(0,0,0,0.28);
  }
  @media (prefers-color-scheme: dark) { #tagMgrBox { background: #2c2c2e; color: #f5f5f7; } }
  #tagMgrHead { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
  #tagMgrList { overflow-y: auto; }
  .tag-mgr-row { display: flex; align-items: center; gap: 8px; padding: 6px 0; }
  .tag-mgr-name { flex: 1; font-size: 14px; }
  .tag-mgr-input {
    flex: 1; padding: 5px 8px; border-radius: 8px; border: 1px solid #d1d1d6; font-size: 14px;
  }
  @media (prefers-color-scheme: dark) { .tag-mgr-input { background: #1c1c1e; color: #f5f5f7; border-color: #48484a; } }
  #confirmOk { background: #ff3b30; }
  #confirmOk:hover { background: #ff2d1f; }
  #previewOverlay {
    display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.6);
    align-items: center; justify-content: center; z-index: 3000; padding: 20px;
  }
  #previewOverlay.open { display: flex; }
  #previewBox {
    background: #fff; border-radius: 14px; box-shadow: 0 10px 40px rgba(0,0,0,0.4);
    width: 100%; max-width: 1000px; height: 85vh; display: flex; flex-direction: column; overflow: hidden;
  }
  @media (prefers-color-scheme: dark) { #previewBox { background: #2c2c2e; } }
  #previewHead {
    display: flex; align-items: center; justify-content: flex-end; gap: 8px;
    padding: 10px 12px; border-bottom: 1px solid #e5e5ea;
  }
  @media (prefers-color-scheme: dark) { #previewHead { border-bottom-color: #38383a; } }
  #previewFrame { flex: 1; width: 100%; border: none; background: #fff; }
  #editOverlay {
    display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.6);
    align-items: center; justify-content: center; z-index: 3000; padding: 20px;
  }
  #editOverlay.open { display: flex; }
  #editBox {
    background: #fff; color: #1d1d1f; border-radius: 14px; box-shadow: 0 10px 40px rgba(0,0,0,0.4);
    width: 100%; max-width: 800px; height: 85vh; display: flex; flex-direction: column; overflow: hidden;
  }
  @media (prefers-color-scheme: dark) { #editBox { background: #2c2c2e; color: #f5f5f7; } }
  #editHead {
    display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
    padding: 10px 12px; border-bottom: 1px solid #e5e5ea;
  }
  @media (prefers-color-scheme: dark) { #editHead { border-bottom-color: #38383a; } }
  #editToolbar { display: flex; gap: 6px; }
  #editToolbar button { min-width: 32px; }
  #editHeadActions { display: flex; gap: 8px; }
  #editLinkRow {
    display: none; align-items: center; gap: 8px; padding: 8px 12px;
    border-bottom: 1px solid #e5e5ea;
  }
  @media (prefers-color-scheme: dark) { #editLinkRow { border-bottom-color: #38383a; } }
  #editLinkRow.open { display: flex; }
  #editLinkInput {
    flex: 1; padding: 6px 10px; border-radius: 8px; border: 1px solid #d1d1d6; font-size: 13px;
  }
  @media (prefers-color-scheme: dark) { #editLinkInput { background: #1c1c1e; color: #f5f5f7; border-color: #48484a; } }
  #editArea {
    flex: 1; width: 100%; overflow: auto; padding: 16px 20px; background: #fff; color: #1d1d1f;
    outline: none; font-family: -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.5;
  }
  @media (prefers-color-scheme: dark) { #editArea { background: #1c1c1e; color: #f5f5f7; } }
  #editArea img { max-width: 100%; height: auto; }
  .lightbox-nav {
    position: fixed; top: 50%; transform: translateY(-50%);
    width: 44px; height: 44px; border-radius: 50%; background: rgba(255,255,255,0.15);
    color: #fff; border: none; font-size: 22px; line-height: 1; cursor: pointer; z-index: 2001;
    display: flex; align-items: center; justify-content: center; padding: 0;
  }
  .lightbox-nav:hover { background: rgba(255,255,255,0.28); }
  .lightbox-nav:disabled { opacity: 0.2; cursor: default; }
  .lightbox-nav:disabled:hover { background: rgba(255,255,255,0.15); }
  #lightboxPrev { left: 16px; }
  #lightboxNext { right: 16px; }
  @media (max-width: 600px) {
    .lightbox-nav { width: 36px; height: 36px; font-size: 18px; }
    #lightboxPrev { left: 6px; }
    #lightboxNext { right: 6px; }
  }
  #siteFooter {
    margin: 48px 0 24px; padding-top: 20px; border-top: 1px solid #d2d2d7;
    color: #86868b; font-size: 12px; line-height: 1.6; max-width: 640px;
  }
  #siteFooter p { margin: 0 0 6px; }
  #siteFooter a { color: #86868b; }
  #siteFooter strong { color: #1d1d1f; }
  @media (prefers-color-scheme: dark) {
    #siteFooter { border-top-color: #38383a; }
    #siteFooter strong { color: #f5f5f7; }
  }
  .file-row-actions { display: flex; align-items: center; gap: 8px; row-gap: 6px; flex-wrap: wrap; margin-top: 6px; padding-left: 26px; }
  .file-row .meta { color: #86868b; font-size: 12px; flex-shrink: 0; }
  .file-row .meta.expiring { color: #ff9500; font-weight: 600; }
  button.small { padding: 5px 10px; font-size: 12px; }
  #pagination { display: flex; align-items: center; justify-content: center; gap: 14px; margin: 20px 0; font-size: 13px; }
  #pagination button:disabled { opacity: 0.4; cursor: default; }
  .fab {
    position: fixed; right: 20px; bottom: calc(20px + env(safe-area-inset-bottom));
    width: 56px; height: 56px; border-radius: 50%; background: #0071e3; color: #fff;
    display: flex; align-items: center; justify-content: center; font-size: 30px;
    font-weight: 300; line-height: 1; text-decoration: none;
    box-shadow: 0 4px 14px rgba(0,0,0,0.28); z-index: 1000;
  }
  .fab:hover { background: #0077ed; }
  .fab-top {
    bottom: calc(88px + env(safe-area-inset-bottom));
    background: #e8e8ed; color: #1d1d1f; font-size: 22px; font-weight: 600;
    border: none; cursor: pointer;
    opacity: 0; pointer-events: none; transition: opacity 0.2s;
  }
  .fab-top.visible { opacity: 1; pointer-events: auto; }
  .fab-top:hover { background: #dcdce1; }
  @media (prefers-color-scheme: dark) {
    .fab-top { background: #3a3a3c; color: #f5f5f7; }
    .fab-top:hover { background: #48484a; }
  }
  #quickAddOverlay {
    display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.45);
    align-items: flex-end; justify-content: center; z-index: 2500;
  }
  #quickAddOverlay.open { display: flex; }
  @media (min-width: 700px) { #quickAddOverlay { align-items: center; padding: 20px; } }
  #quickAddBox {
    background: #fff; color: #1d1d1f; border-radius: 16px 16px 0 0;
    padding: 20px 20px calc(20px + env(safe-area-inset-bottom));
    max-width: 480px; width: 100%; max-height: 86vh; overflow-y: auto;
    box-shadow: 0 -4px 30px rgba(0,0,0,0.25);
  }
  @media (min-width: 700px) { #quickAddBox { border-radius: 16px; box-shadow: 0 10px 40px rgba(0,0,0,0.28); } }
  @media (prefers-color-scheme: dark) { #quickAddBox { background: #2c2c2e; color: #f5f5f7; } }
  .quick-add-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px; }
  .quick-add-head h2 { font-size: 17px; margin: 0; }
  #qaMsg { display: none; margin: 14px 0 0; font-size: 13px; }
  #qaMsg.error { display: block; color: #cf222e; }

  body.gallery-page { padding-right: 56px; }
  @media (min-width: 900px) { body.gallery-page { padding-right: 64px; } }
  #typeFilters { display: flex; flex-wrap: wrap; gap: 6px; margin: 16px 0 20px; }
  .type-chip {
    padding: 6px 14px; border-radius: 999px; background: #e8e8ed; color: #1d1d1f;
    font-size: 13px; cursor: pointer; border: none; font-weight: 500;
  }
  .type-chip.active { background: #0071e3; color: #fff; }
  .gallery-day { scroll-margin-top: 8px; }
  .gallery-day-header {
    position: sticky; top: 0; background: #fff; z-index: 10;
    font-size: 14px; font-weight: 600; padding: 10px 0; color: #1d1d1f;
  }
  @media (prefers-color-scheme: dark) { .gallery-day-header { background: #1c1c1e; color: #f5f5f7; } }
  .gallery-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(84px, 1fr)); gap: 4px;
    margin-bottom: 20px;
  }
  @media (min-width: 900px) { .gallery-grid { grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 6px; } }
  #galleryMain.large .gallery-grid { grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 6px; }
  @media (min-width: 900px) { #galleryMain.large .gallery-grid { grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 8px; } }
  .size-toggle { display: flex; gap: 6px; margin: -10px 0 20px; }
  .gallery-cell {
    position: relative; aspect-ratio: 1; border-radius: 6px; overflow: hidden;
    background: #f5f5f7; display: block; text-decoration: none;
  }
  @media (prefers-color-scheme: dark) { .gallery-cell { background: #2c2c2e; } }
  .gallery-cell img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .gallery-cell .type-tile {
    width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center;
    justify-content: center; gap: 4px;
  }
  .gallery-cell .type-tile .emoji { font-size: 28px; }
  .gallery-cell .type-tile .ext { font-size: 10px; font-weight: 700; text-transform: uppercase; color: #86868b; }
  .gallery-cell .cell-name {
    position: absolute; left: 0; right: 0; bottom: 0; padding: 4px 6px;
    font-size: 10px; color: #fff; background: linear-gradient(transparent, rgba(0,0,0,0.65));
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .scrubber {
    position: fixed; right: 0; top: 0; bottom: 0; width: 52px;
    display: flex; align-items: center; justify-content: center; z-index: 900;
  }
  .scrubber-track {
    position: relative; height: 72vh; width: 100%; touch-action: none; cursor: pointer;
  }
  .scrubber-tick {
    position: absolute; right: 20px; width: 4px; height: 4px; border-radius: 50%;
    background: #d2d2d7; transform: translateY(-50%);
  }
  @media (prefers-color-scheme: dark) { .scrubber-tick { background: #48484a; } }
  .scrubber-label {
    position: absolute; right: 28px; transform: translateY(-50%); font-size: 11px;
    color: #86868b; white-space: nowrap; pointer-events: none;
  }
  .scrubber-label.active { color: #0071e3; font-weight: 700; }
  .scrubber-thumb {
    position: absolute; right: 14px; width: 9px; height: 9px; border-radius: 50%;
    background: #0071e3; transform: translate(50%, -50%); pointer-events: none;
    box-shadow: 0 0 0 4px rgba(0,113,227,0.15);
  }
  #scrollSentinel { height: 1px; }
`;

const AUTH_BLOCK_HTML = `
  <div id="auth">
    <input type="password" id="token" placeholder="Upload password">
    <button id="saveToken">Save</button>
  </div>
`;

const SITE_FOOTER_HTML = `
  <footer id="siteFooter">
    <p><strong>quickshare</strong> — <a href="https://share.1000600.xyz">share.1000600.xyz</a></p>
    <p>A personal file/image upload tool: drop a file, get a link, share it — no account or login needed to view or download. Features drag-and-drop upload with instant shareable links, batch upload links, password-gated uploads, an admin panel for tagging, captioning, search and bulk delete, and a photo-gallery view with date scrubbing and type filters.</p>
  </footer>
`;

const AUTH_JS = `
const tokenInput = $('token'), authBox = $('auth');
tokenInput.value = localStorage.getItem('quickshare_token') || '';
function showAuth(forceOpen) {
  const hasToken = !!localStorage.getItem('quickshare_token');
  const open = forceOpen || !hasToken;
  authBox.style.display = open ? 'flex' : 'none';
  if (open) tokenInput.focus();
}
showAuth(false);
$('saveToken').onclick = () => {
  localStorage.setItem('quickshare_token', tokenInput.value);
  showBanner('Saved.', false);
  showAuth(false);
};
function authHeaders() { return { 'x-upload-token': localStorage.getItem('quickshare_token') || '' }; }
function copyToClipboard(btn, url) {
  navigator.clipboard.writeText(url);
  const orig = btn.textContent;
  btn.textContent = 'Copied!';
  setTimeout(() => (btn.textContent = orig), 1500);
}
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}
`;

const LIGHTBOX_JS = `
function fmtDate(iso) {
  return new Date(iso).toLocaleString();
}
function classifyPreviewKind(contentType) {
  const ct = (contentType || '').toLowerCase();
  if (ct.startsWith('image/')) return 'image';
  if (ct === 'application/pdf') return 'pdf';
  if (ct.startsWith('video/')) return 'video';
  if (ct.startsWith('audio/')) return 'audio';
  if (ct.startsWith('text/html')) return 'page';
  if (ct.startsWith('text/') || ['application/json', 'application/javascript', 'application/xml'].includes(ct)) return 'text';
  return null;
}
// Saved pages are served from this site, so sandbox them away from the page showing them
// and its stored password.
const OWN_PAGE_SANDBOX = 'allow-popups allow-popups-to-escape-sandbox';
let lightboxList = [];
let lightboxIndex = -1;
let lightboxToken = 0;
function closeLightbox() {
  lightbox.classList.remove('open');
  lightboxToken++;
  lightboxMedia.innerHTML = '';
}
function showLightboxAt(i) {
  if (i < 0 || i >= lightboxList.length) return;
  lightboxIndex = i;
  const f = lightboxList[i];
  const myToken = ++lightboxToken;
  const url = location.origin + f.url;
  const kind = classifyPreviewKind(f.contentType);
  if (kind === 'image') {
    lightboxMedia.innerHTML = '<img alt="" src="' + escapeHtml(url) + '">';
  } else if (kind === 'pdf') {
    lightboxMedia.innerHTML = '<iframe src="' + escapeHtml(url) + '"></iframe>';
  } else if (kind === 'page') {
    lightboxMedia.innerHTML = '<iframe sandbox="' + OWN_PAGE_SANDBOX + '" src="' + escapeHtml(url) + '"></iframe>';
  } else if (kind === 'video') {
    lightboxMedia.innerHTML = '<video src="' + escapeHtml(url) + '" controls></video>';
  } else if (kind === 'audio') {
    lightboxMedia.innerHTML = '<audio src="' + escapeHtml(url) + '" controls></audio>';
  } else if (kind === 'text') {
    lightboxMedia.innerHTML = '<div class="lightbox-loading">Loading preview…</div>';
    const TEXT_PREVIEW_LIMIT = 100000;
    fetch(url).then((r) => r.text()).then((text) => {
      if (myToken !== lightboxToken) return;
      const pre = document.createElement('pre');
      pre.textContent = text.length > TEXT_PREVIEW_LIMIT
        ? text.slice(0, TEXT_PREVIEW_LIMIT) + '\\n\\n… truncated, use "Open" to see the full file'
        : text;
      lightboxMedia.innerHTML = '';
      lightboxMedia.appendChild(pre);
    }).catch(() => {
      if (myToken === lightboxToken) lightboxMedia.innerHTML = '<div class="lightbox-loading">Preview failed to load.</div>';
    });
  } else {
    lightboxMedia.innerHTML = '';
  }
  $('lightboxName').textContent = f.name || '';
  const capEl = $('lightboxCaption');
  if (f.caption) {
    capEl.innerHTML = '';
    capEl.appendChild(document.createTextNode('📝 ' + f.caption));
    if (f.captionFull && f.captionUrl) {
      const more = document.createElement('a');
      more.href = location.origin + f.captionUrl;
      more.target = '_blank';
      more.rel = 'noopener';
      more.textContent = 'Read more';
      more.style.marginLeft = '6px';
      capEl.appendChild(more);
    }
    capEl.style.display = 'block';
  } else {
    capEl.style.display = 'none';
  }
  $('lightboxDate').textContent = f.uploaded ? fmtDate(f.uploaded) : '';
  $('lightboxPrev').disabled = i <= 0;
  $('lightboxNext').disabled = i >= lightboxList.length - 1;
}
function openLightbox(list, index) {
  lightboxList = list;
  showLightboxAt(index);
  lightbox.classList.add('open');
}
$('lightboxCopyName').onclick = (e) => copyToClipboard(e.target, $('lightboxName').textContent);
$('lightboxPrev').onclick = () => showLightboxAt(lightboxIndex - 1);
$('lightboxNext').onclick = () => showLightboxAt(lightboxIndex + 1);
lightbox.onclick = (e) => { if (e.target === lightbox) closeLightbox(); };
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showLightboxAt(lightboxIndex - 1);
  if (e.key === 'ArrowRight') showLightboxAt(lightboxIndex + 1);
});
`;

const TYPE_JS = `
const TYPE_DEFS = [
  { key: 'all', label: 'All' },
  { key: 'image', label: '📷 Photos & images' },
  { key: 'link', label: '🔗 Links' },
  { key: 'pdf', label: '📄 PDFs' },
  { key: 'video', label: '🎬 Videos' },
  { key: 'audio', label: '🎵 Audio' },
  { key: 'document', label: '📝 Documents' },
  { key: 'archive', label: '📦 Archives' },
  { key: 'other', label: '📁 Other' },
];
const TYPE_TILE = { link: '🔗', pdf: '📄', video: '🎬', audio: '🎵', document: '📝', archive: '📦', other: '📁' };

function classifyType(contentType) {
  const ct = (contentType || '').toLowerCase();
  if (ct === 'text/x-quickshare-link') return 'link';
  if (ct.startsWith('image/')) return 'image';
  if (ct === 'application/pdf') return 'pdf';
  if (ct.startsWith('video/')) return 'video';
  if (ct.startsWith('audio/')) return 'audio';
  if (ct.startsWith('text/') || ct.includes('word') || ct.includes('document') || ct === 'application/rtf' || ct.includes('opendocument')) return 'document';
  if (ct.includes('zip') || ct.includes('tar') || ct.includes('rar') || ct.includes('7z') || ct.includes('gzip')) return 'archive';
  return 'other';
}

function renderTypeChips(container, activeType, onSelect) {
  container.innerHTML = TYPE_DEFS.map((t) =>
    '<button type="button" class="type-chip' + (activeType === t.key ? ' active' : '') + '" data-type="' + t.key + '">' + t.label + '</button>'
  ).join('');
  container.querySelectorAll('.type-chip').forEach((btn) => {
    btn.onclick = () => onSelect(btn.dataset.type);
  });
}
`;

const TAG_AUTOCOMPLETE_JS = `
let __tagSuggestBox = null;
function getTagSuggestBox() {
  if (!__tagSuggestBox) {
    __tagSuggestBox = document.createElement('div');
    __tagSuggestBox.className = 'tag-suggest';
    __tagSuggestBox.style.display = 'none';
    document.body.appendChild(__tagSuggestBox);
  }
  return __tagSuggestBox;
}

function attachTagAutocomplete(input, getTags, opts) {
  const multi = !!(opts && opts.multi);
  let items = [];
  let activeIndex = -1;
  let blurTimer = null;

  function currentTerm() {
    if (!multi) return input.value.trim().toLowerCase();
    const parts = input.value.split(',');
    return parts[parts.length - 1].trim().toLowerCase();
  }
  function usedTags() {
    if (!multi) return [];
    return input.value.split(',').slice(0, -1).map((t) => t.trim().toLowerCase()).filter(Boolean);
  }
  function close() {
    const box = getTagSuggestBox();
    if (box.__owner === input) {
      box.style.display = 'none';
      box.__owner = null;
    }
    items = [];
    activeIndex = -1;
  }
  function positionBox(box) {
    const rect = input.getBoundingClientRect();
    box.style.top = (rect.bottom + 4) + 'px';
    box.style.left = rect.left + 'px';
    box.style.minWidth = Math.max(140, rect.width) + 'px';
  }
  function renderItems() {
    const box = getTagSuggestBox();
    box.__owner = input;
    positionBox(box);
    box.innerHTML = items.map((t, i) =>
      '<div class="' + (i === activeIndex ? 'active' : '') + '" data-i="' + i + '">' + escapeHtml(t) + '</div>'
    ).join('');
    box.querySelectorAll('div[data-i]').forEach((el) => {
      el.onmousedown = (e) => { e.preventDefault(); pick(items[Number(el.dataset.i)]); };
    });
    box.style.display = items.length ? 'block' : 'none';
  }
  function pick(tag) {
    if (multi) {
      const parts = input.value.split(',');
      parts[parts.length - 1] = (parts.length > 1 ? ' ' : '') + tag;
      input.value = parts.join(',').trim() + ', ';
    } else {
      input.value = tag;
    }
    close();
    input.focus();
  }
  function update() {
    const term = currentTerm();
    if (!term) { close(); return; }
    const exclude = new Set(usedTags());
    const matches = (getTags() || []).filter((t) =>
      t.toLowerCase().includes(term) && t.toLowerCase() !== term && !exclude.has(t.toLowerCase())
    );
    items = matches.slice(0, 8);
    activeIndex = -1;
    renderItems();
  }
  input.addEventListener('input', update);
  input.addEventListener('focus', () => {
    if (blurTimer) { clearTimeout(blurTimer); blurTimer = null; }
    update();
  });
  input.addEventListener('blur', () => { blurTimer = setTimeout(close, 150); });
  input.addEventListener('keydown', (e) => {
    if (!items.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); activeIndex = Math.min(activeIndex + 1, items.length - 1); renderItems(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); activeIndex = Math.max(activeIndex - 1, 0); renderItems(); }
    else if ((e.key === 'Enter' || e.key === 'Tab') && activeIndex >= 0) {
      e.preventDefault();
      e.stopImmediatePropagation();
      pick(items[activeIndex]);
    } else if (e.key === 'Escape') {
      close();
    }
  });
}
`;

function navTabs(current) {
  const tabs = [
    ['upload', '/', 'Upload'],
    ['admin', '/admin', 'Admin'],
    ['gallery', '/gallery', 'Gallery'],
  ];
  return '<nav class="site-nav">' + tabs.map(([key, href, label]) =>
    '<a href="' + href + '" class="nav-tab' + (key === current ? ' active' : '') + '">' + label + '</a>'
  ).join('') + '</nav>';
}

// The add form, shared by the upload page and the quick-add box.
const addFormHtml = (saveTextLabel) => `
  <div class="switch-label" id="uploadTabsLabel">What are you adding?</div>
  <div id="uploadTabs" role="group" aria-labelledby="uploadTabsLabel">
    <button type="button" class="upload-tab active" data-tab="files" aria-pressed="true">📁 Files</button>
    <button type="button" class="upload-tab" data-tab="links" aria-pressed="false">🔗 Links</button>
    <button type="button" class="upload-tab" data-tab="paste" aria-pressed="false">📝 Text</button>
  </div>

  <div class="tab-panel active" data-tab-content="files">
    <div id="drop">Drop files here, or click to choose</div>
    <input type="file" id="fileInput" multiple>
    <div id="stagedList"></div>
  </div>
  <div class="tab-panel" data-tab-content="links">
    <label class="field-label" for="linksInput">Links (one per line)</label>
    <textarea id="linksInput" class="meta-input" placeholder="https://example.com" rows="2"></textarea>
  </div>
  <div class="tab-panel" data-tab-content="paste">
    <label class="field-label" for="pasteBox">Paste formatted text</label>
    <div id="pasteBox" class="meta-input" contenteditable="true" data-placeholder="Paste formatted text here…"></div>
  </div>

  <label class="field-label" for="captionInput">Caption (optional)</label>
  <textarea id="captionInput" class="meta-input" placeholder="What is this for? The first line becomes the title." rows="3" aria-describedby="captionNote"></textarea>
  <div id="captionNote" role="status"></div>

  <label class="field-label" for="tagsInput">Tags (optional, comma separated)</label>
  <div class="field-wrap"><input type="text" id="tagsInput" class="meta-input" placeholder="e.g. tech, read-later"></div>

  <div class="tab-panel active" data-tab-content="files"><button type="button" id="uploadFilesBtn" class="idle" aria-disabled="true">Upload files</button></div>
  <div class="tab-panel" data-tab-content="links"><button type="button" id="shareLinkBtn">Create share link</button></div>
  <div class="tab-panel" data-tab-content="paste"><button type="button" id="savePasteBtn">${saveTextLabel}</button></div>
`;

const CAPTION_MAX_CHARS = 1000;
const CAPTION_MAX_BYTES = 1500; // stay well under R2's ~2KB total custom-metadata cap

const SWITCH_TAB_JS = `
const CAPTION_MAX_CHARS = ${CAPTION_MAX_CHARS}, CAPTION_MAX_BYTES = ${CAPTION_MAX_BYTES};
${clampCaption.toString()}

// Links keep a long caption in full; files and saved text only keep what fits.
function updateCaptionNote() {
  const text = captionInput.value.trim();
  const kept = clampCaption(text);
  const isLinks = document.querySelector('.upload-tab.active').dataset.tab === 'links';
  const over = !isLinks && kept !== text;
  $('captionNote').textContent = over
    ? '⚠️ Too long: only the first ' + kept.length + ' of ' + text.length + ' characters will be saved. It will be cut after “…' + kept.slice(-30).trim() + '”.'
    : '';
  captionInput.classList.toggle('over', over);
}
captionInput.addEventListener('input', updateCaptionNote);

function switchTab(tab) {
  document.querySelectorAll('.upload-tab').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === tab);
    b.setAttribute('aria-pressed', String(b.dataset.tab === tab));
  });
  document.querySelectorAll('[data-tab-content]').forEach((el) => el.classList.toggle('active', el.dataset.tabContent === tab));
  updateCaptionNote();
}
document.querySelectorAll('.upload-tab').forEach((b) => { b.onclick = () => switchTab(b.dataset.tab); });

function updateUploadBtn(n) {
  uploadFilesBtn.classList.toggle('idle', !n);
  uploadFilesBtn.setAttribute('aria-disabled', String(!n));
  uploadFilesBtn.textContent = n ? 'Upload ' + n + ' file' + (n === 1 ? '' : 's') : 'Upload files';
}
`;

const LINK_BTN_JS = `
function updateLinkBtn() {
  const n = extractUrls(linksInput.value).length;
  shareLinkBtn.textContent = n > 1 ? 'Create ' + n + ' share links' : 'Create share link';
}
linksInput.addEventListener('input', updateLinkBtn);
`;

const PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>quickshare</title>
<style>${STYLE}</style>
</head>
<body>
  <h1>quickshare</h1>
  <p class="sub">Drop files, get a link.</p>
  ${navTabs('upload')}

  <div id="banner"></div>
  <div id="toast"></div>

  ${AUTH_BLOCK_HTML}

  ${addFormHtml('Save &amp; get link')}

  <div id="list"></div>

  ${SITE_FOOTER_HTML}

<script>
const $ = (id) => document.getElementById(id);
const drop = $('drop'), fileInput = $('fileInput'), list = $('list'), banner = $('banner'), toast = $('toast');
const tagsInput = $('tagsInput'), captionInput = $('captionInput');
const linksInput = $('linksInput'), shareLinkBtn = $('shareLinkBtn');
const pasteBox = $('pasteBox'), savePasteBtn = $('savePasteBtn');
const stagedList = $('stagedList'), uploadFilesBtn = $('uploadFilesBtn');

function fmtSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1024 / 1024).toFixed(1) + ' MB';
}

${SWITCH_TAB_JS}

function showBanner(msg, isError) {
  banner.textContent = msg;
  banner.className = isError ? 'error' : '';
  banner.style.display = msg ? 'block' : 'none';
}

let toastTimer = null;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

function normalizeLinkUrl(raw) {
  let str = (raw || '').trim();
  if (!str) return null;
  if (!/^https?:\\/\\//i.test(str)) str = 'https://' + str;
  try {
    const u = new URL(str);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    return u.toString();
  } catch (e) {
    return null;
  }
}

function trimUrlPunctuation(raw) {
  let s = raw.replace(/[.,;:!?'"\\u201d\\u2019]+$/, '');
  while (/[)\\]}]$/.test(s)) {
    const close = s[s.length - 1];
    const open = close === ')' ? '(' : close === ']' ? '[' : '{';
    const closeCount = s.split(close).length - 1;
    const openCount = s.split(open).length - 1;
    if (closeCount > openCount) s = s.slice(0, -1);
    else break;
  }
  return s;
}

function extractUrlsFromLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return [];

  if (!/\\s/.test(trimmed)) {
    const looksLikeUrlStart = /^(https?:\\/\\/|www\\.)/i.test(trimmed) ||
      /^[^\\s/?#]+\\.[a-z]{2,}([/?#].*)?$/i.test(trimmed);
    if (looksLikeUrlStart) {
      const whole = normalizeLinkUrl(trimmed);
      if (whole) return [whole];
    }
  }

  const matches = line.match(/(https?:\\/\\/|www\\.)[^\\s<>"'\\u201c\\u201d\\u2018\\u2019]+/gi) || [];
  return matches.map(trimUrlPunctuation).map(normalizeLinkUrl).filter(Boolean);
}

function extractUrls(text) {
  const found = [];
  (text || '').split('\\n').forEach((line) => { found.push(...extractUrlsFromLine(line)); });
  return [...new Set(found)];
}

${AUTH_JS}
${TAG_AUTOCOMPLETE_JS}

let knownTags = [];
fetch('/admin/tags', { headers: authHeaders() })
  .then((r) => (r.ok ? r.json() : { tags: [] }))
  .then(({ tags }) => { knownTags = tags || []; })
  .catch(() => {});
attachTagAutocomplete(tagsInput, () => knownTags, { multi: true });

let stagedFiles = [];
function renderStagedList() {
  stagedList.innerHTML = stagedFiles.map((f, i) =>
    '<div class="row"><div class="name">' + escapeHtml(f.name) + '</div>' +
    '<div class="status">' + fmtSize(f.size) + '</div>' +
    '<button type="button" class="remove-staged" data-i="' + i + '" title="Remove">×</button></div>'
  ).join('');
  stagedList.querySelectorAll('.remove-staged').forEach((btn) => {
    btn.onclick = () => { stagedFiles.splice(Number(btn.dataset.i), 1); renderStagedList(); };
  });
  updateUploadBtn(stagedFiles.length);
}

function addFiles(fileList) {
  stagedFiles.push(...[...fileList]);
  renderStagedList();
}

drop.onclick = () => fileInput.click();
drop.ondragover = (e) => { e.preventDefault(); drop.classList.add('hover'); };
drop.ondragleave = () => drop.classList.remove('hover');
drop.ondrop = (e) => {
  e.preventDefault();
  drop.classList.remove('hover');
  addFiles(e.dataTransfer.files);
};
fileInput.onchange = () => { addFiles(fileInput.files); fileInput.value = ''; };

function renderUploadResults(rows, uploaded, batchUrl, batchLabel) {
  uploaded.forEach((u, i) => {
    const row = rows[i];
    const full = location.origin + u.url;
    row.className = 'row';
    row.innerHTML =
      '<div class="name">' + escapeHtml(u.name) + '</div>' +
      '<a href="' + escapeHtml(full) + '" target="_blank" class="action-btn">Open</a>' +
      '<button class="secondary copy-btn" data-url="' + escapeHtml(u.linkTarget || full) + '">Copy link</button>';
    row.querySelector('.copy-btn').onclick = (e) => copyToClipboard(e.target, e.target.dataset.url);
  });
  if (batchUrl) {
    const full = location.origin + batchUrl;
    const brow = document.createElement('div');
    brow.className = 'row batch';
    brow.innerHTML =
      '<div class="name">📦 these ' + uploaded.length + ' ' + (batchLabel || 'files') + ' together</div>' +
      '<a href="' + full + '" target="_blank" class="action-btn">Open</a>' +
      '<button class="secondary copy-btn" data-url="' + full + '">Copy link</button>';
    brow.querySelector('.copy-btn').onclick = (e) => copyToClipboard(e.target, e.target.dataset.url);
    list.prepend(brow);
  }
}

function uploadStagedFiles() {
  showBanner('', false);
  if (!stagedFiles.length) return;
  const arr = stagedFiles;

  const rows = arr.map((f) => {
    const row = document.createElement('div');
    row.className = 'row';
    row.innerHTML = '<div class="name">' + escapeHtml(f.name) + '</div><div class="status">Uploading…</div>';
    list.prepend(row);
    return row;
  });

  const fd = new FormData();
  arr.forEach((f) => fd.append('file', f, f.name));
  fd.append('tags', tagsInput.value);
  fd.append('caption', captionInput.value);

  uploadFilesBtn.disabled = true;
  fetch('/upload', {
    method: 'POST',
    headers: authHeaders(),
    body: fd,
  })
    .then(async (r) => {
      if (r.status === 401) { showAuth(true); throw new Error('Wrong password'); }
      if (!r.ok) throw new Error('Upload failed');
      return r.json();
    })
    .then(({ files: uploaded, batchUrl }) => {
      renderUploadResults(rows, uploaded, batchUrl, 'files');
      tagsInput.value = '';
      captionInput.value = ''; updateCaptionNote();
      stagedFiles = [];
      renderStagedList();
      showToast('✓ ' + uploaded.length + ' file' + (uploaded.length === 1 ? '' : 's') + ' uploaded');
    })
    .catch((err) => {
      rows.forEach((row) => {
        row.className = 'row error';
        row.innerHTML = row.innerHTML.replace(/<div class="status">.*<\\/div>/, '<div class="status">' + err.message + '</div>');
      });
    })
    .finally(() => { uploadFilesBtn.disabled = false; });
}
uploadFilesBtn.onclick = uploadStagedFiles;

function handleLinks() {
  showBanner('', false);
  const urls = extractUrls(linksInput.value);
  if (!urls.length) { showBanner('Enter at least one valid link.', true); return; }

  const rows = urls.map((u) => {
    const row = document.createElement('div');
    row.className = 'row';
    row.innerHTML = '<div class="name">' + escapeHtml(u) + '</div><div class="status">Sharing…</div>';
    list.prepend(row);
    return row;
  });

  const fd = new FormData();
  fd.append('links', urls.join('\\n'));
  fd.append('tags', tagsInput.value);
  fd.append('caption', captionInput.value);

  fetch('/upload', {
    method: 'POST',
    headers: authHeaders(),
    body: fd,
  })
    .then(async (r) => {
      if (r.status === 401) { showAuth(true); throw new Error('Wrong password'); }
      if (!r.ok) throw new Error('Failed to share link');
      return r.json();
    })
    .then(({ files: uploaded, batchUrl }) => {
      renderUploadResults(rows, uploaded, batchUrl, 'links');
      tagsInput.value = '';
      captionInput.value = ''; updateCaptionNote();
      linksInput.value = '';
      updateLinkBtn();
      showToast('✓ ' + uploaded.length + ' link' + (uploaded.length === 1 ? '' : 's') + ' saved');
    })
    .catch((err) => {
      rows.forEach((row) => {
        row.className = 'row error';
        row.innerHTML = row.innerHTML.replace(/<div class="status">.*<\\/div>/, '<div class="status">' + err.message + '</div>');
      });
    });
}
shareLinkBtn.onclick = handleLinks;
${LINK_BTN_JS}

function derivePasteTitle(container) {
  const heading = container.querySelector('h1, h2, h3, h4, h5, h6');
  let title = (heading ? heading.textContent : container.textContent) || '';
  title = title.trim().replace(/\\s+/g, ' ').slice(0, 60);
  return title || 'pasted content';
}

function slugifyFilename(title) {
  const slug = title
    .normalize('NFKD')
    .replace(/[\\u0300-\\u036f]/g, '')
    .replace(/[^A-Za-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase()
    .slice(0, 60);
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const stamp = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) +
    '-' + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds());
  return slug ? stamp + '-' + slug : stamp;
}

function wrapAsHtmlDocument(title, bodyHtml) {
  return '<!doctype html><html><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' + escapeHtml(title) + '</title>' +
    '<style>body{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",system-ui,sans-serif;max-width:700px;margin:40px auto;padding:0 20px;line-height:1.6;color:#1d1d1f;}' +
    '@media (min-width:900px){body{max-width:1000px;}}' +
    'img{max-width:100%;height:auto;}</style>' +
    '</head><body>' + bodyHtml + '</body></html>';
}

function handlePastedContent() {
  showBanner('', false);
  const rawHtml = pasteBox.innerHTML.trim();
  if (!rawHtml) { showBanner('Paste some formatted text first.', true); return; }

  const clean = document.createElement('div');
  clean.innerHTML = rawHtml;
  clean.querySelectorAll('img').forEach((img) => {
    if (!/^data:/i.test(img.getAttribute('src') || '')) img.remove();
  });

  const title = derivePasteTitle(clean);
  const doc = wrapAsHtmlDocument(title, clean.innerHTML);
  const blob = new Blob([doc], { type: 'text/html' });
  const filename = slugifyFilename(title) + '.html';

  const row = document.createElement('div');
  row.className = 'row';
  row.innerHTML = '<div class="name">' + escapeHtml(title) + '</div><div class="status">Saving…</div>';
  list.prepend(row);

  const fd = new FormData();
  fd.append('file', blob, filename);
  fd.append('tags', tagsInput.value);
  fd.append('caption', captionInput.value);

  fetch('/upload', {
    method: 'POST',
    headers: authHeaders(),
    body: fd,
  })
    .then(async (r) => {
      if (r.status === 401) { showAuth(true); throw new Error('Wrong password'); }
      if (!r.ok) throw new Error('Failed to save page');
      return r.json();
    })
    .then(({ files: uploaded, batchUrl }) => {
      renderUploadResults([row], uploaded, batchUrl, 'files');
      tagsInput.value = '';
      captionInput.value = ''; updateCaptionNote();
      pasteBox.innerHTML = '';
      showToast('✓ Text saved');
    })
    .catch((err) => {
      row.className = 'row error';
      row.innerHTML = row.innerHTML.replace(/<div class="status">.*<\\/div>/, '<div class="status">' + err.message + '</div>');
    });
}
savePasteBtn.onclick = handlePastedContent;
</script>
</body>
</html>`;

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function batchPage(id, manifest) {
  const urls = manifest.map((m) => '/f/' + id + '/' + encodeURIComponent(m.name));
  const items = manifest
    .map((m, i) => {
      const url = urls[i];
      const isLink = m.type === 'text/x-quickshare-link';
      const preview = m.type.startsWith('image/') ? '<img class="preview" src="' + url + '">' : '';
      const nameDisplay = (isLink ? '🔗 ' : '') + escapeHtml(m.name);
      return (
        '<div class="row" style="flex-direction:column;align-items:stretch;">' +
        preview +
        '<div style="display:flex;align-items:center;gap:10px;">' +
        '<div class="name">' + nameDisplay + '</div>' +
        '<a href="' + url + '" target="_blank" class="action-btn">Open</a>' +
        '</div></div>'
      );
    })
    .join('\n');
  const openAllBtn = manifest.length > 1
    ? '<button type="button" id="openAllBtn" class="secondary" style="margin-bottom:16px;">Open all (' + manifest.length + ')</button>'
    : '';

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>quickshare — ${manifest.length} files</title>
<style>${STYLE}</style>
</head>
<body>
  <h1>${manifest.length} shared files</h1>
  <p class="sub">Uploaded together via quickshare.</p>
  ${openAllBtn}
  <div id="list">${items}</div>
<script>
const openAllBtn = document.getElementById('openAllBtn');
if (openAllBtn) {
  const urls = ${JSON.stringify(urls)};
  openAllBtn.onclick = () => {
    urls.forEach((u) => window.open(u, '_blank'));
  };
}
</script>
</body>
</html>`;
}

const QUICK_ADD_HTML = `
  <button type="button" id="quickAddFab" class="fab" title="Quick add">+</button>

  <div id="quickAddOverlay">
    <div id="quickAddBox">
      <div class="quick-add-head">
        <h2>Quick add</h2>
        <button type="button" id="quickAddClose" class="secondary small" title="Close">✕</button>
      </div>

      <div id="qaMsg"></div>

      ${addFormHtml('Save text')}
    </div>
  </div>

  <div id="toast"></div>
`;

const QUICK_ADD_JS = `
const quickAddFab = $('quickAddFab'), quickAddOverlay = $('quickAddOverlay'), quickAddClose = $('quickAddClose');
const qaMsgEl = $('qaMsg');
const drop = $('drop'), fileInput = $('fileInput'), stagedList = $('stagedList'), uploadFilesBtn = $('uploadFilesBtn');
const tagsInput = $('tagsInput'), captionInput = $('captionInput');
const linksInput = $('linksInput'), shareLinkBtn = $('shareLinkBtn');
const pasteBox = $('pasteBox'), savePasteBtn = $('savePasteBtn');
const toast = $('toast');

function qaSetMsg(msg, isError) {
  qaMsgEl.textContent = msg;
  qaMsgEl.className = isError ? 'error' : '';
}

let qaToastTimer = null;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(qaToastTimer);
  qaToastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

function openQuickAdd() {
  qaSetMsg('', false);
  quickAddOverlay.classList.add('open');
}
function closeQuickAdd() {
  quickAddOverlay.classList.remove('open');
}
quickAddFab.onclick = openQuickAdd;
quickAddClose.onclick = closeQuickAdd;
quickAddOverlay.onclick = (e) => { if (e.target === quickAddOverlay) closeQuickAdd(); };
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && quickAddOverlay.classList.contains('open')) closeQuickAdd();
});

function fmtSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1024 / 1024).toFixed(1) + ' MB';
}

${SWITCH_TAB_JS}

function normalizeLinkUrl(raw) {
  let str = (raw || '').trim();
  if (!str) return null;
  if (!/^https?:\\/\\//i.test(str)) str = 'https://' + str;
  try {
    const u = new URL(str);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    return u.toString();
  } catch (e) {
    return null;
  }
}

function trimUrlPunctuation(raw) {
  let s = raw.replace(/[.,;:!?'"\\u201d\\u2019]+$/, '');
  while (/[)\\]}]$/.test(s)) {
    const close = s[s.length - 1];
    const open = close === ')' ? '(' : close === ']' ? '[' : '{';
    const closeCount = s.split(close).length - 1;
    const openCount = s.split(open).length - 1;
    if (closeCount > openCount) s = s.slice(0, -1);
    else break;
  }
  return s;
}

function extractUrlsFromLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return [];

  if (!/\\s/.test(trimmed)) {
    const looksLikeUrlStart = /^(https?:\\/\\/|www\\.)/i.test(trimmed) ||
      /^[^\\s/?#]+\\.[a-z]{2,}([/?#].*)?$/i.test(trimmed);
    if (looksLikeUrlStart) {
      const whole = normalizeLinkUrl(trimmed);
      if (whole) return [whole];
    }
  }

  const matches = line.match(/(https?:\\/\\/|www\\.)[^\\s<>"'\\u201c\\u201d\\u2018\\u2019]+/gi) || [];
  return matches.map(trimUrlPunctuation).map(normalizeLinkUrl).filter(Boolean);
}

function extractUrls(text) {
  const found = [];
  (text || '').split('\\n').forEach((line) => { found.push(...extractUrlsFromLine(line)); });
  return [...new Set(found)];
}

let qaStagedFiles = [];
function renderStagedList() {
  stagedList.innerHTML = qaStagedFiles.map((f, i) =>
    '<div class="row"><div class="name">' + escapeHtml(f.name) + '</div>' +
    '<div class="status">' + fmtSize(f.size) + '</div>' +
    '<button type="button" class="remove-staged" data-i="' + i + '" title="Remove">×</button></div>'
  ).join('');
  stagedList.querySelectorAll('.remove-staged').forEach((btn) => {
    btn.onclick = () => { qaStagedFiles.splice(Number(btn.dataset.i), 1); renderStagedList(); };
  });
  updateUploadBtn(qaStagedFiles.length);
}

function addFiles(fileList) {
  qaStagedFiles.push(...[...fileList]);
  renderStagedList();
}

drop.onclick = () => fileInput.click();
drop.ondragover = (e) => { e.preventDefault(); drop.classList.add('hover'); };
drop.ondragleave = () => drop.classList.remove('hover');
drop.ondrop = (e) => {
  e.preventDefault();
  drop.classList.remove('hover');
  addFiles(e.dataTransfer.files);
};
fileInput.onchange = () => { addFiles(fileInput.files); fileInput.value = ''; };

function quickAddDone(count, label) {
  tagsInput.value = '';
  captionInput.value = ''; updateCaptionNote();
  closeQuickAdd();
  showToast('✓ ' + count + ' ' + label + (count === 1 ? '' : 's') + ' added');
  load();
}

function uploadStagedFiles() {
  qaSetMsg('', false);
  if (!qaStagedFiles.length) return;
  const arr = qaStagedFiles;

  const fd = new FormData();
  arr.forEach((f) => fd.append('file', f, f.name));
  fd.append('tags', tagsInput.value);
  fd.append('caption', captionInput.value);

  uploadFilesBtn.disabled = true;
  fetch('/upload', {
    method: 'POST',
    headers: authHeaders(),
    body: fd,
  })
    .then(async (r) => {
      if (r.status === 401) { showAuth(true); throw new Error('Wrong password'); }
      if (!r.ok) throw new Error('Upload failed');
      return r.json();
    })
    .then(({ files: uploaded }) => {
      qaStagedFiles = [];
      renderStagedList();
      quickAddDone(uploaded.length, 'file');
    })
    .catch((err) => qaSetMsg(err.message, true))
    .finally(() => { uploadFilesBtn.disabled = false; });
}
uploadFilesBtn.onclick = uploadStagedFiles;

function handleLinks() {
  qaSetMsg('', false);
  const urls = extractUrls(linksInput.value);
  if (!urls.length) { qaSetMsg('Enter at least one valid link.', true); return; }

  const fd = new FormData();
  fd.append('links', urls.join('\\n'));
  fd.append('tags', tagsInput.value);
  fd.append('caption', captionInput.value);

  fetch('/upload', {
    method: 'POST',
    headers: authHeaders(),
    body: fd,
  })
    .then(async (r) => {
      if (r.status === 401) { showAuth(true); throw new Error('Wrong password'); }
      if (!r.ok) throw new Error('Failed to share link');
      return r.json();
    })
    .then(({ files: uploaded }) => {
      linksInput.value = '';
      updateLinkBtn();
      quickAddDone(uploaded.length, 'link');
    })
    .catch((err) => qaSetMsg(err.message, true));
}
shareLinkBtn.onclick = handleLinks;
${LINK_BTN_JS}

function derivePasteTitle(container) {
  const heading = container.querySelector('h1, h2, h3, h4, h5, h6');
  let title = (heading ? heading.textContent : container.textContent) || '';
  title = title.trim().replace(/\\s+/g, ' ').slice(0, 60);
  return title || 'pasted content';
}

function slugifyFilename(title) {
  const slug = title
    .normalize('NFKD')
    .replace(/[\\u0300-\\u036f]/g, '')
    .replace(/[^A-Za-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase()
    .slice(0, 60);
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const stamp = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) +
    '-' + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds());
  return slug ? stamp + '-' + slug : stamp;
}

function wrapAsHtmlDocument(title, bodyHtml) {
  return '<!doctype html><html><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' + escapeHtml(title) + '</title>' +
    '<style>body{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",system-ui,sans-serif;max-width:700px;margin:40px auto;padding:0 20px;line-height:1.6;color:#1d1d1f;}' +
    '@media (min-width:900px){body{max-width:1000px;}}' +
    'img{max-width:100%;height:auto;}</style>' +
    '</head><body>' + bodyHtml + '</body></html>';
}

function handlePastedContent() {
  qaSetMsg('', false);
  const rawHtml = pasteBox.innerHTML.trim();
  if (!rawHtml) { qaSetMsg('Paste some formatted text first.', true); return; }

  const clean = document.createElement('div');
  clean.innerHTML = rawHtml;
  clean.querySelectorAll('img').forEach((img) => {
    if (!/^data:/i.test(img.getAttribute('src') || '')) img.remove();
  });

  const title = derivePasteTitle(clean);
  const doc = wrapAsHtmlDocument(title, clean.innerHTML);
  const blob = new Blob([doc], { type: 'text/html' });
  const filename = slugifyFilename(title) + '.html';

  const fd = new FormData();
  fd.append('file', blob, filename);
  fd.append('tags', tagsInput.value);
  fd.append('caption', captionInput.value);

  fetch('/upload', {
    method: 'POST',
    headers: authHeaders(),
    body: fd,
  })
    .then(async (r) => {
      if (r.status === 401) { showAuth(true); throw new Error('Wrong password'); }
      if (!r.ok) throw new Error('Failed to save page');
      return r.json();
    })
    .then(() => {
      pasteBox.innerHTML = '';
      quickAddDone(1, 'page');
    })
    .catch((err) => qaSetMsg(err.message, true));
}
savePasteBtn.onclick = handlePastedContent;
`;

const ADMIN_PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>quickshare admin</title>
<style>${STYLE}</style>
</head>
<body>
  <h1>quickshare admin</h1>
  <p class="sub">All uploaded files.</p>
  ${navTabs('admin')}

  <div id="banner"></div>

  ${AUTH_BLOCK_HTML}

  <div id="searchRow">
    <input type="search" id="searchBox" placeholder="Search filenames and captions…">
    <select id="periodFilter" aria-label="Filter by date added"><option value="">Any time</option></select>
  </div>

  <div id="typeFilters"></div>

  <div id="tagFilters"></div>

  <div id="statusFilters">
    <div id="highlightFilter"></div>
    <div id="archivedFilter"></div>
    <div id="lockedFilter"></div>
  </div>

  <div id="lockAuth">
    <input type="password" id="lockTokenInput" placeholder="Locked folder password">
    <button id="unlockSubmit">Unlock</button>
  </div>

  <div id="toolbar">
    <label><input type="checkbox" id="selectAll"> Select all on page</label>
    <button id="bulkDelete" class="secondary" style="display:none;">Delete selected</button>
    <button id="bulkArchive" class="secondary" style="display:none;">Archive selected</button>
    <button id="bulkLock" class="secondary" style="display:none;">Lock selected</button>
    <button id="bulkCombine" class="secondary" style="display:none;">Combine selected</button>
    <button id="bulkEmail" class="secondary" style="display:none;">Email selected</button>
    <button id="refresh" class="secondary">Refresh</button>
  </div>

  <p class="sub" id="resultsSummary"></p>

  <div id="groups"></div>

  <div id="pagination"></div>

  ${QUICK_ADD_HTML}
  <button type="button" id="toTopFab" class="fab fab-top" title="Back to top">↑</button>

  <div id="lightbox">
    <button type="button" id="lightboxPrev" class="lightbox-nav" title="Previous">‹</button>
    <div id="lightboxContent">
      <div id="lightboxMedia"></div>
      <div id="lightboxInfo">
        <div id="lightboxName"></div>
        <div id="lightboxCaption" style="display:none;"></div>
        <div id="lightboxDate"></div>
        <button type="button" id="lightboxCopyName" class="secondary small">Copy name</button>
      </div>
    </div>
    <button type="button" id="lightboxNext" class="lightbox-nav" title="Next">›</button>
  </div>

  <div id="previewOverlay">
    <div id="previewBox">
      <div id="previewHead">
        <a id="previewOpenNew" href="#" target="_blank" rel="noopener" class="action-btn small">Open in new tab</a>
        <button type="button" id="previewClose" class="secondary small">Close</button>
      </div>
      <iframe id="previewFrame"></iframe>
    </div>
  </div>

  <div id="editOverlay">
    <div id="editBox">
      <div id="editHead">
        <div id="editToolbar">
          <button type="button" class="secondary small" data-cmd="bold" title="Bold"><b>B</b></button>
          <button type="button" class="secondary small" data-cmd="italic" title="Italic"><i>I</i></button>
          <button type="button" class="secondary small" data-cmd="underline" title="Underline"><u>U</u></button>
          <button type="button" class="secondary small" id="editLinkBtn" title="Insert link">Link</button>
        </div>
        <div id="editHeadActions">
          <button type="button" id="editCancel" class="secondary small">Cancel</button>
          <button type="button" id="editSave" class="small">Save</button>
        </div>
      </div>
      <div id="editLinkRow">
        <input type="text" id="editLinkInput" placeholder="https://…">
        <button type="button" id="editLinkApply" class="secondary small">Add link</button>
        <button type="button" id="editLinkCancel" class="secondary small">Cancel</button>
      </div>
      <div id="editArea" contenteditable="true"></div>
    </div>
  </div>

  <div id="confirmOverlay">
    <div id="confirmBox">
      <p id="confirmMessage"></p>
      <div id="confirmActions">
        <button type="button" id="confirmCancel" class="secondary small">Cancel</button>
        <button type="button" id="confirmOk" class="small">Delete</button>
      </div>
    </div>
  </div>

  <div id="tagMgrOverlay">
    <div id="tagMgrBox">
      <div id="tagMgrHead">
        <strong>Manage tags</strong>
        <button type="button" id="tagMgrClose" class="secondary small">Close</button>
      </div>
      <div id="tagMgrList"></div>
    </div>
  </div>

  ${SITE_FOOTER_HTML}

<script>
const $ = (id) => document.getElementById(id);
const banner = $('banner'), groupsEl = $('groups'), bulkBtn = $('bulkDelete'), archiveBtn = $('bulkArchive'), combineBtn = $('bulkCombine'), emailBtn = $('bulkEmail'), lockBtn = $('bulkLock'), selectAllBox = $('selectAll');
const searchBox = $('searchBox'), paginationEl = $('pagination'), resultsSummary = $('resultsSummary');
const tagFiltersEl = $('tagFilters');
const typeFiltersEl = $('typeFilters');
const highlightFilterEl = $('highlightFilter');
const archivedFilterEl = $('archivedFilter');
const lockedFilterEl = $('lockedFilter');
const lockAuthBox = $('lockAuth'), lockTokenInput = $('lockTokenInput'), unlockSubmitBtn = $('unlockSubmit');
const lightbox = $('lightbox'), lightboxMedia = $('lightboxMedia');
const confirmOverlay = $('confirmOverlay'), confirmMessageEl = $('confirmMessage');
const confirmCancelBtn = $('confirmCancel'), confirmOkBtn = $('confirmOk');
const previewOverlay = $('previewOverlay'), previewFrame = $('previewFrame');
const previewOpenNew = $('previewOpenNew'), previewCloseBtn = $('previewClose');
const editOverlay = $('editOverlay'), editArea = $('editArea');
const editSaveBtn = $('editSave'), editCancelBtn = $('editCancel');
const editLinkBtn = $('editLinkBtn'), editLinkRow = $('editLinkRow'), editLinkInput = $('editLinkInput');
const editLinkApplyBtn = $('editLinkApply'), editLinkCancelBtn = $('editLinkCancel');
const tagMgrOverlay = $('tagMgrOverlay'), tagMgrList = $('tagMgrList'), tagMgrCloseBtn = $('tagMgrClose');
const toTopFab = $('toTopFab');

window.addEventListener('scroll', () => {
  toTopFab.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });
toTopFab.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

function showBanner(msg, isError) {
  banner.textContent = msg;
  banner.className = isError ? 'error' : '';
  banner.style.display = msg ? 'block' : 'none';
}

function confirmDialog(message, okLabel) {
  return new Promise((resolve) => {
    confirmMessageEl.textContent = message;
    confirmOkBtn.textContent = okLabel || 'Delete';
    confirmOverlay.classList.add('open');
    const finish = (result) => {
      confirmOverlay.classList.remove('open');
      confirmOkBtn.onclick = null;
      confirmCancelBtn.onclick = null;
      confirmOverlay.onclick = null;
      document.removeEventListener('keydown', onKey);
      resolve(result);
    };
    const onKey = (e) => { if (e.key === 'Escape') finish(false); };
    confirmOkBtn.onclick = () => finish(true);
    confirmCancelBtn.onclick = () => finish(false);
    confirmOverlay.onclick = (e) => { if (e.target === confirmOverlay) finish(false); };
    document.addEventListener('keydown', onKey);
  });
}

function openPreview(url, ownPage) {
  // Outside links are already isolated from this site and need their scripts.
  if (ownPage) previewFrame.setAttribute('sandbox', OWN_PAGE_SANDBOX);
  else previewFrame.removeAttribute('sandbox');
  previewFrame.src = url;
  previewOpenNew.href = url;
  previewOverlay.classList.add('open');
}
function closePreview() {
  previewOverlay.classList.remove('open');
  previewFrame.src = 'about:blank';
}
previewCloseBtn.onclick = closePreview;
previewOverlay.onclick = (e) => { if (e.target === previewOverlay) closePreview(); };

let editDoc = null, editKey = null, editSavedRange = null, editDirty = false;

function openEditPage(key, url) {
  editKey = key;
  editArea.innerHTML = '';
  editDirty = false;
  showBanner('', false);
  fetch(url, { cache: 'no-store' })
    .then((r) => { if (!r.ok) throw new Error('Failed to load page'); return r.text(); })
    .then((html) => {
      editDoc = new DOMParser().parseFromString(html, 'text/html');
      editArea.innerHTML = editDoc.body ? editDoc.body.innerHTML : html;
      editDirty = false;
      editOverlay.classList.add('open');
    })
    .catch((err) => showBanner(err.message, true));
}
function closeEditPage() {
  editOverlay.classList.remove('open');
  editLinkRow.classList.remove('open');
  editArea.innerHTML = '';
  editDoc = null;
  editKey = null;
  editSavedRange = null;
  editDirty = false;
}
function requestCloseEdit() {
  if (!editDirty) { closeEditPage(); return; }
  confirmDialog('Discard unsaved changes to this page?', 'Discard').then((ok) => {
    if (ok) closeEditPage();
  });
}
editArea.addEventListener('input', () => { editDirty = true; });
function cleanPastedHtml(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const clean = (node) => {
    [...node.children].forEach((el) => {
      clean(el);
      const tag = el.tagName.toLowerCase();
      if (tag === 'meta' || tag === 'style' || tag === 'script' || tag === 'link') {
        el.remove();
        return;
      }
      // Allowlist: keep only href on links, strip every other attribute (style, class,
      // id, and any site-specific cruft like Wikipedia's data-mw/about/typeof/rel).
      const href = tag === 'a' ? el.getAttribute('href') : null;
      [...el.attributes].forEach((a) => el.removeAttribute(a.name));
      if (href) el.setAttribute('href', href);
      if (tag === 'span' || tag === 'font' || tag === 'o:p') {
        // Pasted-from-webpage wrapper tags only ever carry styling — unwrap, keep the text.
        while (el.firstChild) el.parentNode.insertBefore(el.firstChild, el);
        el.remove();
      }
    });
  };
  clean(doc.body);
  return doc.body.innerHTML;
}
function insertAtSelection(node) {
  const sel = window.getSelection();
  if (!sel.rangeCount || !editArea.contains(sel.anchorNode)) {
    editArea.appendChild(node);
    return;
  }
  const range = sel.getRangeAt(0);
  range.deleteContents();
  const lastChild = node.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? node.lastChild : node;
  range.insertNode(node);
  if (lastChild) {
    const after = document.createRange();
    after.setStartAfter(lastChild);
    after.collapse(true);
    sel.removeAllRanges();
    sel.addRange(after);
  }
}
editArea.addEventListener('paste', (e) => {
  e.preventDefault();
  // execCommand('insertHTML', ...) called from inside a paste handler is unreliable in
  // Chrome — it can ignore the string given and re-insert the original (unclean) clipboard
  // HTML instead. Insert via Range/Selection directly so the cleaned content actually lands.
  const html = e.clipboardData && e.clipboardData.getData('text/html');
  if (html) {
    const frag = document.createRange().createContextualFragment(cleanPastedHtml(html));
    insertAtSelection(frag);
  } else {
    const text = (e.clipboardData && e.clipboardData.getData('text/plain')) || '';
    insertAtSelection(document.createTextNode(text));
  }
  editDirty = true;
});
editCancelBtn.onclick = requestCloseEdit;
editOverlay.onclick = (e) => { if (e.target === editOverlay) requestCloseEdit(); };

editOverlay.querySelectorAll('#editToolbar button[data-cmd]').forEach((btn) => {
  btn.onclick = () => { editArea.focus(); document.execCommand(btn.dataset.cmd); editDirty = true; };
});
editLinkBtn.onclick = () => {
  const sel = window.getSelection();
  editSavedRange = sel.rangeCount ? sel.getRangeAt(0) : null;
  editLinkInput.value = '';
  editLinkRow.classList.add('open');
  editLinkInput.focus();
};
editLinkApplyBtn.onclick = () => {
  const url = editLinkInput.value.trim();
  editArea.focus();
  if (editSavedRange) {
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(editSavedRange);
  }
  if (url) { document.execCommand('createLink', false, url); editDirty = true; }
  editLinkRow.classList.remove('open');
};
editLinkCancelBtn.onclick = () => { editLinkRow.classList.remove('open'); };

editSaveBtn.onclick = () => {
  if (!editDoc || !editKey) return;
  editDoc.body.innerHTML = editArea.innerHTML;
  const html = '<!DOCTYPE html>\\n' + editDoc.documentElement.outerHTML;
  editSaveBtn.disabled = true;
  fetch('/admin/update-page', {
    method: 'POST',
    headers: Object.assign({ 'content-type': 'application/json' }, authHeaders()),
    body: JSON.stringify({ key: editKey, html }),
  })
    .then((r) => { if (!r.ok) throw new Error('Failed to save page'); return r.json(); })
    .then(() => {
      showBanner('Page updated.', false);
      closeEditPage();
      load();
    })
    .catch((err) => showBanner(err.message, true))
    .finally(() => { editSaveBtn.disabled = false; });
};

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && editOverlay.classList.contains('open') && !confirmOverlay.classList.contains('open')) requestCloseEdit();
  if (e.key === 'Escape' && previewOverlay.classList.contains('open')) closePreview();
  if (e.key === 'Escape' && tagMgrOverlay.classList.contains('open')) closeTagManager();
});
window.addEventListener('beforeunload', (e) => {
  if (editOverlay.classList.contains('open') && editDirty) {
    e.preventDefault();
    e.returnValue = '';
  }
});

${AUTH_JS}
${LIGHTBOX_JS}
${TYPE_JS}
${TAG_AUTOCOMPLETE_JS}

let allFiles = [];
let batchIds = [];
let pendingByKey = {};
let searchTerm = '';
let activeTag = null;
let activeType = 'all';
let activeHighlightOnly = false;
let activeArchivedOnly = false;
let activeLockedOnly = false;
let activePeriod = ''; // '' = any time, a PERIOD_PRESETS key, a 'YYYY-MM' month, or a 'YYYY' year
let currentPage = 1;
const PAGE_SIZE = 20;
const selected = new Set();

function fileCount(n) { return n + (n === 1 ? ' file' : ' files'); }
function entryCount(n) { return n + (n === 1 ? ' entry' : ' entries'); }

function allKnownTags() {
  const tagSet = new Set();
  allFiles.forEach((f) => (f.tags || []).forEach((t) => tagSet.add(t)));
  return [...tagSet].sort();
}

function renderTypeFilters() {
  renderTypeChips(typeFiltersEl, activeType, (type) => { activeType = type; currentPage = 1; render(); });
}

function renderTagFilters() {
  const tags = allKnownTags();
  if (!tags.length) { tagFiltersEl.innerHTML = ''; return; }
  tagFiltersEl.innerHTML = tags.map((t) =>
    '<button type="button" class="tag-chip' + (activeTag === t ? ' active' : '') + '" data-tag="' + escapeHtml(t) + '">' + escapeHtml(t) + '</button>'
  ).join('') + (activeTag ? '<button type="button" class="tag-chip" id="clearTag">✕ clear</button>' : '') +
    '<button type="button" class="tag-chip" id="manageTagsBtn">⚙️ Manage tags</button>';
  tagFiltersEl.querySelectorAll('.tag-chip[data-tag]').forEach((btn) => {
    btn.onclick = () => {
      activeTag = activeTag === btn.dataset.tag ? null : btn.dataset.tag;
      currentPage = 1;
      render();
    };
  });
  const clearBtn = $('clearTag');
  if (clearBtn) clearBtn.onclick = () => { activeTag = null; currentPage = 1; render(); };
  $('manageTagsBtn').onclick = openTagManager;
}

function openTagManager() {
  renderTagMgrList();
  tagMgrOverlay.classList.add('open');
}
function closeTagManager() {
  tagMgrOverlay.classList.remove('open');
}
tagMgrCloseBtn.onclick = closeTagManager;
tagMgrOverlay.onclick = (e) => { if (e.target === tagMgrOverlay) closeTagManager(); };

function renderTagMgrList() {
  const tags = allKnownTags();
  tagMgrList.innerHTML = tags.length
    ? tags.map((t) =>
        '<div class="tag-mgr-row" data-tag="' + escapeHtml(t) + '">' +
        '<span class="tag-mgr-name">' + escapeHtml(t) + '</span>' +
        '<button type="button" class="secondary small tag-mgr-rename">Rename</button>' +
        '</div>'
      ).join('')
    : '<p class="sub">No tags yet.</p>';
  tagMgrList.querySelectorAll('.tag-mgr-rename').forEach((btn) => {
    btn.onclick = () => startTagRename(btn.closest('.tag-mgr-row'));
  });
}

function startTagRename(row) {
  const oldTag = row.dataset.tag;
  row.innerHTML =
    '<input type="text" class="tag-mgr-input" value="' + escapeHtml(oldTag) + '">' +
    '<button type="button" class="secondary small tag-mgr-save">Save</button>' +
    '<button type="button" class="secondary small tag-mgr-cancel">Cancel</button>';
  const input = row.querySelector('.tag-mgr-input');
  input.focus();
  input.select();
  row.querySelector('.tag-mgr-save').onclick = () => saveTagRename(oldTag, input.value);
  row.querySelector('.tag-mgr-cancel').onclick = () => renderTagMgrList();
  input.onkeydown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); saveTagRename(oldTag, input.value); }
    if (e.key === 'Escape') renderTagMgrList();
  };
}

function saveTagRename(oldTag, newTagRaw) {
  const newTag = newTagRaw.trim().toLowerCase();
  if (!newTag || newTag === oldTag) { renderTagMgrList(); return; }
  fetch('/admin/rename-tag', {
    method: 'POST',
    headers: Object.assign({ 'content-type': 'application/json' }, authHeaders()),
    body: JSON.stringify({ oldTag, newTag }),
  })
    .then((r) => { if (!r.ok) throw new Error('Failed to rename tag'); return r.json(); })
    .then(({ count }) => {
      allFiles.forEach((f) => {
        if (!f.tags || !f.tags.includes(oldTag)) return;
        f.tags = [...new Set(f.tags.map((t) => (t === oldTag ? newTag : t)))];
      });
      if (activeTag === oldTag) activeTag = newTag;
      showBanner('Renamed "' + oldTag + '" to "' + newTag + '" on ' + fileCount(count) + '.', false);
      render();
      renderTagMgrList();
    })
    .catch((err) => showBanner(err.message, true));
}

function renderHighlightFilter() {
  highlightFilterEl.innerHTML =
    '<button type="button" class="tag-chip highlight-filter-chip' + (activeHighlightOnly ? ' active' : '') + '">★ Highlighted only</button>';
  highlightFilterEl.querySelector('.highlight-filter-chip').onclick = () => {
    activeHighlightOnly = !activeHighlightOnly;
    currentPage = 1;
    render();
  };
}

function renderArchivedFilter() {
  archivedFilterEl.innerHTML =
    '<button type="button" class="tag-chip archived-filter-chip' + (activeArchivedOnly ? ' active' : '') + '">🗄 Archived</button>';
  archivedFilterEl.querySelector('.archived-filter-chip').onclick = () => {
    activeArchivedOnly = !activeArchivedOnly;
    currentPage = 1;
    render();
  };
}

function renderLockedFilter() {
  const sessionUnlocked = !!sessionStorage.getItem('quickshare_lock_token');
  lockedFilterEl.innerHTML =
    '<button type="button" class="tag-chip locked-filter-chip' + (activeLockedOnly ? ' active' : '') + '">🔒 Locked</button>' +
    (sessionUnlocked ? '<button type="button" class="secondary small lock-now-btn">Lock now</button>' : '');
  lockedFilterEl.querySelector('.locked-filter-chip').onclick = () => {
    if (!activeLockedOnly && !sessionStorage.getItem('quickshare_lock_token')) {
      lockAuthBox.classList.add('show');
      lockTokenInput.focus();
      return;
    }
    activeLockedOnly = !activeLockedOnly;
    currentPage = 1;
    render();
  };
  const lockNowBtn = lockedFilterEl.querySelector('.lock-now-btn');
  if (lockNowBtn) {
    lockNowBtn.onclick = () => {
      sessionStorage.removeItem('quickshare_lock_token');
      activeLockedOnly = false;
      currentPage = 1;
      load();
    };
  }
}

unlockSubmitBtn.onclick = () => {
  const token = lockTokenInput.value;
  fetch('/admin/verify-lock', {
    method: 'POST',
    headers: Object.assign({ 'content-type': 'application/json' }, authHeaders(), { 'x-lock-token': token }),
  })
    .then((r) => { if (!r.ok) throw new Error('Wrong password'); })
    .then(() => {
      sessionStorage.setItem('quickshare_lock_token', token);
      lockTokenInput.value = '';
      lockAuthBox.classList.remove('show');
      activeLockedOnly = true;
      currentPage = 1;
      load();
    })
    .catch((err) => showBanner(err.message, true));
};
lockTokenInput.onkeydown = (e) => { if (e.key === 'Enter') unlockSubmitBtn.click(); };

function fmtSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1024 / 1024).toFixed(1) + ' MB';
}
function fmtExpiry(deleteAt) {
  const ms = deleteAt - Date.now();
  if (ms <= 0) return 'expiring now';
  const days = Math.floor(ms / 86400000);
  const hours = Math.floor((ms % 86400000) / 3600000);
  if (days > 0) return 'expires in ' + days + 'd ' + hours + 'h';
  const mins = Math.floor((ms % 3600000) / 60000);
  return 'expires in ' + hours + 'h ' + mins + 'm';
}

function adminAuthHeaders() {
  const headers = authHeaders();
  const lockToken = sessionStorage.getItem('quickshare_lock_token');
  if (lockToken) headers['x-lock-token'] = lockToken;
  return headers;
}

function load() {
  groupsEl.innerHTML = '';
  showBanner('', false);
  fetch('/admin/list', { headers: adminAuthHeaders() })
    .then(async (r) => {
      if (r.status === 401) { showAuth(true); throw new Error('Wrong password'); }
      if (!r.ok) throw new Error('Failed to load');
      return r.json();
    })
    .then(({ files, batchIds: bids, pending }) => {
      allFiles = files;
      batchIds = bids;
      pendingByKey = {};
      (pending || []).forEach((p) => { pendingByKey[p.key] = p.deleteAt; });
      selected.clear();
      render();
    })
    .catch((err) => showBanner(err.message, true));
}

function fileMatchesFilters(f) {
  const matchesSearch = !searchTerm ||
    f.name.toLowerCase().includes(searchTerm) ||
    (f.id && f.id.toLowerCase().includes(searchTerm)) ||
    (f.caption && f.caption.toLowerCase().includes(searchTerm));
  const matchesTag = !activeTag || (f.tags || []).includes(activeTag);
  const matchesType = activeType === 'all' || classifyType(f.contentType) === activeType;
  const matchesHighlight = !activeHighlightOnly || f.highlighted;
  return matchesSearch && matchesTag && matchesType && matchesHighlight;
}

const periodFilterEl = $('periodFilter');
const PERIOD_PRESETS = {
  d30: { label: 'Last 30 days', since: () => { const d = new Date(); d.setDate(d.getDate() - 30); return d; } },
  d90: { label: 'Last 90 days', since: () => { const d = new Date(); d.setDate(d.getDate() - 90); return d; } },
};

function monthKey(time) {
  const d = new Date(time);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
}
function periodLabel(period) {
  if (PERIOD_PRESETS[period]) return PERIOD_PRESETS[period].label;
  const [y, m] = period.split('-').map(Number);
  if (!m) return period;
  return new Date(y, m - 1, 1).toLocaleDateString('en', { month: 'long', year: 'numeric' });
}
function inPeriod(time, period) {
  if (!period) return true;
  const preset = PERIOD_PRESETS[period];
  return preset ? time >= preset.since().getTime() : monthKey(time).startsWith(period);
}
function countByMonth(ids, timeById) {
  const counts = {};
  ids.forEach((id) => { const k = monthKey(timeById[id]); counts[k] = (counts[k] || 0) + 1; });
  return counts;
}

function setPeriod(period) {
  activePeriod = period;
  currentPage = 1;
  render();
}
periodFilterEl.onchange = () => setPeriod(periodFilterEl.value);

// Counts follow the other filters, so each option shows what picking it would list.
// The newest year lists its months; earlier years are one line each, and picking one
// also lists its months (a native select can't fold sections open by itself).
function renderPeriodFilter(idsAnyTime, timeById) {
  const counts = countByMonth(idsAnyTime, timeById);
  const isDate = activePeriod && !PERIOD_PRESETS[activePeriod];
  const activeYear = isDate ? activePeriod.slice(0, 4) : '';
  // Keep the picked month or year listed even when the other filters leave it empty.
  if (isDate && activePeriod.length > 4 && !counts[activePeriod]) counts[activePeriod] = 0;
  const months = Object.keys(counts).sort().reverse();
  const newestYear = monthKey(Math.max(...Object.values(timeById))).slice(0, 4);
  const years = [...new Set([...months.map((k) => k.slice(0, 4)), activeYear])]
    .filter((y) => y && y !== newestYear).sort().reverse();

  const option = (value, label, n) => '<option value="' + value + '">' + label + ' (' + n + ')</option>';
  const monthOptions = (year, indent) => months.filter((k) => k.startsWith(year))
    .map((k) => option(k, indent + periodLabel(k), counts[k])).join('');
  const group = (label, options) => (options ? '<optgroup label="' + label + '">' + options + '</optgroup>' : '');
  periodFilterEl.innerHTML = '<option value="">Any time</option>' +
    Object.keys(PERIOD_PRESETS).map((p) =>
      option(p, periodLabel(p), idsAnyTime.filter((id) => inPeriod(timeById[id], p)).length)).join('') +
    group(newestYear, monthOptions(newestYear, '')) +
    group('Earlier years', years.map((y) =>
      option(y, y, idsAnyTime.filter((id) => inPeriod(timeById[id], y)).length) +
      (y === activeYear ? monthOptions(y, '&nbsp;&nbsp;&nbsp;') : '')).join(''));
  periodFilterEl.value = activePeriod;
  periodFilterEl.classList.toggle('active', !!activePeriod);
}

function allTimeButton(label) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'all-time-btn';
  btn.textContent = label;
  btn.onclick = () => setPeriod('');
  return btn;
}

function computeView() {
  const byId = {};
  allFiles.forEach((f) => { (byId[f.id] = byId[f.id] || []).push(f); });

  const hasFilter = !!searchTerm || !!activeTag || activeType !== 'all' || activeHighlightOnly || activeArchivedOnly || activeLockedOnly;
  const displayById = {};
  Object.keys(byId).forEach((id) => {
    const archivedSplit = byId[id].filter((f) => {
      if (activeLockedOnly) return f.locked;
      if (f.locked) return false;
      if (activeArchivedOnly) return f.archived;
      if (searchTerm) return true;
      return !f.archived;
    });
    const group = hasFilter ? archivedSplit.filter(fileMatchesFilters) : archivedSplit;
    displayById[id] = [...group].sort((a, b) => (b.highlighted ? 1 : 0) - (a.highlighted ? 1 : 0));
  });

  // An entry is dated by its newest file, so a batch always stays in one month.
  const timeById = {};
  Object.keys(byId).forEach((id) => {
    timeById[id] = Math.max(...byId[id].map((f) => new Date(f.uploaded).getTime()));
  });
  const idsAnyTime = Object.keys(byId)
    .filter((id) => displayById[id].length > 0)
    .sort((a, b) => timeById[b] - timeById[a]);
  const ids = idsAnyTime.filter((id) => inPeriod(timeById[id], activePeriod));

  const totalGroups = ids.length;
  const totalPages = Math.max(1, Math.ceil(totalGroups / PAGE_SIZE));
  currentPage = Math.min(Math.max(currentPage, 1), totalPages);

  const pageIds = ids.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const visibleFiles = pageIds.flatMap((id) => displayById[id]);
  const allFilteredFiles = ids.flatMap((id) => displayById[id]);
  const totalFileCount = ids.reduce((sum, id) => sum + displayById[id].length, 0);

  return { byId, displayById, timeById, idsAnyTime, ids, pageIds, visibleFiles, allFilteredFiles, totalGroups, totalPages, totalFileCount };
}

const TYPE_BADGE = {
  image: '📷 Image', link: '🔗 Link', pdf: '📄 PDF', video: '🎬 Video', audio: '🎵 Audio',
  document: '📝 Document', archive: '📦 Archive', other: '📁 File',
};
const TITLE_MAX = 100;

// A caption's first line is the entry's title; the rest is its description.
function splitCaption(caption) {
  const text = (caption || '').trim();
  const nl = text.indexOf('\\n');
  const first = (nl === -1 ? text : text.slice(0, nl)).trim();
  const rest = nl === -1 ? '' : text.slice(nl + 1).trim();
  const chars = Array.from(first);
  if (chars.length <= TITLE_MAX) return { title: first, desc: rest };
  // Long opening paragraph: shorten the title and keep the full text as the description.
  const cut = chars.slice(0, TITLE_MAX).join('');
  const space = cut.lastIndexOf(' ');
  return { title: (space > TITLE_MAX / 2 ? cut.slice(0, space) : cut) + '…', desc: text };
}

// Uploading a batch copies one caption onto every file, so a caption held by most of
// the files describes the batch and is shown once, in its heading.
function sharedCaption(files) {
  const counts = new Map();
  files.forEach((f) => { if (f.caption) counts.set(f.caption, (counts.get(f.caption) || 0) + 1); });
  for (const [caption, n] of counts) {
    if (n > 1 && n > files.length / 2) return caption;
  }
  return '';
}

function readMoreHtml(f) {
  return f && f.captionFull && f.captionUrl
    ? '<a class="caption-readmore" href="' + escapeHtml(f.captionUrl) + '" target="_blank" rel="noopener">Read more</a>'
    : '';
}

function batchHeadingHtml(id, files) {
  const shared = sharedCaption(files);
  const anyCaption = files.some((f) => f.caption);
  const { title, desc } = splitCaption(shared);
  const fallback = files[0].name + (files.length > 1 ? ' + ' + (files.length - 1) + ' more' : '');
  // Files with their own differing captions have no batch caption to edit; each row has its own.
  const editBtn = shared || !anyCaption
    ? '<button type="button" class="caption-add-btn batch-caption-btn" data-id="' + escapeHtml(id) + '">' +
      (shared ? 'Edit caption' : '+ Describe this batch') + '</button>'
    : '';
  return '<div class="batch-heading">' +
    '<div class="entry-title' + (shared ? '' : ' fallback') + '">' + escapeHtml(title || fallback) + '</div>' +
    '<div class="caption">' +
    (desc ? '<span class="caption-text">' + escapeHtml(desc) + '</span>' : '') +
    (shared ? readMoreHtml(files.find((f) => f.caption === shared && f.captionFull)) : '') +
    editBtn +
    '</div></div>';
}

function render() {
  renderTypeFilters();
  renderTagFilters();
  renderHighlightFilter();
  renderArchivedFilter();
  renderLockedFilter();

  if (!allFiles.length) {
    groupsEl.innerHTML = '<p class="sub">No files yet.</p>';
    paginationEl.innerHTML = '';
    resultsSummary.textContent = '';
    updateBulkButton([]);
    return;
  }

  const { byId, displayById, timeById, idsAnyTime, ids, pageIds, visibleFiles, totalGroups, totalPages, totalFileCount } = computeView();
  renderPeriodFilter(idsAnyTime, timeById);

  const filterLabel = [
    searchTerm ? '"' + searchBox.value.trim() + '"' : null,
    activeTag ? 'tag "' + activeTag + '"' : null,
    activeType !== 'all' ? (TYPE_DEFS.find((t) => t.key === activeType) || {}).label : null,
    activeHighlightOnly ? 'highlighted' : null,
    activeArchivedOnly ? 'archived' : null,
    activeLockedOnly ? 'locked' : null,
    activePeriod ? periodLabel(activePeriod) : null,
  ].filter(Boolean).join(' + ');
  resultsSummary.textContent = filterLabel
    ? fileCount(totalFileCount) + (totalFileCount === 1 ? ' matches ' : ' match ') + filterLabel
    : fileCount(allFiles.length);
  const outside = idsAnyTime.length - ids.length;
  if (activePeriod && totalGroups) {
    // While searching, say what the date filter is hiding.
    resultsSummary.append(' · ', allTimeButton(searchTerm && outside
      ? 'Search all time (' + outside + ' more)'
      : 'Show all time'));
  }

  if (!totalGroups) {
    groupsEl.innerHTML = '<p class="sub">No files match your search' +
      (activePeriod ? ' in ' + periodLabel(activePeriod).replace('Last', 'the last') : '') + '. </p>';
    if (outside) {
      groupsEl.firstChild.append(allTimeButton('Show ' + outside + ' from other dates'));
    }
    paginationEl.innerHTML = '';
    updateBulkButton([]);
    return;
  }

  const monthCounts = countByMonth(ids, timeById);
  groupsEl.innerHTML = pageIds.map((id, i) => {
    const month = monthKey(timeById[id]);
    const monthHead = i === 0 || monthKey(timeById[pageIds[i - 1]]) !== month
      ? '<h2 class="month-head">' + periodLabel(month) +
        '<span class="count">' + monthCounts[month] + (monthCounts[month] === 1 ? ' entry' : ' entries') + '</span></h2>'
      : '';
    const files = displayById[id];
    const fullCount = byId[id].length;
    const shownHint = files.length !== fullCount ? ' · ' + files.length + ' shown' : '';
    const isBatch = batchIds.includes(id);
    const batchArchived = isBatch && files.length > 0 && files.every((f) => f.archived);
    const batchLocked = isBatch && files.length > 0 && files.every((f) => f.locked);
    const idBadge = '<span class="entry-id">ID: ' + escapeHtml(id) + '</span>' +
      '<button type="button" class="secondary small copy-id" data-id="' + escapeHtml(id) + '">Copy ID</button>';
    const batchCaption = isBatch ? sharedCaption(byId[id]) : '';
    const groupType = isBatch ? 'batch' : classifyType(files[0].contentType);
    const head = isBatch
      ? batchHeadingHtml(id, byId[id]) +
        '<div class="group-head"><span class="type-badge">🗂️ Batch of ' + fullCount + shownHint + '</span>' +
        idBadge +
        '<a href="/b/' + id + '" target="_blank">Open batch</a>' +
        '<button class="secondary small copy-batch" data-url="' + location.origin + '/b/' + id + '">Copy batch link</button>' +
        '<button class="secondary small copy-batch-all" data-id="' + id + '">Copy all links</button>' +
        '<button class="secondary small email-batch" data-id="' + id + '">Email batch</button>' +
        '<button class="secondary small lock-batch' + (batchLocked ? ' active' : '') + '" data-id="' + id + '" data-locked="' + (batchLocked ? '1' : '') + '">' + (batchLocked ? 'Unlock batch' : 'Lock batch') + '</button>' +
        '<button class="secondary small archive-batch' + (batchArchived ? ' active' : '') + '" data-id="' + id + '" data-archived="' + (batchArchived ? '1' : '') + '">' + (batchArchived ? 'Unarchive batch' : 'Archive batch') + '</button>' +
        '<button class="secondary small delete-batch" data-id="' + id + '">Delete batch</button></div>'
      : '<div class="group-head"><span class="type-badge">' + TYPE_BADGE[groupType] + '</span>' + idBadge + '</div>';

    const rows = files.map((f) => {
      const full = location.origin + f.url;
      const key = escapeHtml(f.key);
      const expiry = pendingByKey[f.key]
        ? '<span class="meta expiring">⏳ ' + fmtExpiry(pendingByKey[f.key]) + '</span>'
        : '';
      const thumbSrc = f.thumbUrl ? location.origin + f.thumbUrl : full;
      const previewKind = classifyPreviewKind(f.contentType);
      const isLink = f.contentType === 'text/x-quickshare-link';
      const isHtmlPage = (f.contentType || '').startsWith('text/html');
      const thumb = f.contentType && f.contentType.startsWith('image/')
        ? '<img class="thumb" loading="lazy" src="' + escapeHtml(thumbSrc) + '" data-key="' + key + '">'
        : isLink && f.thumbUrl
          ? '<img class="thumb link-thumb" loading="lazy" src="' + escapeHtml(thumbSrc) + '" data-key="' + key + '" data-fallback="🔗">'
          : previewKind
            ? '<div class="thumb type-tile-thumb" data-key="' + key + '">' + (TYPE_TILE[classifyType(f.contentType)] || '📁') + '</div>'
            : '';
      const inherited = !!batchCaption && f.caption === batchCaption;
      const { title, desc } = inherited ? { title: '', desc: '' } : splitCaption(f.caption);
      const titleHtml = escapeHtml(title || f.name);
      const sub = isLink && f.linkTarget
        ? '<div class="entry-sub">🔗 <a href="' + escapeHtml(f.linkTarget) + '" target="_blank" rel="noopener">' + escapeHtml(f.linkTarget) + '</a></div>'
        : title ? '<div class="entry-sub">' + escapeHtml(f.name) + '</div>' : '';
      const captionBtnLabel = inherited ? 'Caption this file separately' : f.caption ? 'Edit caption' : '+ Describe this';
      const caption = '<div class="caption">' +
        (desc ? '<span class="caption-text">' + escapeHtml(desc) + '</span>' : '') +
        (inherited ? '' : readMoreHtml(f)) +
        '<button type="button" class="caption-add-btn" data-key="' + key + '" data-caption="' + escapeHtml(f.caption || '') + '">' + captionBtnLabel + '</button>' +
        '</div>';
      const tagPills = (f.tags || []).map((t) =>
        '<span class="file-tag">' + escapeHtml(t) +
        '<button type="button" class="tag-remove" data-key="' + key + '" data-tag="' + escapeHtml(t) + '" title="Remove tag">×</button>' +
        '</span>'
      ).join('');
      const addTagSlot = '<span class="tag-add-slot"><button type="button" class="caption-add-btn add-tag-btn" data-key="' + key + '" title="Add tag">+ tag</button></span>';
      return (
        '<div class="file-row t-' + classifyType(f.contentType) + (f.highlighted ? ' highlighted' : '') + '">' +
        '<div class="file-row-top">' +
        '<input type="checkbox" class="file-check" data-key="' + key + '">' +
        '<button type="button" class="highlight-star' + (f.highlighted ? ' active' : '') + '" data-key="' + key + '" data-highlighted="' + (f.highlighted ? '1' : '') + '" title="' + (f.highlighted ? 'Remove highlight' : 'Highlight this entry') + '">' + (f.highlighted ? '★' : '☆') + '</button>' +
        thumb +
        '<div class="entry-text">' +
        '<div class="entry-title' + (title ? '' : ' fallback') + '">' + (f.highlighted ? '<span class="name-marker">' + titleHtml + '</span>' : titleHtml) + '</div>' +
        caption +
        sub +
        '</div>' +
        '</div>' +
        '<div class="file-row-actions">' +
        expiry +
        tagPills +
        addTagSlot +
        '<div class="meta">' + fmtSize(f.size) + ' · ' + fmtDate(f.uploaded) + '</div>' +
        '<a href="' + escapeHtml(full) + '" target="_blank" class="action-btn small">Open</a>' +
        (isLink && f.linkTarget ? '<button type="button" class="secondary small preview-link" data-url="' + escapeHtml(f.linkTarget) + '">Preview</button>' : '') +
        (isHtmlPage ? '<button type="button" class="secondary small preview-link" data-url="' + escapeHtml(full) + '" data-own-page="1">Preview</button>' : '') +
        (isHtmlPage ? '<button type="button" class="secondary small edit-page" data-key="' + key + '" data-url="' + escapeHtml(full) + '">Edit</button>' : '') +
        '<button class="secondary small copy-file" data-url="' + escapeHtml(f.linkTarget || full) + '">Copy link</button>' +
        '<button class="secondary small regen" data-key="' + key + '">Regenerate link</button>' +
        (isBatch ? '' : '<button class="secondary small email-file" data-id="' + escapeHtml(f.id) + '">Email</button>') +
        '<button type="button" class="secondary small lock-toggle' + (f.locked ? ' active' : '') + '" data-id="' + escapeHtml(f.id) + '" data-locked="' + (f.locked ? '1' : '') + '" title="' + (f.locked ? 'Remove from locked folder' : 'Move to locked folder') + '">' + (f.locked ? 'Unlock' : 'Lock') + '</button>' +
        '<button type="button" class="secondary small archive-toggle' + (f.archived ? ' active' : '') + '" data-id="' + escapeHtml(f.id) + '" data-archived="' + (f.archived ? '1' : '') + '" title="' + (f.archived ? 'Unarchive this entry' : 'Archive this entry') + '">' + (f.archived ? 'Unarchive' : 'Archive') + '</button>' +
        '<button class="secondary small del" data-key="' + key + '">Delete</button>' +
        '</div>' +
        '</div>'
      );
    }).join('');

    return monthHead + '<div class="group t-' + groupType + '">' + head + rows + '</div>';
  }).join('');

  groupsEl.querySelectorAll('.file-check').forEach((cb) => {
    cb.checked = selected.has(cb.dataset.key);
    cb.onchange = () => {
      if (cb.checked) selected.add(cb.dataset.key); else selected.delete(cb.dataset.key);
      updateBulkButton(visibleFiles);
    };
  });
  groupsEl.querySelectorAll('.highlight-star').forEach((btn) => {
    btn.onclick = () => toggleHighlight(btn.dataset.key, !btn.dataset.highlighted);
  });
  groupsEl.querySelectorAll('.archive-toggle, .archive-batch').forEach((btn) => {
    btn.onclick = () => toggleArchived(btn.dataset.id, !btn.dataset.archived);
  });
  groupsEl.querySelectorAll('.lock-toggle, .lock-batch').forEach((btn) => {
    btn.onclick = () => toggleLocked(btn.dataset.id, !btn.dataset.locked);
  });
  groupsEl.querySelectorAll('.email-batch').forEach((btn) => {
    btn.onclick = () => emailEntry(btn.dataset.id, 'batch');
  });
  groupsEl.querySelectorAll('.email-file').forEach((btn) => {
    btn.onclick = () => emailEntry(btn.dataset.id, 'entry');
  });
  groupsEl.querySelectorAll('.copy-batch, .copy-file').forEach((btn) => {
    btn.onclick = (e) => copyToClipboard(e.target, e.target.dataset.url);
  });
  groupsEl.querySelectorAll('.preview-link').forEach((btn) => {
    btn.onclick = () => openPreview(btn.dataset.url, !!btn.dataset.ownPage);
  });
  groupsEl.querySelectorAll('.edit-page').forEach((btn) => {
    btn.onclick = () => openEditPage(btn.dataset.key, btn.dataset.url);
  });
  groupsEl.querySelectorAll('.copy-id').forEach((btn) => {
    btn.onclick = (e) => copyToClipboard(e.target, e.target.dataset.id);
  });
  groupsEl.querySelectorAll('.copy-batch-all').forEach((btn) => {
    btn.onclick = (e) => {
      const groupFiles = byId[e.target.dataset.id] || [];
      const urls = groupFiles.map((f) => f.linkTarget || (location.origin + f.url)).join('\\n');
      copyToClipboard(e.target, urls);
    };
  });
  groupsEl.querySelectorAll('.delete-batch').forEach((btn) => {
    btn.onclick = async (e) => {
      const groupFiles = byId[e.target.dataset.id] || [];
      if (!groupFiles.length) return;
      const ok = await confirmDialog('Delete all ' + groupFiles.length + ' files in this batch? This cannot be undone.');
      if (!ok) return;
      deleteKeys(groupFiles.map((f) => f.key));
    };
  });
  groupsEl.querySelectorAll('.del').forEach((btn) => {
    btn.onclick = async (e) => {
      const ok = await confirmDialog('Delete this file? This cannot be undone.');
      if (!ok) return;
      deleteKeys([e.target.dataset.key]);
    };
  });
  groupsEl.querySelectorAll('.regen').forEach((btn) => {
    btn.onclick = (e) => regenerate(e.target.dataset.key, e.target);
  });
  groupsEl.querySelectorAll('.thumb').forEach((img) => {
    img.onclick = (e) => {
      const clicked = allFiles.find((f) => f.key === e.target.dataset.key);
      if (clicked && classifyPreviewKind(clicked.contentType) === 'page') {
        openPreview(location.origin + clicked.url, true);
        return;
      }
      const { allFilteredFiles } = computeView();
      const previewable = allFilteredFiles.filter((f) => classifyPreviewKind(f.contentType));
      const idx = previewable.findIndex((f) => f.key === e.target.dataset.key);
      openLightbox(previewable, idx);
    };
  });
  groupsEl.querySelectorAll('.link-thumb').forEach((img) => {
    img.onerror = () => {
      const div = document.createElement('div');
      div.className = 'thumb type-tile-thumb';
      div.dataset.key = img.dataset.key;
      div.textContent = img.dataset.fallback;
      div.onclick = () => {
        const { allFilteredFiles } = computeView();
        const previewable = allFilteredFiles.filter((f) => classifyPreviewKind(f.contentType));
        const idx = previewable.findIndex((f) => f.key === div.dataset.key);
        openLightbox(previewable, idx);
      };
      img.replaceWith(div);
    };
  });
  groupsEl.querySelectorAll('.tag-remove').forEach((btn) => {
    btn.onclick = (e) => removeTag(e.target.dataset.key, e.target.dataset.tag);
  });
  groupsEl.querySelectorAll('.caption .caption-add-btn').forEach((btn) => {
    btn.onclick = () => startCaptionEdit(btn.closest('.caption'), [btn.dataset.key], btn.dataset.caption);
  });
  groupsEl.querySelectorAll('.batch-caption-btn').forEach((btn) => {
    btn.onclick = () => {
      const groupFiles = byId[btn.dataset.id] || [];
      const shared = sharedCaption(groupFiles);
      // Only touch files that carry the batch caption; separately captioned ones keep theirs.
      const keys = groupFiles.filter((f) => (f.caption || '') === shared).map((f) => f.key);
      startCaptionEdit(btn.closest('.caption'), keys, shared);
    };
  });
  groupsEl.querySelectorAll('.add-tag-btn').forEach((btn) => {
    btn.onclick = (e) => {
      const container = e.target.closest('.tag-add-slot');
      startTagAdd(container, e.target.dataset.key);
    };
  });

  paginationEl.innerHTML = totalPages > 1
    ? '<button class="secondary small" id="prevPage"' + (currentPage <= 1 ? ' disabled' : '') + '>← Prev</button>' +
      '<span>Page ' + currentPage + ' of ' + totalPages + '</span>' +
      '<button class="secondary small" id="nextPage"' + (currentPage >= totalPages ? ' disabled' : '') + '>Next →</button>'
    : '';
  if (totalPages > 1) {
    $('prevPage').onclick = () => { currentPage--; render(); };
    $('nextPage').onclick = () => { currentPage++; render(); };
  }

  updateBulkButton(visibleFiles);
}

function updateBulkButton(visibleFiles) {
  bulkBtn.style.display = selected.size ? 'inline-block' : 'none';
  bulkBtn.textContent = 'Delete selected (' + selected.size + ')';
  const keys = visibleFiles.map((f) => f.key);
  selectAllBox.checked = keys.length > 0 && keys.every((k) => selected.has(k));

  const touchedIds = new Set([...selected].map((k) => k.slice(0, k.indexOf('/'))));

  if (touchedIds.size >= 1) {
    archiveBtn.style.display = 'inline-block';
    archiveBtn.textContent = (activeArchivedOnly ? 'Unarchive selected (' : 'Archive selected (') + entryCount(touchedIds.size) + ')';
  } else {
    archiveBtn.style.display = 'none';
  }

  if (touchedIds.size >= 1) {
    lockBtn.style.display = 'inline-block';
    lockBtn.textContent = (activeLockedOnly ? 'Unlock selected (' : 'Lock selected (') + entryCount(touchedIds.size) + ')';
  } else {
    lockBtn.style.display = 'none';
  }

  if (touchedIds.size >= 2) {
    combineBtn.style.display = 'inline-block';
    combineBtn.textContent = 'Combine selected (' + touchedIds.size + ' entries)';
  } else {
    combineBtn.style.display = 'none';
  }

  if (touchedIds.size >= 1) {
    emailBtn.style.display = 'inline-block';
    emailBtn.textContent = touchedIds.size === 1 ? 'Email selected' : 'Email selected (' + touchedIds.size + ' entries)';
  } else {
    emailBtn.style.display = 'none';
  }
}

selectAllBox.onchange = () => {
  const { visibleFiles } = computeView();
  if (selectAllBox.checked) visibleFiles.forEach((f) => selected.add(f.key));
  else visibleFiles.forEach((f) => selected.delete(f.key));
  render();
};

bulkBtn.onclick = async () => {
  const ok = await confirmDialog('Delete ' + fileCount(selected.size) + '? This cannot be undone.');
  if (!ok) return;
  deleteKeys([...selected]);
};

archiveBtn.onclick = async () => {
  const touchedIds = [...new Set([...selected].map((k) => k.slice(0, k.indexOf('/'))))];
  if (!touchedIds.length) return;
  const nextArchived = !activeArchivedOnly;
  const verb = nextArchived ? 'Archive' : 'Unarchive';

  const ok = await confirmDialog(
    verb + ' ' + entryCount(touchedIds.length) + ' (' + fileCount(selected.size) + ' selected)?',
    verb
  );
  if (!ok) return;

  fetch('/admin/set-archived', {
    method: 'POST',
    headers: Object.assign({ 'content-type': 'application/json' }, authHeaders()),
    body: JSON.stringify({ ids: touchedIds, archived: nextArchived }),
  })
    .then((r) => { if (!r.ok) throw new Error(verb + ' failed'); })
    .then(() => { selected.clear(); load(); })
    .catch((err) => showBanner(err.message, true));
};

lockBtn.onclick = async () => {
  const touchedIds = [...new Set([...selected].map((k) => k.slice(0, k.indexOf('/'))))];
  if (!touchedIds.length) return;
  const nextLocked = !activeLockedOnly;
  const verb = nextLocked ? 'Lock' : 'Unlock';

  const ok = await confirmDialog(
    verb + ' ' + entryCount(touchedIds.length) + ' (' + fileCount(selected.size) + ' selected)?',
    verb
  );
  if (!ok) return;

  fetch('/admin/set-locked', {
    method: 'POST',
    headers: Object.assign({ 'content-type': 'application/json' }, adminAuthHeaders()),
    body: JSON.stringify({ ids: touchedIds, locked: nextLocked }),
  })
    .then((r) => { if (!r.ok) throw new Error(verb + ' failed'); })
    .then(() => { selected.clear(); load(); })
    .catch((err) => showBanner(err.message, true));
};

combineBtn.onclick = async () => {
  const { byId } = computeView();
  const touchedIds = [...new Set([...selected].map((k) => k.slice(0, k.indexOf('/'))))];
  if (touchedIds.length < 2) return;

  const oldestFirst = (a, b) => {
    const ta = Math.min(...byId[a].map((f) => new Date(f.uploaded).getTime()));
    const tb = Math.min(...byId[b].map((f) => new Date(f.uploaded).getTime()));
    return ta - tb;
  };
  const sorted = [...touchedIds].sort(oldestFirst);
  const targetId = sorted[0];
  const sourceIds = sorted.slice(1);
  const totalFiles = touchedIds.reduce((sum, id) => sum + byId[id].length, 0);

  const ok = await confirmDialog(
    'Combine ' + touchedIds.length + ' entries (' + fileCount(totalFiles) + ') into one batch? ' +
    'Everything will be merged into the oldest entry’s link.',
    'Combine'
  );
  if (!ok) return;

  fetch('/admin/combine', {
    method: 'POST',
    headers: Object.assign({ 'content-type': 'application/json' }, authHeaders()),
    body: JSON.stringify({ targetId, sourceIds }),
  })
    .then((r) => { if (!r.ok) throw new Error('Combine failed'); })
    .then(() => { selected.clear(); load(); })
    .catch((err) => showBanner(err.message, true));
};

function sendEntryEmailRequest(id) {
  return fetch('/admin/email-entry', {
    method: 'POST',
    headers: Object.assign({ 'content-type': 'application/json' }, authHeaders()),
    body: JSON.stringify({ id }),
  }).then((r) => { if (!r.ok) throw new Error('Email failed'); });
}

async function emailEntry(id, label) {
  const ok = await confirmDialog('Email this ' + label + ' to zzpy20@gmail.com?', 'Send');
  if (!ok) return;

  sendEntryEmailRequest(id)
    .then(() => showToast('✓ Emailed to zzpy20@gmail.com'))
    .catch((err) => showBanner(err.message, true));
}

emailBtn.onclick = async () => {
  const touchedIds = [...new Set([...selected].map((k) => k.slice(0, k.indexOf('/'))))];
  if (!touchedIds.length) return;
  const plural = touchedIds.length === 1 ? 'this entry' : 'these ' + touchedIds.length + ' entries';

  const ok = await confirmDialog('Email ' + plural + ' to zzpy20@gmail.com?', 'Send');
  if (!ok) return;

  const originalText = emailBtn.textContent;
  emailBtn.disabled = true;
  let failed = 0;
  for (let i = 0; i < touchedIds.length; i++) {
    emailBtn.textContent = 'Sending ' + (i + 1) + '/' + touchedIds.length + '…';
    try {
      await sendEntryEmailRequest(touchedIds[i]);
    } catch (e) {
      failed++;
    }
  }
  emailBtn.disabled = false;
  emailBtn.textContent = originalText;

  if (failed) {
    showBanner(failed + ' of ' + touchedIds.length + ' email(s) failed to send', true);
  } else {
    showToast('✓ Emailed ' + touchedIds.length + ' ' + (touchedIds.length === 1 ? 'entry' : 'entries') + ' to zzpy20@gmail.com');
  }
};

searchBox.oninput = () => {
  searchTerm = searchBox.value.trim().toLowerCase();
  currentPage = 1;
  render();
};

$('refresh').onclick = load;

function deleteKeys(keys) {
  fetch('/admin/delete', {
    method: 'POST',
    headers: Object.assign({ 'content-type': 'application/json' }, authHeaders()),
    body: JSON.stringify({ keys }),
  })
    .then((r) => { if (!r.ok) throw new Error('Delete failed'); })
    .then(() => { keys.forEach((k) => selected.delete(k)); load(); })
    .catch((err) => showBanner(err.message, true));
}

function regenerate(key, btn) {
  const orig = btn.textContent;
  btn.disabled = true;
  fetch('/admin/regenerate', {
    method: 'POST',
    headers: Object.assign({ 'content-type': 'application/json' }, authHeaders()),
    body: JSON.stringify({ key }),
  })
    .then(async (r) => {
      if (!r.ok) throw new Error('Regenerate failed');
      return r.json();
    })
    .then(({ url }) => {
      const full = location.origin + url;
      navigator.clipboard.writeText(full);
      btn.textContent = 'Generated!';
      showBanner('New link copied: ' + full + ' — old link stays live for 7 more days.', false);
      setTimeout(load, 1200);
    })
    .catch((err) => {
      btn.disabled = false;
      btn.textContent = orig;
      showBanner(err.message, true);
    });
}

function toggleHighlight(key, highlighted) {
  fetch('/admin/set-highlight', {
    method: 'POST',
    headers: Object.assign({ 'content-type': 'application/json' }, authHeaders()),
    body: JSON.stringify({ key, highlighted }),
  })
    .then((r) => { if (!r.ok) throw new Error('Failed to update highlight'); return r.json(); })
    .then(({ highlighted: newHighlighted }) => {
      const f = allFiles.find((f) => f.key === key);
      if (f) f.highlighted = newHighlighted;
      render();
    })
    .catch((err) => showBanner(err.message, true));
}

function toggleArchived(id, archived) {
  fetch('/admin/set-archived', {
    method: 'POST',
    headers: Object.assign({ 'content-type': 'application/json' }, authHeaders()),
    body: JSON.stringify({ ids: [id], archived }),
  })
    .then((r) => { if (!r.ok) throw new Error('Failed to update archive state'); return r.json(); })
    .then(({ archived: newArchived }) => {
      allFiles.filter((f) => f.id === id).forEach((f) => { f.archived = newArchived; });
      render();
    })
    .catch((err) => showBanner(err.message, true));
}

function toggleLocked(id, locked) {
  fetch('/admin/set-locked', {
    method: 'POST',
    headers: Object.assign({ 'content-type': 'application/json' }, adminAuthHeaders()),
    body: JSON.stringify({ ids: [id], locked }),
  })
    .then((r) => { if (!r.ok) throw new Error('Failed to update lock state'); return r.json(); })
    .then(() => { load(); })
    .catch((err) => showBanner(err.message, true));
}

function removeTag(key, tag) {
  fetch('/admin/remove-tag', {
    method: 'POST',
    headers: Object.assign({ 'content-type': 'application/json' }, authHeaders()),
    body: JSON.stringify({ key, tag }),
  })
    .then((r) => { if (!r.ok) throw new Error('Failed to remove tag'); return r.json(); })
    .then(({ tags }) => {
      const f = allFiles.find((f) => f.key === key);
      if (f) f.tags = tags;
      render();
    })
    .catch((err) => showBanner(err.message, true));
}

// The list only carries a shortened copy of a long caption; the full text is on its own page.
async function fetchFullCaption(url) {
  const r = await fetch(url, { cache: 'no-store' });
  if (!r.ok) throw new Error('Failed to load the full caption');
  return new DOMParser().parseFromString(await r.text(), 'text/html').body.textContent;
}

async function startCaptionEdit(container, keys, currentCaption) {
  const files = allFiles.filter((f) => keys.includes(f.key));
  const longFile = files.find((f) => f.captionFull && f.captionUrl);
  if (longFile) {
    container.textContent = 'Loading full caption…';
    try {
      currentCaption = await fetchFullCaption(longFile.captionUrl);
    } catch (err) {
      // Never open the editor on the shortened copy: saving it would drop the rest.
      showBanner('Could not load the full caption, so it was not opened for editing. Try again.', true);
      if (container.isConnected) render();
      return;
    }
    if (!container.isConnected) return; // list re-rendered while loading
  }
  // Only links can store a long caption; other files keep the first part of it.
  const isLink = files.some((f) => f.linkTarget);
  const rows = isLink ? 8 : 3;
  const maxAttr = isLink ? '' : ' maxlength="1000"';
  const hint = '<div class="caption-hint">The first line becomes the title.' +
    (isLink ? ' Long captions are saved as a separate page.' : '') + '</div>';
  container.innerHTML =
    '<textarea class="caption-input" placeholder="What is this for?" rows="' + rows + '"' + maxAttr + '>' + escapeHtml(currentCaption) + '</textarea>' +
    hint +
    '<button type="button" class="secondary small caption-save">Save</button>' +
    '<button type="button" class="secondary small caption-cancel">Cancel</button>';
  const input = container.querySelector('.caption-input');
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
  const saveBtn = container.querySelector('.caption-save');
  const save = async () => {
    if (saveBtn.disabled) return;
    saveBtn.disabled = true;
    const failed = await saveCaption(keys, input.value);
    saveBtn.disabled = false;
    if (failed) {
      // Leave the editor open so the text isn't lost and Save can be retried.
      showBanner('Failed to save caption' + (keys.length > 1 ? ' on ' + failed + ' of ' + keys.length + ' files' : ''), true);
      return;
    }
    const wanted = input.value.trim();
    if (files.every((f) => !f.captionFull && f.caption !== wanted)) {
      // Only links can keep the overflow, so leave the text here to be shortened.
      showBanner('Too long for a file caption: only the first ' + files[0].caption.length + ' of ' + wanted.length + ' characters were saved. Shorten it and save again.', true);
      return;
    }
    showBanner('', false);
    render();
  };
  saveBtn.onclick = save;
  container.querySelector('.caption-cancel').onclick = () => render();
  input.onkeydown = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); save(); }
    if (e.key === 'Escape') render();
  };
}

// Saves one caption onto each key; resolves to the number that failed.
async function saveCaption(keys, caption) {
  let failed = 0;
  for (const key of keys) {
    try {
      const r = await fetch('/admin/set-caption', {
        method: 'POST',
        headers: Object.assign({ 'content-type': 'application/json' }, authHeaders()),
        body: JSON.stringify({ key, caption }),
      });
      if (!r.ok) throw new Error('Failed to save caption');
      const { caption: newCaption, captionFull } = await r.json();
      const f = allFiles.find((f) => f.key === key);
      if (f) {
        f.caption = newCaption;
        f.captionFull = !!captionFull;
        f.captionUrl = captionFull ? '/caption/' + f.id + '/' + encodeURIComponent(f.name) : null;
      }
    } catch (err) {
      failed++;
    }
  }
  return failed;
}

function startTagAdd(container, key) {
  container.innerHTML =
    '<span class="tag-add-wrap"><input type="text" class="caption-input tag-add-input" placeholder="tag name"></span>' +
    '<button type="button" class="secondary small tag-add-save">Add</button>' +
    '<button type="button" class="secondary small tag-add-cancel">Cancel</button>';
  const input = container.querySelector('.tag-add-input');
  input.focus();
  attachTagAutocomplete(input, allKnownTags, { multi: false });
  container.querySelector('.tag-add-save').onclick = () => addTag(key, input.value);
  container.querySelector('.tag-add-cancel').onclick = () => render();
  input.onkeydown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addTag(key, input.value); }
    if (e.key === 'Escape') render();
  };
}

function addTag(key, tag) {
  const trimmed = tag.trim();
  if (!trimmed) { render(); return; }
  fetch('/admin/add-tag', {
    method: 'POST',
    headers: Object.assign({ 'content-type': 'application/json' }, authHeaders()),
    body: JSON.stringify({ key, tag: trimmed }),
  })
    .then((r) => { if (!r.ok) throw new Error('Failed to add tag'); return r.json(); })
    .then(({ tags }) => {
      const f = allFiles.find((f) => f.key === key);
      if (f) f.tags = tags;
      render();
    })
    .catch((err) => showBanner(err.message, true));
}

${QUICK_ADD_JS}

load();
</script>
</body>
</html>`;

const GALLERY_PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>quickshare gallery</title>
<style>${STYLE}</style>
</head>
<body class="gallery-page">
  <h1>Gallery</h1>
  ${navTabs('gallery')}

  <div id="banner"></div>

  ${AUTH_BLOCK_HTML}

  <div id="typeFilters"></div>

  <div id="sizeToggle" class="size-toggle">
    <button type="button" class="type-chip" data-size="compact">Small</button>
    <button type="button" class="type-chip" data-size="large">Large</button>
  </div>

  <div id="galleryMain"><p class="sub">Loading…</p></div>

  <div class="scrubber" id="scrubber">
    <div class="scrubber-track" id="scrubberTrack"></div>
  </div>

  <div id="lightbox">
    <button type="button" id="lightboxPrev" class="lightbox-nav" title="Previous">‹</button>
    <div id="lightboxContent">
      <div id="lightboxMedia"></div>
      <div id="lightboxInfo">
        <div id="lightboxName"></div>
        <div id="lightboxCaption" style="display:none;"></div>
        <div id="lightboxDate"></div>
        <button type="button" id="lightboxCopyName" class="secondary small">Copy name</button>
      </div>
    </div>
    <button type="button" id="lightboxNext" class="lightbox-nav" title="Next">›</button>
  </div>

  ${QUICK_ADD_HTML}

  ${SITE_FOOTER_HTML}

<script>
const $ = (id) => document.getElementById(id);
const banner = $('banner'), galleryMain = $('galleryMain'), typeFiltersEl = $('typeFilters');
const scrubberTrack = $('scrubberTrack');
const lightbox = $('lightbox'), lightboxMedia = $('lightboxMedia');
const sizeToggleEl = $('sizeToggle');

function showBanner(msg, isError) {
  banner.textContent = msg;
  banner.className = isError ? 'error' : '';
  banner.style.display = msg ? 'block' : 'none';
}

${AUTH_JS}
${LIGHTBOX_JS}
${TYPE_JS}

let allFiles = [];
let activeType = 'all';
let gridSize = localStorage.getItem('qs_gallery_size') === 'large' ? 'large' : 'compact';

function applyGridSize() {
  galleryMain.classList.toggle('large', gridSize === 'large');
}

function renderSizeToggle() {
  sizeToggleEl.querySelectorAll('.type-chip').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.size === gridSize);
    btn.onclick = () => {
      gridSize = btn.dataset.size;
      localStorage.setItem('qs_gallery_size', gridSize);
      applyGridSize();
      renderSizeToggle();
    };
  });
}
renderSizeToggle();
applyGridSize();

galleryMain.addEventListener('error', (e) => {
  if (!e.target.classList || !e.target.classList.contains('link-thumb')) return;
  const img = e.target;
  const cell = img.closest('.gallery-cell');
  if (!cell) return;
  const tile = document.createElement('div');
  tile.className = 'type-tile';
  tile.innerHTML = '<span class="emoji">' + img.dataset.emoji + '</span><span class="ext">' + img.dataset.ext + '</span>';
  img.replaceWith(tile);
}, true);

function renderTypeFilters() {
  renderTypeChips(typeFiltersEl, activeType, (type) => { activeType = type; render(); });
}

function fmtDayHeader(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

function localDayKey(dateStr) {
  const d = new Date(dateStr);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function fmtMonthYear(dateStr) {
  return new Date(dateStr).toLocaleDateString(undefined, { month: 'short', year: 'numeric' });
}

function load() {
  galleryMain.innerHTML = '<p class="sub">Loading…</p>';
  showBanner('', false);
  fetch('/admin/list', { headers: authHeaders() })
    .then(async (r) => {
      if (r.status === 401) { showAuth(true); throw new Error('Wrong password'); }
      if (!r.ok) throw new Error('Failed to load');
      return r.json();
    })
    .then(({ files }) => {
      allFiles = files
        .map((f) => Object.assign({}, f, { type: classifyType(f.contentType) }))
        .sort((a, b) => new Date(b.uploaded) - new Date(a.uploaded));
      render();
    })
    .catch((err) => { showBanner(err.message, true); galleryMain.innerHTML = ''; });
}

function cellHtml(f) {
  const full = location.origin + f.url;
  const safeUrl = escapeHtml(full);
  const title = escapeHtml(f.name);
  if (f.type === 'image') {
    const thumbSrc = escapeHtml(f.thumbUrl ? location.origin + f.thumbUrl : full);
    return '<a class="gallery-cell is-image" href="' + safeUrl + '" target="_blank" title="' + title +
      '" data-key="' + escapeHtml(f.key) + '">' +
      '<img loading="lazy" src="' + thumbSrc + '"></a>';
  }
  const emoji = TYPE_TILE[f.type] || '📁';
  const ext = f.type === 'link' ? '' : escapeHtml((f.name.split('.').pop() || '').slice(0, 4));
  if (f.type === 'link' && f.thumbUrl) {
    const thumbSrc = escapeHtml(location.origin + f.thumbUrl);
    return '<a class="gallery-cell" href="' + safeUrl + '" target="_blank" title="' + title + '">' +
      '<img class="link-thumb" loading="lazy" src="' + thumbSrc + '" data-emoji="' + emoji + '" data-ext="' + ext + '">' +
      '<div class="cell-name">' + title + '</div></a>';
  }
  return '<a class="gallery-cell" href="' + safeUrl + '" target="_blank" title="' + title + '">' +
    '<div class="type-tile"><span class="emoji">' + emoji + '</span><span class="ext">' + ext + '</span></div>' +
    '<div class="cell-name">' + title + '</div></a>';
}

function dayGroupHtml(g, gi) {
  return '<div class="gallery-day" data-group-index="' + gi + '">' +
    '<div class="gallery-day-header">' + fmtDayHeader(g.date) + '</div>' +
    '<div class="gallery-grid">' + g.files.map(cellHtml).join('') + '</div>' +
    '</div>';
}

let dayGroups = [];
let renderedCount = 0;
let sentinelObserver = null;
let scrollHandler = null;
const BATCH_GROUPS = 12;

function wireGalleryCells() {
  galleryMain.querySelectorAll('a.is-image').forEach((el) => {
    el.onclick = (e) => {
      e.preventDefault();
      const filtered = activeType === 'all' ? allFiles : allFiles.filter((f) => f.type === activeType);
      const imagesOnly = filtered.filter((f) => f.type === 'image');
      const idx = imagesOnly.findIndex((f) => f.key === el.dataset.key);
      openLightbox(imagesOnly, idx);
    };
  });
}

function renderUpTo(targetCount) {
  if (targetCount <= renderedCount) return;
  const sentinel = document.getElementById('scrollSentinel');
  const temp = document.createElement('div');
  let html = '';
  for (let i = renderedCount; i < targetCount; i++) html += dayGroupHtml(dayGroups[i], i);
  temp.innerHTML = html;
  const frag = document.createDocumentFragment();
  while (temp.firstChild) frag.appendChild(temp.firstChild);
  if (sentinel) galleryMain.insertBefore(frag, sentinel);
  else galleryMain.appendChild(frag);
  renderedCount = targetCount;
  wireGalleryCells();
}

function render() {
  renderTypeFilters();

  const filtered = activeType === 'all' ? allFiles : allFiles.filter((f) => f.type === activeType);

  if (sentinelObserver) sentinelObserver.disconnect();
  if (scrollHandler) window.removeEventListener('scroll', scrollHandler);

  if (!filtered.length) {
    galleryMain.innerHTML = '<p class="sub">No files' + (activeType === 'all' ? ' yet.' : ' of this type.') + '</p>';
    scrubberTrack.innerHTML = '';
    return;
  }

  dayGroups = [];
  let currentKey = null;
  filtered.forEach((f) => {
    const dayKey = localDayKey(f.uploaded);
    if (dayKey !== currentKey) {
      dayGroups.push({ date: f.uploaded, files: [] });
      currentKey = dayKey;
    }
    dayGroups[dayGroups.length - 1].files.push(f);
  });

  renderedCount = 0;
  galleryMain.innerHTML = '';
  renderUpTo(Math.min(BATCH_GROUPS, dayGroups.length));

  const sentinel = document.createElement('div');
  sentinel.id = 'scrollSentinel';
  galleryMain.appendChild(sentinel);
  sentinelObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && renderedCount < dayGroups.length) {
      renderUpTo(Math.min(renderedCount + BATCH_GROUPS, dayGroups.length));
    }
  });
  sentinelObserver.observe(sentinel);

  buildScrubber(dayGroups.length);
}

function buildScrubber(totalGroups) {
  scrubberTrack.innerHTML = '';
  if (totalGroups < 2) return;

  const yearFirstIndex = new Map();
  dayGroups.forEach((g, i) => {
    const year = String(new Date(g.date).getFullYear());
    if (!yearFirstIndex.has(year)) yearFirstIndex.set(year, i);
  });

  const labels = [];
  yearFirstIndex.forEach((idx, year) => {
    const pct = (idx / totalGroups) * 100;
    const tick = document.createElement('div');
    tick.className = 'scrubber-tick';
    tick.style.top = pct + '%';
    scrubberTrack.appendChild(tick);

    const label = document.createElement('div');
    label.className = 'scrubber-label';
    label.textContent = year;
    label.style.top = pct + '%';
    label.dataset.groupIndex = idx;
    label.dataset.year = year;
    scrubberTrack.appendChild(label);
    labels.push(label);
  });

  const thumb = document.createElement('div');
  thumb.className = 'scrubber-thumb';
  scrubberTrack.appendChild(thumb);

  function scrollToGroup(idx) {
    if (idx >= renderedCount) renderUpTo(Math.min(idx + 1, dayGroups.length));
    const el = galleryMain.querySelector('.gallery-day[data-group-index="' + idx + '"]');
    if (el) el.scrollIntoView({ block: 'start' });
  }

  function handlePointer(clientY) {
    const rect = scrubberTrack.getBoundingClientRect();
    let pct = (clientY - rect.top) / rect.height;
    pct = Math.min(Math.max(pct, 0), 1);
    thumb.style.top = (pct * 100) + '%';
    const idx = Math.min(totalGroups - 1, Math.floor(pct * totalGroups));
    scrollToGroup(idx);
  }

  let dragging = false;
  scrubberTrack.onpointerdown = (e) => {
    dragging = true;
    handlePointer(e.clientY);
    scrubberTrack.setPointerCapture(e.pointerId);
  };
  scrubberTrack.onpointermove = (e) => { if (dragging) handlePointer(e.clientY); };
  scrubberTrack.onpointerup = () => { dragging = false; };
  scrubberTrack.onpointercancel = () => { dragging = false; };

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const groups = [...galleryMain.querySelectorAll('.gallery-day')];
      let currentIdx = 0;
      for (const g of groups) {
        if (g.getBoundingClientRect().top <= 60) currentIdx = Number(g.dataset.groupIndex);
        else break;
      }
      thumb.style.top = ((currentIdx / totalGroups) * 100) + '%';
      let best = null, bestIdx = -1;
      labels.forEach((l) => {
        const li = Number(l.dataset.groupIndex);
        l.classList.remove('active');
        l.textContent = l.dataset.year;
        if (li <= currentIdx && li > bestIdx) { bestIdx = li; best = l; }
      });
      if (best) {
        best.classList.add('active');
        best.textContent = fmtMonthYear(dayGroups[currentIdx].date);
      }
    });
  }
  scrollHandler = onScroll;
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

${QUICK_ADD_JS}

load();
</script>
</body>
</html>`;

const ID_ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; // no 0/O or 1/I/L — easy to read and type
function randomId() {
  const datePart = new Intl.DateTimeFormat('en-CA', { timeZone: 'Australia/Brisbane' })
    .format(new Date())
    .replace(/-/g, '');
  const bytes = crypto.getRandomValues(new Uint8Array(10));
  const randPart = [...bytes].map((b) => ID_ALPHABET[b % ID_ALPHABET.length]).join('');
  return datePart + '-' + randPart;
}

function sanitizeFilename(name) {
  return name.replace(/[\/\\]/g, '_').slice(-150) || 'file';
}

function escapeHtmlServer(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function dedupeFilename(used, filename) {
  let name = filename;
  let i = 2;
  while (used.has(name)) {
    const dot = filename.lastIndexOf('.');
    name = dot > 0 ? filename.slice(0, dot) + ' (' + i + ')' + filename.slice(dot) : filename + ' (' + i + ')';
    i++;
  }
  used.add(name);
  return name;
}

// Also sent to the browser as source (see SWITCH_TAB_JS), so keep it self-contained.
function clampCaption(raw) {
  const str = (raw || '').trim();
  if (!str) return '';
  const encoder = new TextEncoder();
  let result = '';
  let bytes = 0;
  let chars = 0;
  let wide = false;
  for (const ch of str) {
    if (chars >= CAPTION_MAX_CHARS) break;
    const chBytes = encoder.encode(ch).length;
    if (bytes + chBytes > CAPTION_MAX_BYTES) break;
    // R2 counts a metadata value at 2 bytes per UTF-16 unit, English letters included,
    // as soon as it holds one character outside Latin-1 (e.g. Chinese or an emoji).
    wide = wide || ch.codePointAt(0) > 0xff;
    if (wide && (result.length + ch.length) * 2 > CAPTION_MAX_BYTES) break;
    result += ch;
    bytes += chBytes;
    chars++;
  }
  // A wide character can only be reached while the text so far still fits at 2 bytes per
  // unit, so the result is always within budget whichever way R2 counts it.
  return result;
}

function captionOverflows(raw) {
  const str = (raw || '').trim();
  return clampCaption(str) !== str;
}

function wrapCaptionHtml(text) {
  return '<!doctype html><html><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>Caption</title>' +
    '<style>body{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",system-ui,sans-serif;max-width:700px;margin:40px auto;padding:0 20px;line-height:1.6;color:#1d1d1f;white-space:pre-wrap;}' +
    '@media (prefers-color-scheme:dark){body{color:#f5f5f7;background:#1c1c1e;}}</style>' +
    '</head><body>' + escapeHtmlServer(text) + '</body></html>';
}

const LINK_CONTENT_TYPE = 'text/x-quickshare-link';

async function discoverOgImage(url) {
  if (!url) return null;
  let hostname;
  try { hostname = new URL(url).hostname; } catch (e) { return null; }
  const faviconFallback = 'https://www.google.com/s2/favicons?sz=128&domain=' + encodeURIComponent(hostname);

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; quickshare-preview)' },
    });
    clearTimeout(timeout);
    if (!res.ok) return faviconFallback;

    let found = null;
    const rewriter = new HTMLRewriter().on('meta', {
      element(el) {
        if (found) return;
        const prop = (el.getAttribute('property') || el.getAttribute('name') || '').toLowerCase();
        if (prop === 'og:image' || prop === 'twitter:image') {
          const content = el.getAttribute('content');
          if (content) found = content;
        }
      },
    });
    await rewriter.transform(res).arrayBuffer();

    if (found && !/^https?:\/\//i.test(found)) {
      try { found = new URL(found, url).toString(); } catch (e) { found = null; }
    }
    // ogImage may end up holding an actual og:image/twitter:image, or this favicon fallback
    return found || faviconFallback;
  } catch (e) {
    return faviconFallback;
  }
}

function normalizeLinkUrl(raw) {
  let str = (raw || '').trim();
  if (!str) return null;
  if (!/^https?:\/\//i.test(str)) str = 'https://' + str;
  try {
    const u = new URL(str);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    return u.toString();
  } catch (e) {
    return null;
  }
}

function checkToken(request, env) {
  const token = request.headers.get('x-upload-token') || '';
  return !!env.UPLOAD_TOKEN && token === env.UPLOAD_TOKEN;
}

function checkLockToken(request, env) {
  const token = request.headers.get('x-lock-token') || '';
  return !!env.LOCK_TOKEN && token === env.LOCK_TOKEN;
}

async function listAllObjects(bucket) {
  let cursor;
  const objects = [];
  do {
    const res = await bucket.list({ cursor, limit: 1000, include: ['httpMetadata', 'customMetadata'] });
    objects.push(...res.objects);
    cursor = res.truncated ? res.cursor : undefined;
  } while (cursor);
  return objects;
}

async function listEntryFiles(bucket, id) {
  let cursor;
  const objects = [];
  do {
    const res = await bucket.list({ prefix: id + '/', cursor, limit: 1000, include: ['httpMetadata', 'customMetadata'] });
    objects.push(...res.objects);
    cursor = res.truncated ? res.cursor : undefined;
  } while (cursor);
  return objects.filter((o) => !o.key.endsWith('/_manifest.json') && !o.key.includes('/_thumb/'));
}

const GRACE_MS = 7 * 24 * 60 * 60 * 1000;
const PENDING_KEY = '_system/pending-deletes.json';

async function getPendingDeletes(bucket) {
  const obj = await bucket.get(PENDING_KEY);
  if (!obj) return [];
  try {
    return JSON.parse(await obj.text());
  } catch {
    return [];
  }
}

async function putPendingDeletes(bucket, list) {
  if (!list.length) {
    await bucket.delete(PENDING_KEY);
    return;
  }
  await bucket.put(PENDING_KEY, JSON.stringify(list), {
    httpMetadata: { contentType: 'application/json' },
  });
}

const HTML_SANITIZE_REMOVE_TAGS = [
  'script', 'iframe', 'object', 'embed', 'form', 'link', 'base', 'meta', 'noscript', 'template',
];

async function sanitizeHtml(bytes) {
  const rewriter = new HTMLRewriter();
  for (const tag of HTML_SANITIZE_REMOVE_TAGS) {
    rewriter.on(tag, { element(el) { el.remove(); } });
  }
  rewriter.on('*', {
    element(el) {
      for (const [name] of [...el.attributes]) {
        if (name.toLowerCase().startsWith('on')) el.removeAttribute(name);
      }
      const href = el.getAttribute('href');
      if (href && /^\s*(javascript|data):/i.test(href)) el.removeAttribute('href');
      const src = el.getAttribute('src');
      // data: is safe for <img> (no script execution in that context); still block it elsewhere.
      const isImg = el.tagName.toLowerCase() === 'img';
      const srcPattern = isImg ? /^\s*javascript:/i : /^\s*(javascript|data):/i;
      if (src && srcPattern.test(src)) el.removeAttribute('src');
    },
  });
  // The <meta> strip above (needed to drop http-equiv redirects/CSP overrides) also
  // removes any charset declaration. Without one, browsers must sniff the encoding,
  // and iOS Safari/Chrome guess wrong for non-Latin text where macOS happens to guess
  // right. Re-declare it explicitly since we always re-encode the body as UTF-8 below.
  rewriter.on('head', { element(el) { el.prepend('<meta charset="utf-8">', { html: true }); } });
  const res = rewriter.transform(new Response(bytes, { headers: { 'content-type': 'text/html; charset=utf-8' } }));
  return new Uint8Array(await res.arrayBuffer());
}

async function sendEntryEmail(env, origin, id, files) {
  const isBatch = files.length > 1;
  const link = origin + (isBatch ? '/b/' + id : ('/f/' + id + '/' + encodeURIComponent(files[0].name)));
  const subject = 'quickshare: ' + (isBatch ? 'batch of ' + files.length + ' files' : files[0].name);

  const itemsHtml = files.map((f) => {
    const url = origin + '/f/' + id + '/' + encodeURIComponent(f.name);
    const isLink = f.type === LINK_CONTENT_TYPE;
    const isImage = (f.type || '').startsWith('image/');
    const preview = isImage
      ? '<img src="' + url + '" style="max-width:100%;border-radius:8px;display:block;margin-bottom:8px;">'
      : '';
    const nameDisplay = (isLink ? '🔗 ' : '') + escapeHtmlServer(f.name) +
      (f.caption ? ' — ' + escapeHtmlServer(f.caption) : '');
    return (
      '<div style="background:#f5f5f7;border-radius:10px;padding:14px 16px;margin-bottom:10px;' +
      'font-family:-apple-system,BlinkMacSystemFont,sans-serif;">' +
      preview +
      '<div style="display:flex;align-items:center;gap:10px;">' +
      '<div style="flex:1;font-size:14px;color:#1d1d1f;">' + nameDisplay + '</div>' +
      '<a href="' + url + '" style="background:#e8e8ed;color:#1d1d1f;padding:6px 14px;border-radius:8px;' +
      'font-size:13px;font-weight:600;text-decoration:none;white-space:nowrap;">Open</a>' +
      '</div></div>'
    );
  }).join('');

  const html =
    '<p style="font-family:ui-monospace,monospace;font-size:13px;color:#1d1d1f;margin:0 0 4px;">' +
    'ID: ' + escapeHtmlServer(id) + '</p>' +
    '<p style="font-family:-apple-system,BlinkMacSystemFont,sans-serif;margin:0 0 14px;">' +
    '<a href="' + link + '">' + link + '</a></p>' +
    itemsHtml;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + env.RESEND_API_KEY,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from: 'quickshare <quickshare@1000600.xyz>',
      to: ['zzpy20@gmail.com'],
      subject,
      html,
    }),
  });
  if (!res.ok) throw new Error('Resend API error: ' + res.status);
}

async function runCleanup(env) {
  const pending = await getPendingDeletes(env.SHARE_R2);
  const now = Date.now();
  const due = pending.filter((p) => p.deleteAt <= now);
  const remaining = pending.filter((p) => p.deleteAt > now);
  if (due.length) {
    const dueKeys = due.map((p) => p.key);
    await env.SHARE_R2.delete(dueKeys);
    await cleanupManifests(env.SHARE_R2, dueKeys);
  }
  await putPendingDeletes(env.SHARE_R2, remaining);
}

async function cleanupManifests(bucket, deletedKeys) {
  const ids = new Set();
  for (const key of deletedKeys) {
    if (key.endsWith('/_manifest.json')) continue;
    const slash = key.indexOf('/');
    if (slash > 0) ids.add(key.slice(0, slash));
  }
  for (const id of ids) {
    const manifestKey = id + '/_manifest.json';
    const obj = await bucket.get(manifestKey);
    if (!obj) continue;
    const manifest = JSON.parse(await obj.text());
    const remaining = manifest.filter((m) => !deletedKeys.includes(id + '/' + m.name));
    if (remaining.length <= 1) {
      await bucket.delete(manifestKey);
    } else if (remaining.length !== manifest.length) {
      await bucket.put(manifestKey, JSON.stringify(remaining), {
        httpMetadata: { contentType: 'application/json' },
      });
    }
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (request.method === 'GET' && pathname === '/') {
      return new Response(PAGE, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
    }

    if (request.method === 'POST' && pathname === '/upload') {
      if (!checkToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401 });
      }

      const form = await request.formData();
      const incoming = form.getAll('file').filter((f) => typeof f !== 'string');
      const linksRaw = form.get('links');
      const links = typeof linksRaw === 'string'
        ? linksRaw.split('\n').map(normalizeLinkUrl).filter(Boolean)
        : [];
      if (!incoming.length && !links.length) {
        return Response.json({ error: 'nothing to upload' }, { status: 400 });
      }

      const tagsRaw = form.get('tags');
      const captionRaw = form.get('caption');
      const tags = typeof tagsRaw === 'string'
        ? [...new Set(tagsRaw.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean))]
        : [];
      const captionRawTrimmed = typeof captionRaw === 'string' ? captionRaw.trim() : '';
      const caption = clampCaption(captionRawTrimmed);
      const captionIsLong = captionOverflows(captionRawTrimmed);
      const baseMetadata = { createdAt: new Date().toISOString() };
      if (tags.length) baseMetadata.tags = tags.join(',');
      if (caption) baseMetadata.caption = caption;

      const id = randomId();
      const used = new Set(['_manifest.json']);
      const manifest = [];

      for (let i = 0; i < incoming.length; i++) {
        const file = incoming[i];
        const name = dedupeFilename(used, sanitizeFilename(file.name || 'file'));
        const type = file.type || 'application/octet-stream';
        let body = file.stream();
        let size = file.size;
        let storedType = type;
        if (type === 'text/html') {
          body = await sanitizeHtml(await file.arrayBuffer());
          size = body.byteLength;
          storedType = 'text/html; charset=utf-8';
        }
        await env.SHARE_R2.put(id + '/' + name, body, {
          httpMetadata: { contentType: storedType },
          customMetadata: baseMetadata,
        });
        manifest.push({ name, type, size });
      }

      for (const url of links) {
        let host;
        try { host = new URL(url).hostname.replace(/^www\./, ''); } catch (e) { host = 'link'; }
        const name = dedupeFilename(used, sanitizeFilename(host || 'link'));
        const customMetadata = Object.assign({}, baseMetadata, { linkTarget: url });
        let linkBody = url;
        if (captionIsLong) {
          linkBody = wrapCaptionHtml(captionRawTrimmed);
          customMetadata.captionFull = '1';
        }
        await env.SHARE_R2.put(id + '/' + name, linkBody, {
          httpMetadata: { contentType: LINK_CONTENT_TYPE },
          customMetadata,
        });
        manifest.push({ name, type: LINK_CONTENT_TYPE, size: url.length, linkTarget: url });
      }

      if (manifest.length > 1) {
        await env.SHARE_R2.put(id + '/_manifest.json', JSON.stringify(manifest), {
          httpMetadata: { contentType: 'application/json' },
        });
      }

      return Response.json({
        files: manifest.map((m) => ({
          name: m.name,
          key: id + '/' + m.name,
          url: '/f/' + id + '/' + encodeURIComponent(m.name),
          linkTarget: m.linkTarget || null,
        })),
        batchUrl: manifest.length > 1 ? '/b/' + id : null,
      });
    }

    if (request.method === 'GET' && pathname === '/admin') {
      return new Response(ADMIN_PAGE, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
    }

    if (request.method === 'GET' && pathname === '/gallery') {
      return new Response(GALLERY_PAGE, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
    }

    if (request.method === 'GET' && pathname === '/admin/tags') {
      if (!checkToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401, headers: { 'cache-control': 'private, no-store' } });
      }
      const objects = await listAllObjects(env.SHARE_R2);
      const tagSet = new Set();
      objects.forEach((o) => {
        const cm = o.customMetadata || {};
        if (cm.tags) cm.tags.split(',').forEach((t) => { if (t) tagSet.add(t); });
      });
      return Response.json({ tags: [...tagSet].sort() }, { headers: { 'cache-control': 'private, no-store' } });
    }

    if (request.method === 'GET' && pathname === '/admin/list') {
      if (!checkToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401, headers: { 'cache-control': 'private, no-store' } });
      }
      ctx.waitUntil(runCleanup(env));
      const canSeeLocked = checkLockToken(request, env);
      const objects = await listAllObjects(env.SHARE_R2);
      const files = objects
        .filter((o) => !o.key.endsWith('/_manifest.json') && !o.key.startsWith('_system/') && !o.key.includes('/_thumb/'))
        .map((o) => {
          const slash = o.key.indexOf('/');
          const id = o.key.slice(0, slash);
          const name = o.key.slice(slash + 1);
          const cm = o.customMetadata || {};
          const contentType = o.httpMetadata && o.httpMetadata.contentType;
          return {
            key: o.key,
            id,
            name,
            size: o.size,
            uploaded: cm.createdAt || o.uploaded,
            contentType,
            url: '/f/' + id + '/' + encodeURIComponent(name),
            thumbUrl: (contentType && contentType.startsWith('image/')) || contentType === LINK_CONTENT_TYPE
              ? '/f/' + id + '/_thumb/' + encodeURIComponent(name)
              : null,
            tags: cm.tags ? cm.tags.split(',').filter(Boolean) : [],
            caption: cm.caption || '',
            captionFull: cm.captionFull === '1',
            captionUrl: cm.captionFull === '1' ? '/caption/' + id + '/' + encodeURIComponent(name) : null,
            linkTarget: cm.linkTarget || null,
            highlighted: cm.highlighted === '1',
            archived: cm.archived === '1',
            locked: cm.locked === '1',
          };
        })
        .filter((f) => canSeeLocked || !f.locked);
      const batchIds = objects
        .filter((o) => o.key.endsWith('/_manifest.json'))
        .map((o) => o.key.slice(0, o.key.indexOf('/')));
      const pending = await getPendingDeletes(env.SHARE_R2);
      return Response.json({ files, batchIds, pending }, { headers: { 'cache-control': 'private, no-store' } });
    }

    if (request.method === 'POST' && pathname === '/admin/delete') {
      if (!checkToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401 });
      }
      const { keys } = await request.json();
      if (!Array.isArray(keys) || !keys.length) {
        return Response.json({ error: 'no keys' }, { status: 400 });
      }
      await env.SHARE_R2.delete(keys);
      await cleanupManifests(env.SHARE_R2, keys);
      return Response.json({ ok: true });
    }

    if (request.method === 'POST' && pathname === '/admin/combine') {
      if (!checkToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401 });
      }
      const { targetId, sourceIds } = await request.json();
      const ids = Array.isArray(sourceIds) ? [...new Set(sourceIds)].filter((id) => id && id !== targetId) : [];
      if (!targetId || !ids.length) {
        return Response.json({ error: 'targetId and sourceIds required' }, { status: 400 });
      }

      const targetFiles = await listEntryFiles(env.SHARE_R2, targetId);
      const used = new Set(['_manifest.json', ...targetFiles.map((o) => o.key.slice(targetId.length + 1))]);
      const manifest = targetFiles.map((o) => ({
        name: o.key.slice(targetId.length + 1),
        type: o.httpMetadata && o.httpMetadata.contentType,
        size: o.size,
        linkTarget: (o.customMetadata && o.customMetadata.linkTarget) || undefined,
      }));

      for (const o of targetFiles) {
        if (!o.customMetadata || o.customMetadata.archived !== '1') continue;
        const object = await env.SHARE_R2.get(o.key);
        if (!object) continue;
        const cm = Object.assign({}, object.customMetadata);
        delete cm.archived;
        await env.SHARE_R2.put(o.key, object.body, {
          httpMetadata: object.httpMetadata,
          customMetadata: cm,
        });
      }

      for (const id of ids) {
        const sourceFiles = await listEntryFiles(env.SHARE_R2, id);
        for (const o of sourceFiles) {
          const object = await env.SHARE_R2.get(o.key);
          if (!object) continue;

          const oldName = o.key.slice(id.length + 1);
          const newName = dedupeFilename(used, sanitizeFilename(oldName));
          const newKey = targetId + '/' + newName;

          const cm = Object.assign({}, object.customMetadata);
          delete cm.archived;

          await env.SHARE_R2.put(newKey, object.body, {
            httpMetadata: object.httpMetadata,
            customMetadata: cm,
          });

          await env.SHARE_R2.delete(o.key);

          manifest.push({
            name: newName,
            type: object.httpMetadata && object.httpMetadata.contentType,
            size: object.size,
            linkTarget: (object.customMetadata && object.customMetadata.linkTarget) || undefined,
          });
        }
        await env.SHARE_R2.delete(id + '/_manifest.json');
      }

      await env.SHARE_R2.put(targetId + '/_manifest.json', JSON.stringify(manifest), {
        httpMetadata: { contentType: 'application/json' },
      });

      return Response.json({ ok: true, batchUrl: '/b/' + targetId, fileCount: manifest.length });
    }

    if (request.method === 'POST' && pathname === '/admin/email-entry') {
      if (!checkToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401 });
      }
      const { id } = await request.json();
      if (!id) {
        return Response.json({ error: 'id required' }, { status: 400 });
      }
      const objects = await listEntryFiles(env.SHARE_R2, id);
      if (!objects.length) {
        return Response.json({ error: 'entry not found' }, { status: 404 });
      }
      const files = objects.map((o) => ({
        name: o.key.slice(id.length + 1),
        caption: (o.customMetadata && o.customMetadata.caption) || '',
        type: (o.httpMetadata && o.httpMetadata.contentType) || '',
      }));
      try {
        await sendEntryEmail(env, url.origin, id, files);
      } catch (e) {
        return Response.json({ error: e.message }, { status: 502 });
      }
      return Response.json({ ok: true });
    }

    if (request.method === 'POST' && pathname === '/admin/regenerate') {
      if (!checkToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401 });
      }
      const { key } = await request.json();
      if (!key) return Response.json({ error: 'no key' }, { status: 400 });

      const object = await env.SHARE_R2.get(key);
      if (!object) return Response.json({ error: 'not found' }, { status: 404 });

      const slash = key.indexOf('/');
      const name = key.slice(slash + 1);
      const newId = randomId();
      const newKey = newId + '/' + name;

      const cm = Object.assign({}, object.customMetadata);
      if (!cm.createdAt) cm.createdAt = object.uploaded.toISOString();

      await env.SHARE_R2.put(newKey, object.body, {
        httpMetadata: object.httpMetadata,
        customMetadata: cm,
      });

      const pending = await getPendingDeletes(env.SHARE_R2);
      pending.push({ key, deleteAt: Date.now() + GRACE_MS });
      await putPendingDeletes(env.SHARE_R2, pending);

      return Response.json({ url: '/f/' + newId + '/' + encodeURIComponent(name), oldExpiresAt: Date.now() + GRACE_MS });
    }

    if (request.method === 'POST' && pathname === '/admin/remove-tag') {
      if (!checkToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401 });
      }
      const { key, tag } = await request.json();
      if (!key || !tag) return Response.json({ error: 'missing key or tag' }, { status: 400 });

      const object = await env.SHARE_R2.get(key);
      if (!object) return Response.json({ error: 'not found' }, { status: 404 });

      const target = String(tag).trim().toLowerCase();
      const cm = Object.assign({}, object.customMetadata);
      if (!cm.createdAt) cm.createdAt = object.uploaded.toISOString();
      const tags = cm.tags ? cm.tags.split(',').filter((t) => t && t !== target) : [];
      if (tags.length) cm.tags = tags.join(',');
      else delete cm.tags;

      await env.SHARE_R2.put(key, object.body, {
        httpMetadata: object.httpMetadata,
        customMetadata: cm,
      });

      return Response.json({ ok: true, tags });
    }

    if (request.method === 'POST' && pathname === '/admin/rename-tag') {
      if (!checkToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401 });
      }
      const { oldTag, newTag } = await request.json();
      const from = String(oldTag || '').trim().toLowerCase();
      const to = String(newTag || '').trim().toLowerCase();
      if (!from || !to) return Response.json({ error: 'missing oldTag or newTag' }, { status: 400 });
      if (from === to) return Response.json({ ok: true, count: 0 });

      const objects = await listAllObjects(env.SHARE_R2);
      let count = 0;
      for (const o of objects) {
        const existing = o.customMetadata || {};
        if (!existing.tags) continue;
        const tags = existing.tags.split(',').filter(Boolean);
        if (!tags.includes(from)) continue;

        const object = await env.SHARE_R2.get(o.key);
        if (!object) continue;
        const cm = Object.assign({}, object.customMetadata);
        const renamed = [...new Set(tags.map((t) => (t === from ? to : t)))];
        cm.tags = renamed.join(',');
        await env.SHARE_R2.put(o.key, object.body, {
          httpMetadata: object.httpMetadata,
          customMetadata: cm,
        });
        count++;
      }
      return Response.json({ ok: true, count });
    }

    if (request.method === 'POST' && pathname === '/admin/set-caption') {
      if (!checkToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401 });
      }
      const { key, caption } = await request.json();
      if (!key) return Response.json({ error: 'no key' }, { status: 400 });

      const object = await env.SHARE_R2.get(key);
      if (!object) return Response.json({ error: 'not found' }, { status: 404 });

      const rawCaption = typeof caption === 'string' ? caption.trim() : '';
      const trimmed = clampCaption(rawCaption);
      const cm = Object.assign({}, object.customMetadata);
      if (!cm.createdAt) cm.createdAt = object.uploaded.toISOString();
      if (trimmed) cm.caption = trimmed;
      else delete cm.caption;

      const isLink = !!cm.linkTarget;
      const overflow = isLink && captionOverflows(rawCaption);
      let body = object.body;
      if (overflow) {
        body = wrapCaptionHtml(rawCaption);
        cm.captionFull = '1';
      } else if (isLink) {
        // Normalize link entries back to their plain URL body (undoes a previous overflow save).
        body = cm.linkTarget;
        delete cm.captionFull;
      }

      await env.SHARE_R2.put(key, body, {
        httpMetadata: isLink ? { contentType: LINK_CONTENT_TYPE } : object.httpMetadata,
        customMetadata: cm,
      });

      return Response.json({ ok: true, caption: trimmed, captionFull: !!overflow });
    }

    if (request.method === 'POST' && pathname === '/admin/update-page') {
      if (!checkToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401 });
      }
      const { key, html } = await request.json();
      if (!key || typeof html !== 'string') return Response.json({ error: 'missing key or html' }, { status: 400 });

      const object = await env.SHARE_R2.get(key);
      if (!object) return Response.json({ error: 'not found' }, { status: 404 });

      const contentType = (object.httpMetadata && object.httpMetadata.contentType) || '';
      if (!contentType.startsWith('text/html')) {
        return Response.json({ error: 'not an editable page' }, { status: 400 });
      }

      const cm = Object.assign({}, object.customMetadata);
      if (!cm.createdAt) cm.createdAt = object.uploaded.toISOString();

      const sanitized = await sanitizeHtml(new TextEncoder().encode(html));

      await env.SHARE_R2.put(key, sanitized, {
        httpMetadata: object.httpMetadata,
        customMetadata: cm,
      });

      return Response.json({ ok: true });
    }

    if (request.method === 'POST' && pathname === '/admin/set-highlight') {
      if (!checkToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401 });
      }
      const { key, highlighted } = await request.json();
      if (!key) return Response.json({ error: 'no key' }, { status: 400 });

      const object = await env.SHARE_R2.get(key);
      if (!object) return Response.json({ error: 'not found' }, { status: 404 });

      const cm = Object.assign({}, object.customMetadata);
      if (!cm.createdAt) cm.createdAt = object.uploaded.toISOString();
      if (highlighted) cm.highlighted = '1';
      else delete cm.highlighted;

      await env.SHARE_R2.put(key, object.body, {
        httpMetadata: object.httpMetadata,
        customMetadata: cm,
      });

      return Response.json({ ok: true, highlighted: !!highlighted });
    }

    if (request.method === 'POST' && pathname === '/admin/set-archived') {
      if (!checkToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401 });
      }
      const { ids, archived } = await request.json();
      if (!Array.isArray(ids) || !ids.length) {
        return Response.json({ error: 'no ids' }, { status: 400 });
      }
      let count = 0;
      for (const id of ids) {
        const files = await listEntryFiles(env.SHARE_R2, id);
        for (const o of files) {
          const object = await env.SHARE_R2.get(o.key);
          if (!object) continue;
          const cm = Object.assign({}, object.customMetadata);
          if (!cm.createdAt) cm.createdAt = object.uploaded.toISOString();
          if (archived) cm.archived = '1';
          else delete cm.archived;
          await env.SHARE_R2.put(o.key, object.body, {
            httpMetadata: object.httpMetadata,
            customMetadata: cm,
          });
          count++;
        }
      }
      return Response.json({ ok: true, archived: !!archived, count });
    }

    if (request.method === 'POST' && pathname === '/admin/set-locked') {
      if (!checkToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401 });
      }
      const { ids, locked } = await request.json();
      if (!Array.isArray(ids) || !ids.length) {
        return Response.json({ error: 'no ids' }, { status: 400 });
      }
      if (!locked && !checkLockToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401 });
      }
      let count = 0;
      for (const id of ids) {
        const files = await listEntryFiles(env.SHARE_R2, id);
        for (const o of files) {
          const object = await env.SHARE_R2.get(o.key);
          if (!object) continue;
          const cm = Object.assign({}, object.customMetadata);
          if (!cm.createdAt) cm.createdAt = object.uploaded.toISOString();
          if (locked) cm.locked = '1';
          else delete cm.locked;
          await env.SHARE_R2.put(o.key, object.body, {
            httpMetadata: object.httpMetadata,
            customMetadata: cm,
          });
          count++;
        }
      }
      return Response.json({ ok: true, locked: !!locked, count });
    }

    if (request.method === 'POST' && pathname === '/admin/verify-lock') {
      if (!checkToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401 });
      }
      if (!checkLockToken(request, env)) {
        return Response.json({ error: 'wrong password' }, { status: 401 });
      }
      return Response.json({ ok: true });
    }

    if (request.method === 'POST' && pathname === '/admin/clear-favicon-cache') {
      if (!checkToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401 });
      }
      const objects = await listAllObjects(env.SHARE_R2);
      let count = 0;
      for (const o of objects) {
        const ct = o.httpMetadata && o.httpMetadata.contentType;
        const cm = o.customMetadata || {};
        if (ct !== LINK_CONTENT_TYPE || cm.ogImage !== '') continue;
        const object = await env.SHARE_R2.get(o.key);
        if (!object) continue;
        const newCm = Object.assign({}, object.customMetadata);
        delete newCm.ogImage;
        await env.SHARE_R2.put(o.key, object.body, {
          httpMetadata: object.httpMetadata,
          customMetadata: newCm,
        });
        count++;
      }
      return Response.json({ ok: true, count });
    }

    if (request.method === 'POST' && pathname === '/admin/add-tag') {
      if (!checkToken(request, env)) {
        return Response.json({ error: 'unauthorized' }, { status: 401 });
      }
      const { key, tag } = await request.json();
      if (!key || !tag) return Response.json({ error: 'missing key or tag' }, { status: 400 });

      const target = String(tag).trim().toLowerCase();
      if (!target) return Response.json({ error: 'empty tag' }, { status: 400 });

      const object = await env.SHARE_R2.get(key);
      if (!object) return Response.json({ error: 'not found' }, { status: 404 });

      const cm = Object.assign({}, object.customMetadata);
      if (!cm.createdAt) cm.createdAt = object.uploaded.toISOString();
      const tags = cm.tags ? cm.tags.split(',').filter(Boolean) : [];
      if (!tags.includes(target)) tags.push(target);
      cm.tags = tags.join(',');

      await env.SHARE_R2.put(key, object.body, {
        httpMetadata: object.httpMetadata,
        customMetadata: cm,
      });

      return Response.json({ ok: true, tags });
    }

    if (request.method === 'GET' && pathname.startsWith('/b/')) {
      const id = pathname.slice(3).replace(/\/$/, '');
      const manifestObj = await env.SHARE_R2.get(id + '/_manifest.json');
      if (!manifestObj) return new Response('Not found', { status: 404 });
      const manifest = JSON.parse(await manifestObj.text());
      return new Response(batchPage(id, manifest), {
        headers: { 'content-type': 'text/html; charset=utf-8' },
      });
    }

    if (request.method === 'GET' && pathname.startsWith('/f/')) {
      const key = decodeURIComponent(pathname.slice(3));
      if (key.endsWith('/_manifest.json') || key.startsWith('_system/')) {
        return new Response('Not found', { status: 404 });
      }

      const keyParts = key.split('/');
      if (keyParts.length === 3 && keyParts[1] === '_thumb') {
        const originalKey = keyParts[0] + '/' + keyParts[2];
        const original = await env.SHARE_R2.get(originalKey);
        const ct = original && original.httpMetadata && original.httpMetadata.contentType;
        if (!original) {
          return new Response('Not found', { status: 404 });
        }

        if (ct === LINK_CONTENT_TYPE) {
          const cm = original.customMetadata || {};
          let ogImage = cm.ogImage;
          if (ogImage === undefined) {
            ogImage = (await discoverOgImage(cm.linkTarget)) || '';
            await env.SHARE_R2.put(originalKey, original.body, {
              httpMetadata: original.httpMetadata,
              customMetadata: Object.assign({}, cm, { ogImage }),
            });
          }
          if (!ogImage) {
            return new Response('Not found', { status: 404 });
          }
          try {
            const imgRes = await fetch(ogImage, {
              headers: { 'user-agent': 'Mozilla/5.0 (compatible; quickshare-preview)' },
            });
            const imgCt = imgRes.headers.get('content-type') || '';
            // Google's favicon service can return a fallback icon on a non-2xx status —
            // trust the content-type, not the status code, to decide if we got an image.
            if (!imgRes.body || !imgCt.startsWith('image/')) return new Response('Not found', { status: 404 });
            return new Response(imgRes.body, {
              headers: { 'content-type': imgCt, 'cache-control': 'public, max-age=86400' },
            });
          } catch (e) {
            return new Response('Not found', { status: 404 });
          }
        }

        if (!ct || !ct.startsWith('image/')) {
          return new Response('Not found', { status: 404 });
        }
        try {
          const transformed = (await env.IMAGES.input(original.body)
            .transform({ width: 400, height: 400, fit: 'scale-down' })
            .output({ format: 'image/webp', quality: 75 })).response();
          return new Response(transformed.body, {
            headers: { ...Object.fromEntries(transformed.headers), 'cache-control': 'public, max-age=31536000, immutable' },
          });
        } catch (e) {
          const fresh = await env.SHARE_R2.get(originalKey);
          if (!fresh) return new Response('Not found', { status: 404 });
          const headers = new Headers();
          fresh.writeHttpMetadata(headers);
          headers.set('cache-control', 'public, max-age=31536000, immutable');
          return new Response(fresh.body, { headers });
        }
      }

      const pending = await getPendingDeletes(env.SHARE_R2);
      const entry = pending.find((p) => p.key === key);
      if (entry && entry.deleteAt <= Date.now()) {
        return new Response('Not found', { status: 404 });
      }

      const object = await env.SHARE_R2.get(key);
      if (!object) return new Response('Not found', { status: 404 });

      const linkTarget = object.customMetadata && object.customMetadata.linkTarget;
      if (linkTarget) {
        return Response.redirect(linkTarget, 302);
      }

      const contentType = (object.httpMetadata && object.httpMetadata.contentType) || '';
      // Saved HTML pages are editable in place (see /admin/update-page), so unlike every
      // other upload they can change after the fact — never let a browser cache one as
      // immutable, or an edit can appear to silently "not save" when reopened.
      const isEditablePage = contentType.startsWith('text/html');
      const headers = new Headers();
      object.writeHttpMetadata(headers);
      headers.set('cache-control', (entry || isEditablePage) ? 'private, no-store' : 'public, max-age=31536000, immutable');
      headers.set('etag', object.httpEtag);
      return new Response(object.body, { headers });
    }

    if (request.method === 'GET' && pathname.startsWith('/caption/')) {
      const key = decodeURIComponent(pathname.slice('/caption/'.length));
      const object = await env.SHARE_R2.get(key);
      if (!object || !object.customMetadata || object.customMetadata.captionFull !== '1') {
        return new Response('Not found', { status: 404 });
      }
      const headers = new Headers();
      headers.set('content-type', 'text/html; charset=utf-8');
      headers.set('cache-control', 'private, no-store');
      return new Response(object.body, { headers });
    }

    return new Response('Not found', { status: 404 });
  },

  // --- Inbound email-to-upload -----------------------------------------
  // Generic part (portable to other apps): validate the sender, then parse
  // the raw MIME message into { subject, attachments }. Everything below
  // that point is quickshare-specific (how/where an attachment is stored).
  async email(message, env, ctx) {
    const allowed = (env.ALLOWED_SENDER_EMAIL || '').toLowerCase();
    const from = (message.from || '').toLowerCase();
    if (!allowed || from !== allowed) {
      message.setReject('Unauthorized sender');
      return;
    }

    let email;
    try {
      const raw = await new Response(message.raw).arrayBuffer();
      email = await PostalMime.parse(raw);
    } catch (e) {
      return;
    }

    const attachments = (email.attachments || []).filter((a) => a.content && a.content.byteLength > 0 && a.disposition !== 'inline');
    if (!attachments.length) return;

    // --- App-specific part: store like a normal /upload -----------------
    const id = randomId();
    const used = new Set(['_manifest.json']);
    const manifest = [];
    const baseMetadata = { createdAt: new Date().toISOString(), tags: 'emailed in' };

    for (const att of attachments) {
      const name = dedupeFilename(used, sanitizeFilename(att.filename || 'attachment'));
      const type = att.mimeType || 'application/octet-stream';
      await env.SHARE_R2.put(id + '/' + name, att.content, {
        httpMetadata: { contentType: type },
        customMetadata: baseMetadata,
      });
      manifest.push({ name, type, size: att.content.byteLength });
    }

    if (manifest.length > 1) {
      await env.SHARE_R2.put(id + '/_manifest.json', JSON.stringify(manifest), {
        httpMetadata: { contentType: 'application/json' },
      });
    }

    try {
      await sendEntryEmail(env, 'https://share.1000600.xyz', id, manifest.map((m) => ({ name: m.name, caption: '', type: m.type })));
    } catch (e) {
      // upload already succeeded even if the notification failed
    }
  },
};
