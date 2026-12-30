// ==UserScript==
// @name         React 4 Football
// @namespace    http://tampermonkey.net/
// @version      12.5.106
// @description  React UI for EA WebApp
// @author       Fernando
// @match        https://www.ea.com/ea-sports-fc/ultimate-team/web-app/*
// @match        https://www.ea.com/*/ea-sports-fc/ultimate-team/web-app/*
// @match        https://www.easports.com/ea-sports-fc/ultimate-team/web-app/*
// @match        https://www.easports.com/*/ea-sports-fc/ultimate-team/web-app/*
// @grant        unsafeWindow
// @grant        GM_getValue
// @downloadURL  https://raw.githubusercontent.com/fernborba/react-4-football/main/dist/react4football.user.js
// @updateURL    https://raw.githubusercontent.com/fernborba/react-4-football/main/dist/react4football.meta.js
// @require      https://unpkg.com/react@18/umd/react.production.min.js
// @require      https://unpkg.com/react-dom@18/umd/react-dom.production.min.js
// @require      https://raw.githubusercontent.com/fernborba/react-4-football/refs/heads/main/dist/index4.js?v=v12.5.106
// ==/UserScript==

(function () {


        let styles = `
body{background-position:center;background-color:#191820;background-repeat:no-repeat;background-size:cover;color:#fcfcfc;font-family:UltimateTeam,sans-serif;font-size:100%;outline:0;position:relative}.field-label{margin-right:.5rem}.r4f-market-btn{background:#1f1f1f;border:1px solid #444;padding:10px 16px;border-radius:6px;cursor:pointer;color:#fff;font-weight:600;transition:background .2s ease}.r4f-floating-btn{position:fixed;top:40px;left:250px;z-index:9999999;background:#1f1f1f;border:1px solid #444;padding:10px 16px;border-radius:6px;cursor:pointer;color:#fff;font-weight:600;transition:background .2s ease}.r4f-floating-btn:hover{background:#333}.r4f-shell{position:fixed;right:86px;bottom:18px;z-index:2147483000;pointer-events:none}.r4f-launcher,.r4f-panel-item{font-family:UltimateTeam,sans-serif}.r4f-launcher{pointer-events:auto;min-width:0;padding:10px 14px;border:1px solid rgba(255,255,255,.18);border-radius:999px;background:linear-gradient(180deg,#222734f5,#12151ffa);box-shadow:0 16px 36px #00000057;color:#f6f7fb;display:flex;align-items:center;gap:10px;cursor:pointer;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);transition:transform .15s ease,border-color .15s ease,filter .15s ease}.r4f-launcher-icon{width:16px;display:inline-flex;flex-direction:column;gap:3px}.r4f-launcher-icon span{display:block;width:100%;height:2px;border-radius:999px;background:linear-gradient(90deg,#fff,#7ce3ff)}.r4f-launcher-copy{display:flex;align-items:baseline;gap:6px}.r4f-launcher:hover{transform:translateY(-1px);border-color:#ffffff52;filter:brightness(1.05)}.r4f-launcher-title{font-size:.86rem;font-weight:700;letter-spacing:.06em;line-height:1.1;text-transform:uppercase}.r4f-launcher-subtitle{font-size:.72rem;color:#ffffffb8}.r4f-panel{pointer-events:auto;position:absolute;right:0;bottom:calc(100% + 12px);width:min(300px,calc(100vw - 24px));max-height:min(70vh,520px);overflow-y:auto;padding:12px;border:1px solid rgba(255,255,255,.12);border-radius:22px;background:#0e1019f5;box-shadow:0 24px 60px #0000006b;display:flex;flex-direction:column;gap:10px;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}.r4f-panel:after{content:"";position:absolute;right:26px;top:100%;width:16px;height:16px;background:#0e1019f5;border-right:1px solid rgba(255,255,255,.12);border-bottom:1px solid rgba(255,255,255,.12);transform:translateY(-8px) rotate(45deg)}.r4f-tab-page{display:grid;gap:14px;width:100%;max-width:980px;margin:0 auto;padding:18px 14px 28px;box-sizing:border-box}.r4f-tab-view{overflow-y:auto}.r4f-native-tab-content{min-height:85%}.r4f-tab-page-header{display:flex;align-items:baseline;justify-content:space-between;gap:10px}.r4f-tab-page-title{margin:0;font-size:1.4rem;color:#f6f7fb}.r4f-tab-page-version{font-size:.82rem;letter-spacing:.08em;text-transform:uppercase;color:#ffffffbf}.r4f-panel-inline{position:static;width:100%;max-height:none;border-radius:18px;box-shadow:none;border-color:#ffffff14;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.r4f-panel-inline:after{content:none}.queue-preset-row{display:flex;gap:.75rem;align-items:flex-end;flex-wrap:wrap;margin-bottom:.75rem}.queue-preset-row select,.queue-preset-row input,.queue-run-controls input[type=number]{background-color:#2d2c36;color:#fcfcfc;min-height:2.4rem;padding:0 8px;border:1px solid #4c4b59;border-radius:6px;font-family:UltimateTeam,sans-serif}.queue-inline-field{display:flex;flex-direction:column;gap:.35rem;font-size:.8rem;color:#c6c6cf}.queue-summary{display:flex;gap:1rem;flex-wrap:wrap;font-size:.85rem;color:#d8d8e3;margin-bottom:.75rem}.r4f-panel-item{width:100%;-webkit-appearance:none;-moz-appearance:none;appearance:none;padding:14px 16px;border:1px solid rgba(255,255,255,.08);border-radius:16px;color:#f5f5f5;display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;line-height:1.15;cursor:pointer;transition:transform .15s ease,border-color .15s ease,filter .15s ease}.r4f-panel-item:hover{transform:translateY(-1px);border-color:#ffffff38;filter:brightness(1.05)}.r4f-panel-item-title{font-size:.98rem}.r4f-panel-item-copy{font-size:.76rem;color:#ffffffc2}.r4f-tool-search-v2{background:linear-gradient(180deg,#4b5f7d,#253244)}.r4f-tool-search-v3{color:#1a1a1a;background:linear-gradient(180deg,#d5dbe3,#7d8b99)}.r4f-tool-search-v3 .r4f-panel-item-copy{color:#1a1a1ac7}.r4f-tool-search-v4{background:linear-gradient(180deg,#b83232,#6f1a1a)}.r4f-tool-sbc{background:linear-gradient(180deg,#313131,#1f1f1f)}.r4f-tool-daily{background:linear-gradient(180deg,#3b9647,#266333)}.r4f-tool-mixed{background:linear-gradient(180deg,#63b5ff,#3279c7)}.r4f-tool-premium{color:#1a1a1a;background:linear-gradient(180deg,#ffe169,#f8c933)}.r4f-tool-fodder{background:linear-gradient(180deg,#ffb85c,#d87522)}.r4f-tool-consumables{background:linear-gradient(180deg,#6556a8,#382f68)}.r4f-tool-ai{background:linear-gradient(180deg,#8c7cff,#5446c9)}@media screen and (max-width: 1280px){.r4f-shell{right:74px;bottom:14px}.r4f-launcher{padding:9px 12px}.r4f-panel{width:min(300px,calc(100vw - 20px))}.r4f-panel-inline{width:100%}}@media screen and (max-width: 720px){.r4f-shell{right:72px;bottom:10px}.r4f-panel{width:min(320px,calc(100vw - 20px))}.r4f-launcher-copy{gap:4px}.r4f-launcher-title{font-size:.8rem}.r4f-tab-page{padding:12px 10px 20px}.r4f-panel-inline{grid-template-columns:minmax(0,1fr)}}.r4f-ai-panel{position:fixed;top:164px;right:18px;z-index:2147482999;pointer-events:none}.r4f-ai-panel-menu{position:static;top:auto;right:auto;z-index:auto;pointer-events:auto}.r4f-ai-card,.r4f-ai-btn,.r4f-ai-field input,.r4f-ai-field select,.r4f-ai-field textarea{font-family:UltimateTeam,sans-serif}.r4f-ai-card{width:min(290px,calc(100vw - 32px));pointer-events:auto;padding:12px;border:1px solid rgba(255,255,255,.12);border-radius:18px;background:#1e1e1ee6;box-shadow:0 16px 44px #0000005c;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);display:flex;flex-direction:column;gap:10px;color:#f3f4f6}.r4f-ai-card-menu{width:100%;padding:14px 16px;border-radius:16px;background:linear-gradient(180deg,#5950a8fa,#2c256afa);box-shadow:inset 0 0 0 1px #ffffff14}.r4f-ai-header{display:flex;align-items:center;justify-content:space-between;gap:10px}.r4f-ai-title{font-size:14px;font-weight:700;letter-spacing:.02em}.r4f-ai-status{font-size:11px;color:#ffffffb8;text-transform:uppercase;letter-spacing:.08em}.r4f-ai-status-live{color:#9ae6b4}.r4f-ai-form,.r4f-ai-details{display:flex;flex-direction:column;gap:9px}.r4f-ai-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.r4f-ai-field{display:flex;flex-direction:column;gap:4px;font-size:11px;color:#ffffffb8}.r4f-ai-field input,.r4f-ai-field select,.r4f-ai-field textarea{width:100%;box-sizing:border-box;border:1px solid rgba(255,255,255,.1);border-radius:10px;background:#090b10d1;color:#f8fafc;font-size:13px;padding:9px 10px;resize:vertical}.r4f-ai-field select{-webkit-appearance:none;-moz-appearance:none;appearance:none}.r4f-ai-field input::placeholder,.r4f-ai-field textarea::placeholder{color:#ffffff57}.r4f-ai-detail{display:flex;flex-direction:column;gap:3px}.r4f-ai-label{font-size:11px;color:#ffffff94;text-transform:uppercase;letter-spacing:.06em}.r4f-ai-value{font-size:13px;line-height:1.3;color:#f8fafc;word-break:break-word}.r4f-ai-meta{display:flex;flex-wrap:wrap;gap:8px 12px;font-size:11px;color:#ffffffb8}.r4f-ai-btn{border:1px solid transparent;border-radius:11px;padding:10px 12px;color:#fff;font-size:12px;font-weight:700;cursor:pointer;transition:filter .15s ease,transform .15s ease,border-color .15s ease}.r4f-ai-btn:hover:not(:disabled){transform:translateY(-1px);filter:brightness(1.04)}.r4f-ai-btn:disabled{opacity:.55;cursor:not-allowed}.r4f-ai-btn-inline{padding:7px 10px}.r4f-ai-btn-start{background:linear-gradient(180deg,#2f9d57,#1f6f3d)}.r4f-ai-btn-end{background:linear-gradient(180deg,#b44b4b,#7f2d2d)}.r4f-ai-btn-neutral{background:linear-gradient(180deg,#555b66,#3d434d)}.r4f-ai-error{border:1px solid rgba(244,114,114,.2);border-radius:10px;padding:8px 10px;background:#7f1d1d38;color:#fda4af;font-size:12px}@media screen and (max-width: 1280px){.r4f-ai-panel{top:144px;right:10px}.r4f-ai-panel-menu{top:auto;right:auto}}@media screen and (max-width: 900px){.r4f-ai-panel{top:144px;right:10px}.r4f-ai-panel-menu{top:auto;right:auto}}@media screen and (max-width: 720px){.r4f-ai-panel{top:auto;right:10px;bottom:82px}.r4f-ai-card{width:min(320px,calc(100vw - 20px))}.r4f-ai-panel-menu{bottom:auto;right:auto}.r4f-ai-card-menu{width:100%}}.r4f-overlay{position:fixed;z-index:999999;top:0;left:0;width:100vw;height:100vh;background:#0009;display:flex;justify-content:center;align-items:center}.r4f-modal{background:#121212;border-radius:8px;width:min(95vw,700px);height:min(90vh,900px);display:flex;flex-direction:column;overflow:hidden}.r4f-modal-header{flex:0 0 auto;padding:8px 12px}.r4f-modal-content{flex:1 1 auto;overflow-y:auto;padding:12px;min-height:0}.AppLayout{display:flex;height:100vh;color:#fff}li{margin-bottom:1rem;cursor:pointer}li:hover{background-color:#6592ed}.Content{flex:1;padding:2rem;overflow-y:auto}.sidenav{height:100%;width:360px;position:fixed;z-index:1;top:0;left:0;background-color:#111;color:#f1f1f1;overflow-x:hidden;padding-top:20px}.sidenav a{padding:6px 8px 6px 16px;text-decoration:none;font-size:25px;color:#818181;display:block}.sidenav a:hover{color:#f1f1f1}.main{margin-left:160px;font-size:28px;padding:0 10px}@media screen and (max-height: 450px){.sidenav{padding-top:15px}.sidenav a{font-size:18px}}.SelectedPlayer{margin-left:1rem;padding:0 1rem;background:#2615a5}.modal{display:none;position:fixed;z-index:1;left:0;top:0;width:100%;height:100%;overflow:auto;background-color:#000;background-color:#0006}.modal-content{background-color:#060606;margin:15% auto;padding:20px;border:1px solid #888;width:80%}.close{color:#aaa;float:right;font-size:28px;font-weight:700}.close:hover,.close:focus{color:#f1f1f1;text-decoration:none;cursor:pointer}input[type=text]{background-color:#2d2c36;color:#fcfcfc;height:2.8em;padding:0 8px;border-radius:0;font-family:UltimateTeam,sans-serif}input::placeholder{color:#a6a6a1}.r4f-player-search-modal{width:min(95vw,1180px);height:min(92vh,920px);background:linear-gradient(180deg,#0b0e18fa,#04060cfa);border:1px solid rgba(255,255,255,.08);box-shadow:0 30px 80px #00000080}.r4f-player-search-modal .r4f-modal-header{padding:18px 20px 12px;border-bottom:1px solid rgba(255,255,255,.08)}.r4f-player-search-modal .r4f-modal-content{padding:18px 20px 20px}.r4f-search-v2-modal{width:min(95vw,1160px);height:min(92vh,720px);background:linear-gradient(180deg,#0e121bfa,#080b12fc);border:1px solid rgba(151,169,196,.16);box-shadow:0 34px 90px #00000085}.r4f-overlay.r4f-search-v2-docked{background:#080b12;align-items:stretch;justify-content:stretch}.r4f-search-v2-docked .r4f-search-v2-modal{box-sizing:border-box;width:100%;height:100%;max-width:none;max-height:none;border-radius:0;box-shadow:none}.r4f-search-v2-topbar,.r4f-search-v2-chip-button,.r4f-search-v2-search-input,.r4f-search-v2-select,.r4f-search-v2-price-input,.r4f-search-v2-table,.r4f-search-v2-tabs button,.r4f-search-v2-log-entry{font-family:UltimateTeam,sans-serif}.r4f-search-v2-topbar{min-height:42px;padding:8px 12px;border-bottom:1px solid rgba(255,255,255,.08);display:flex;align-items:center;justify-content:space-between;gap:10px;background:#080b12d1}.r4f-search-v2-topbar-group{display:flex;align-items:center;gap:6px;min-width:0}.r4f-search-v2-topbar-group-left{flex:1 1 42%}.r4f-search-v2-topbar-group-center{flex:0 0 auto}.r4f-search-v2-topbar-group-right{flex:0 1 auto;justify-content:flex-end;color:#ebf0f7e6;font-size:12px;white-space:nowrap}.r4f-search-v2-window-pill{min-height:30px;padding:0 8px;border:1px solid rgba(111,129,158,.28);border-radius:9px;background:#131925b8;color:#c6cedae0;font-size:11px;line-height:28px;white-space:nowrap}.r4f-search-v2-window-pill.is-warning{border-color:#e8a8388c;color:#f0c66a}.r4f-search-v2-window-pill.is-danger{border-color:#e85c5c99;color:#ff8f8f}.r4f-search-v2-risk-pill{min-height:30px;padding:0 8px;border:1px dashed rgba(111,129,158,.28);border-radius:9px;background:#1319258c;color:#aab4c8b8;font-size:11px;line-height:28px;white-space:nowrap}.r4f-search-v2-risk-pill.is-warning{border-color:#e8a83873;color:#e8b84b}.r4f-search-v2-risk-pill.is-danger{border-color:#e85c5c80;color:#f87171;background:#e85c5c14}.r4f-search-v2-daily-pill{font-weight:600;letter-spacing:.02em}.r4f-search-v2-search-input,.r4f-search-v2-select,.r4f-search-v2-price-input{min-height:30px;border:1px solid rgba(111,129,158,.34);background:#131925f0;color:#f6f8fb;padding:0 10px;box-sizing:border-box;font-size:12px}.r4f-search-v2-search-input{width:170px;border-radius:9px}.r4f-search-v2-select{width:156px;border-radius:8px}.r4f-search-v2-price-input{width:94px;border-radius:8px}.r4f-search-v2-chip-button,.r4f-search-v2-close,.r4f-search-v2-tabs button{min-height:30px;padding:0 10px;border:1px solid rgba(154,172,198,.2);border-radius:9px;background:#1a212eeb;color:#f4f6fb;font-size:12px;cursor:pointer;transition:background .15s ease,border-color .15s ease,transform .15s ease}.r4f-search-v2-chip-button:hover,.r4f-search-v2-close:hover,.r4f-search-v2-tabs button:hover{transform:translateY(-1px);border-color:#b4c5db57}.r4f-search-v2-chip-button-primary{background:linear-gradient(180deg,#5c85ff,#365ad0)}.r4f-search-v2-chip-button-success{background:linear-gradient(180deg,#4ca86a,#287344)}.r4f-search-v2-chip-button-danger{background:linear-gradient(180deg,#af625c,#84352f)}.r4f-search-v2-chip-button.is-active,.r4f-search-v2-tabs button.is-active{border-color:#ffd7768f;background:linear-gradient(180deg,#6e571ef5,#4d390ef5)}.r4f-search-v2-close{width:30px;padding:0;font-size:18px;line-height:1}.r4f-search-v2-content{display:flex;flex:1 1 auto;flex-direction:column;min-height:0}.r4f-search-v2-main{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(320px,1fr);gap:10px;flex:1 1 auto;min-height:0;padding:10px 12px 8px}.r4f-search-v2-queue-panel,.r4f-search-v2-results-panel{min-height:0;display:flex;flex-direction:column;gap:8px;border:1px solid rgba(255,255,255,.07);background:#0c1019c2;border-radius:12px;padding:8px}.r4f-search-v2-section-label{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#8fdfffd6}.r4f-search-v2-player-picker{display:grid;gap:6px}.r4f-search-v2-player-picker-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;font-size:12px}.r4f-search-v2-player-picker-head strong{color:#f6f8fb}.r4f-search-v2-player-picker-head span{color:#dce4eead}.r4f-search-v2-player-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.r4f-search-v2-player-option{min-height:46px;padding:7px 10px;border:1px solid rgba(255,255,255,.08);border-radius:10px;background:#111723b8;color:#edf2f8;display:flex;align-items:center;text-align:left;cursor:pointer;transition:transform .15s ease,border-color .15s ease,background .15s ease}.r4f-search-v2-player-copy{display:block;min-width:0;width:100%}.r4f-search-v2-player-copy strong{display:block;font-size:12px;color:#f4f7fb;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.r4f-search-v2-player-rating{color:#ffd978;font-weight:600}.r4f-search-v2-player-option:hover{transform:translateY(-1px);border-color:#b4c5db47}.r4f-search-v2-player-option.is-active{border-color:#6c95ff99;background:#2c417480;box-shadow:inset 0 0 0 1px #6e99ff2e}.r4f-search-v2-player-empty{grid-column:1 / -1;min-height:56px;display:flex;align-items:center;justify-content:center;border:1px dashed rgba(255,255,255,.12);border-radius:10px;color:#dce4eeb8;font-size:12px}.r4f-search-v2-selection-strip{display:grid;grid-template-columns:minmax(120px,1fr) 94px auto;gap:8px;align-items:center;padding:8px;border:1px solid rgba(255,255,255,.08);border-radius:4px;background:transparent}.r4f-search-v2-add-versions{display:grid;gap:8px}.r4f-search-v2-version-status{min-width:100%;padding:12px 10px;font-size:12px;color:#c6cedae0}.r4f-search-v2-inline-error{font-size:12px;color:#f0a8a3}.r4f-search-v2-tools-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:4px}.r4f-search-v2-tools-tab{min-height:30px;padding:0 10px;border:1px solid rgba(111,129,158,.28);border-radius:9px;background:#131925b8;color:#c6cedae0;font-size:12px;cursor:pointer;transition:background .15s ease,border-color .15s ease}.r4f-search-v2-tools-tab.is-active{border-color:#94a3b8b3;background:#94a3b82e;color:#ebf0f7e6}.r4f-search-v2-tools-tab-armed{font-weight:600}.r4f-search-v2-tools-body{margin-top:6px;padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.08);background:#0e121ca6;font-size:12px}.r4f-search-v2-tools-body .r4f-search-v2-autosell-body{margin-top:0}.r4f-search-v2-top-players-controls{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:8px}.r4f-search-v2-top-players-rating{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:#c6cedae0}.r4f-search-v2-top-players-windows{display:flex;flex-wrap:wrap;gap:4px}.r4f-search-v2-top-players-list{max-height:220px;overflow-y:auto;padding-right:2px}.r4f-search-v2-tools-window{font-size:11px;padding:2px 7px;border-radius:4px;border:1px solid rgba(148,163,184,.25);background:#1e293b80;color:#94a3b8e0;cursor:pointer}.r4f-search-v2-tools-window.is-active{border-color:#94a3b8b3;background:#94a3b82e;color:#ebf0f7e6;font-weight:600}.r4f-search-v2-selection-meta{display:flex;flex-direction:column;min-width:0;gap:2px}.r4f-search-v2-selection-meta strong{font-size:13px;color:#f6f8fb}.r4f-search-v2-selection-meta span,.r4f-search-v2-bottom-bar{font-size:12px;color:#dce4eeb8}.r4f-search-v2-version-picker{display:flex;gap:10px;overflow-x:auto;padding-bottom:4px}.r4f-search-v2-version-card{min-width:94px;display:grid;gap:6px;justify-items:center;padding:6px 4px;border:1px solid rgba(255,255,255,.08);border-radius:12px;background:#1117238a;cursor:pointer;transition:transform .15s ease,border-color .15s ease,background .15s ease}.r4f-search-v2-version-card .mini-card{width:78px;height:106px;margin:0}.r4f-search-v2-version-card .mini-card-rating{font-size:16px}.r4f-search-v2-version-card .mini-card-position{top:28px;font-size:11px}.r4f-search-v2-version-card .mini-card-name{bottom:7px;font-size:9px}.r4f-search-v2-version-card span{font-size:11px;color:#edf2f9d1;text-align:center}.r4f-search-v2-version-card:hover{transform:translateY(-1px);border-color:#b4c5db47}.r4f-search-v2-version-card.is-active{border-color:#6c95ff99;background:#2c417480;box-shadow:inset 0 0 0 1px #6e99ff2e}.r4f-search-v2-version-empty{min-height:72px;width:100%;display:flex;align-items:center;justify-content:center;border:1px dashed rgba(255,255,255,.12);border-radius:10px;color:#dce4eeb8;font-size:12px}.r4f-search-v2-table-shell,.r4f-search-v2-tab-panel{min-height:0;flex:1 1 auto;border:1px solid rgba(255,255,255,.06);border-radius:10px;overflow:auto;background:#080b128c}.r4f-search-v2-table{width:100%;border-collapse:collapse;font-size:12px}.r4f-search-v2-table thead{position:sticky;top:0;z-index:1}.r4f-search-v2-table th{text-align:left;font-weight:600;color:#c6d0dee0;background:#101622f5;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.08)}.r4f-search-v2-table td{padding:5px 8px;border-bottom:1px solid rgba(255,255,255,.05);color:#f4f6fb;height:26px}.r4f-search-v2-table tbody tr.is-active{background:#78bef033}.r4f-search-v2-table tbody tr:hover{background:#ffffff17}.r4f-search-v2-state{display:inline-flex;align-items:center;justify-content:center;min-width:52px;padding:2px 6px;border-radius:999px;font-size:11px;text-transform:uppercase}.r4f-search-v2-state-pending{background:#b4913733;color:#ffd978}.r4f-search-v2-state-running{background:#78bef038;color:#9fd8ff}.r4f-search-v2-state-won{background:#30835238;color:#74de97}.r4f-search-v2-state-lost{background:#a8434338;color:#ff8c8c}.r4f-search-v2-bulk-price{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.r4f-search-v2-bulk-price label{display:flex;align-items:center;gap:6px;white-space:nowrap;font-size:12px}.r4f-search-v2-bulk-price input{width:80px}.r4f-search-v2-market-cell{font-variant-numeric:tabular-nums}.r4f-search-v2-market-loading{font-style:italic;color:#ffffff73}.r4f-search-v2-market-done{color:inherit;cursor:pointer;background:none;border:none;padding:0;font:inherit;text-decoration:underline dotted;text-underline-offset:2px}.r4f-search-v2-market-null{color:#ffffff59}.r4f-search-v2-market-depth{position:fixed;z-index:1000000;min-width:92px;padding:8px 10px;border-radius:8px;background:#0c1018f7;border:1px solid rgba(255,255,255,.14);box-shadow:0 10px 28px #00000080;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:1.45;color:#f4f6fb;white-space:nowrap}.r4f-search-v2-player-name.r4f-search-v2-name-owned{color:#4ade80;font-weight:600}.r4f-search-v2-player-name.r4f-search-v2-name-missing{color:#facc15;font-weight:600}.r4f-search-v2-player-name.r4f-search-v2-name-checking{color:#ffffff8c;font-style:italic}.r4f-search-v2-player-name.r4f-search-v2-name-error{color:#f87171}.r4f-search-v2-row-actions{display:flex;align-items:center;gap:4px}.r4f-search-v2-row-action{min-width:0;padding:2px 6px;border:1px solid rgba(255,255,255,.16);border-radius:4px;background:#ffffff0f;color:inherit;font:inherit;cursor:pointer}.r4f-search-v2-row-action-bin{border-color:#4ade8059;color:#86efac}.r4f-search-v2-row-action-remove{border-color:#f8717159;color:#fca5a5}.r4f-search-v2-row-action:disabled{cursor:not-allowed;opacity:.42}.r4f-search-v2-buy-inline-input{width:5rem;padding:0;font-size:inherit;box-sizing:border-box}.r4f-search-v2-summary-bar,.r4f-search-v2-bottom-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;white-space:nowrap}.r4f-search-v2-autosell{margin-top:10px;padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.08);background:#0e121ca6;font-size:12px}.r4f-search-v2-autosell-summary{cursor:pointer;font-weight:600;color:#e8edf5}.r4f-search-v2-autosell-enabled-indicator{pointer-events:none;vertical-align:-.1em;margin-right:.45em;accent-color:#69db7c;opacity:.95}.r4f-search-v2-autosell-enabled-indicator:disabled{cursor:inherit}.r4f-search-v2-autosell-body{display:grid;gap:8px;margin-top:8px}.r4f-search-v2-autosell-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;color:#dce4eee0}.r4f-search-v2-autosell-row input[type=number]{width:96px}.r4f-search-v2-autosell-readonly{font-variant-numeric:tabular-nums;color:#f0f4fa}.r4f-search-v2-autosell-badge{display:inline-flex;min-width:1.5rem;justify-content:center;padding:2px 6px;border-radius:999px;background:#4a83ff38;color:#b8d4ff;font-weight:600;font-variant-numeric:tabular-nums}.r4f-search-v2-autosell-actions{display:flex;gap:8px}.r4f-search-v2-autosell-log{margin:0;padding-left:1rem;max-height:6.5rem;overflow:auto;color:#dce4eed1}.r4f-search-v2-autosell-summary-line{font-size:11px;color:#c8d2e0c7}.r4f-search-v2-current-target{display:grid;gap:4px;padding:8px;border:1px solid rgba(255,255,255,.06);border-radius:10px;background:#111723c7;font-size:12px}.r4f-search-v2-current-target strong,.r4f-search-v2-mini-stats strong,.r4f-search-v2-summary-stack strong{color:#f7f9fc}.r4f-search-v2-mini-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.r4f-search-v2-mini-stats>div,.r4f-search-v2-summary-stack>div{display:grid;gap:2px;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,.06);background:#111723b3}.r4f-search-v2-mini-stats span,.r4f-search-v2-summary-stack span{font-size:11px;color:#dce4eebd}.r4f-search-v2-tabs{display:flex;gap:6px}.r4f-search-v2-log-list{display:grid;gap:4px;padding:8px}.r4f-search-v2-log-entry{padding:6px 8px;border-radius:8px;background:#121823b8;border:1px solid rgba(255,255,255,.05);font-size:12px;color:#edf2f9e0}.r4f-search-v2-summary-stack{display:grid;gap:8px;padding:8px}.r4f-search-v2-bottom-bar{flex:0 0 auto;min-height:30px;padding:0 12px 10px}.r4f-search-v2-bottom-actions{display:inline-flex;align-items:center;gap:6px}.r4f-search-v2-preset-backdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:1}.r4f-search-v2-preset-picker{position:absolute;bottom:calc(100% + 8px);left:0;z-index:2;min-width:220px;max-height:min(50vh,320px);overflow-y:auto;padding:6px;border:1px solid rgba(255,255,255,.12);border-radius:14px;background:#0e1019f5;box-shadow:0 16px 48px #00000070;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);display:flex;flex-direction:column;gap:2px}.r4f-search-v2-preset-row{display:flex;align-items:stretch;gap:2px}.r4f-search-v2-preset-picker button{all:unset;box-sizing:border-box;width:100%;padding:7px 12px;border-radius:8px;font-size:12px;color:#dce4eee0;cursor:pointer;white-space:nowrap;transition:background .12s ease}.r4f-search-v2-preset-picker .r4f-search-v2-preset-row button:first-child{flex:1;min-width:0;width:auto;text-align:left}.r4f-search-v2-preset-picker .r4f-search-v2-preset-delete{flex:0 0 auto;width:auto;color:#ffb4b4}.r4f-search-v2-preset-picker .r4f-search-v2-preset-delete-all{margin-top:4px;border-top:1px solid rgba(255,255,255,.08);border-radius:0;color:#ffb4b4;text-align:left}.r4f-search-v2-preset-picker button:hover{background:#ffffff1a}.r4f-search-v2-preset-empty{padding:8px 12px;font-size:12px;color:#dce4ee7a}.r4f-search-v2-engine{display:none}.r4f-player-search-header{display:grid;gap:14px}.r4f-player-search-heading{display:flex;flex-direction:column;gap:4px;padding-right:36px}.r4f-player-search-heading h2{margin:0;font-size:1.55rem;color:#f5f7fb}.r4f-player-search-eyebrow,.r4f-search-section-eyebrow,.r4f-search-config-label{font-size:.74rem;letter-spacing:.12em;text-transform:uppercase;color:#8ae9ffd6}.r4f-searchbar{position:relative;display:grid;gap:10px}.r4f-searchbar-label{display:grid;gap:8px}.r4f-searchbar-label-text{font-size:.85rem;color:#ffffffd1}.r4f-searchbar-input,.r4f-player-search-modal .target-price-input input,.r4f-player-search-modal .target-price-input select{width:100%;min-height:44px;border:1px solid rgba(115,132,168,.38);border-radius:14px;background:linear-gradient(180deg,#1e2331f5,#0f121bfa);color:#f3f5f8;padding:0 14px;box-sizing:border-box}.r4f-searchbar-results{display:grid;gap:8px;max-height:320px;overflow-y:auto;padding-right:4px}.r4f-search-result{width:100%;border:1px solid rgba(255,255,255,.08);border-radius:16px;background:linear-gradient(180deg,#272834f5,#191922f5);color:#f4f6fb;padding:12px 14px;text-align:left;cursor:pointer;transition:transform .15s ease,border-color .15s ease,filter .15s ease}.r4f-search-result:hover{transform:translateY(-1px);border-color:#7ce3ff66;filter:brightness(1.05)}.r4f-search-result-title{display:block;font-size:.94rem;font-weight:700;margin-bottom:4px}.r4f-search-empty,.r4f-search-empty-state{border:1px dashed rgba(255,255,255,.14);border-radius:16px;padding:18px 16px;color:#ffffffb8;background:#ffffff08}.r4f-player-search-layout{max-width:100%;padding:0;gap:18px;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(320px,420px);align-items:start}.r4f-player-search-layout-queue-only{grid-template-columns:minmax(0,1fr)}.r4f-search-workspace,.r4f-queue-shell{display:grid;gap:16px}.r4f-search-workspace{padding:18px;border:1px solid rgba(255,255,255,.08);border-radius:24px;background:linear-gradient(180deg,#0d111ce6,#070910f0);min-width:0}.r4f-search-section-head{display:flex;flex-direction:column;gap:4px}.r4f-search-section-copy,.r4f-search-config-copy span{color:#ffffffad}.r4f-player-versions-panel{min-height:182px;align-items:flex-start}.r4f-search-config{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(280px,.9fr);gap:18px;align-items:end}.r4f-search-config-copy{display:grid;gap:6px;padding:16px;border-radius:18px;background:#ffffff0a;min-height:100%}.r4f-search-config-copy strong{font-size:1.05rem;color:#fff}.r4f-search-config-fields{display:grid;gap:12px}.r4f-search-rarity{gap:12px}.r4f-search-field{display:grid;gap:8px}.r4f-search-field .field-label{margin-right:0;color:#ffffffd1}.r4f-search-actions{justify-content:flex-start}.r4f-inline-player{display:grid;gap:4px}.r4f-inline-player-main{color:#f6f7fb;font-weight:600}.r4f-inline-player-meta{color:#d6dce7b8;font-size:.8rem;line-height:1.35}.r4f-inline-player-bid-result-neutral{color:#d6dce7b8}.r4f-inline-player-bid-result-win{color:#59d67a;font-weight:700}.r4f-inline-player-bid-result-loss{color:#ff6b6b;font-weight:700}.r4f-inline-player-difficulty-easy{color:#59d67a;font-weight:700;text-transform:capitalize}.r4f-inline-player-difficulty-okay{color:#fc6;font-weight:700;text-transform:capitalize}.r4f-inline-player-difficulty-hard{color:#ff8d8d;font-weight:700;text-transform:capitalize}.r4f-inline-player-compact .r4f-inline-player-main{font-size:.86rem}.r4f-inline-player-compact .r4f-inline-player-meta{font-size:.76rem}.r4f-queue-shell{position:sticky;top:0;max-height:calc(92vh - 120px);overflow-y:auto;align-self:start;padding-right:4px}.r4f-player-search-layout-queue-only .r4f-queue-shell{max-width:760px;width:100%;margin:0 auto;padding-right:0}.r4f-queue-preview{display:grid;gap:12px;padding:16px;border:1px solid rgba(255,255,255,.08);border-radius:20px;background:linear-gradient(180deg,#141722f5,#0a0c14fa);box-shadow:0 18px 34px #00000047}.r4f-queue-preview-head{display:grid;gap:4px}.r4f-queue-preview-head strong{color:#fff;font-size:1.15rem}.r4f-queue-preview-head span:last-child{color:#ffffffad}.r4f-queue-preview-list{display:grid;gap:8px}.r4f-queue-preview-item{padding:10px 12px;border-radius:14px;background:#ffffff0d;border:1px solid rgba(255,255,255,.06)}.r4f-queue-preview-empty{border:1px dashed rgba(255,255,255,.12);border-radius:14px;padding:14px 12px;color:#ffffff9e}.queue-container{display:flex;flex-direction:column;gap:1rem;padding:12px;max-width:600px;margin:0 auto;font-family:sans-serif}.original-queue-list{font-size:.85rem;color:#d6dce7}.queue-list{color:#edf1f7;border:1px solid rgba(255,255,255,.09);padding:14px;border-radius:18px;background:linear-gradient(180deg,#141722f5,#0a0c14fa);box-shadow:0 18px 34px #00000047}.queue-run-controls{position:sticky;top:0;z-index:2;box-shadow:0 6px 16px #0000002e}.queue-list h4{margin:0 0 6px;font-size:1rem;color:#f5f7fb}.queue-items{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:8px;padding-bottom:6px}.queue-item{padding:10px 12px;border:1px solid rgba(255,255,255,.06);border-radius:12px;min-width:220px;background:linear-gradient(180deg,#272834f5,#191922f5);box-shadow:0 1px 2px #0000001f}.queue-controls{display:flex;gap:8px;flex-wrap:wrap}.queue-controls button,.queue-preset-row button{padding:8px 12px;border-radius:4px;background:#5050ff;border:none;color:#fff;cursor:pointer;font-weight:600}.queue-controls button:last-child{background:#d9534f}.queue-controls button:hover,.queue-preset-row button:hover{opacity:.85}.queue-controls button:disabled,.queue-preset-row button:disabled{background:#999;color:#eee;cursor:not-allowed;opacity:.6}.queue-controls button:disabled:hover,.queue-preset-row button:disabled:hover{opacity:.6}.queue-checkbox{display:flex;align-items:center;gap:6px;font-weight:600;color:#edf1f7}.queue-checkbox input{cursor:pointer}.queue-checkbox input:disabled{cursor:not-allowed}.queue-checkbox input:disabled+span,.queue-checkbox input:disabled~*{color:#8b93a7}.queue-checkbox input:disabled{opacity:.5}.manager-panel{color:#edf1f7;border:1px solid rgba(255,255,255,.09);padding:12px;border-radius:18px;background:linear-gradient(180deg,#141722f5,#0a0c14fa);box-shadow:0 18px 34px #00000047}.mini-card{position:relative;width:110px;height:150px;overflow:hidden;border-radius:8px;margin:4px;cursor:pointer;font-family:sans-serif}.mini-card-bg{position:absolute;width:100%;height:100%;object-fit:contain;z-index:1}.mini-card-face{position:absolute;object-fit:contain;z-index:2;pointer-events:none}.mini-card-face.is-action{top:0;left:0;width:100%;height:100%}.mini-card-face.is-portrait{width:58%;height:auto;left:22%;top:16%}.mini-card-foil{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:contain;z-index:3;pointer-events:none}.mini-card-rating{position:absolute;top:6px;left:6px;z-index:4;font-size:20px;font-weight:700;color:#fff;text-shadow:0px 0px 4px black}.mini-card-position{position:absolute;top:32px;left:6px;z-index:4;font-size:14px;color:#fff;text-shadow:0px 0px 4px black}.mini-card-name{position:absolute;bottom:6px;text-align:center;width:100%;z-index:4;font-size:12px;color:#fff;text-shadow:0px 0px 4px black}.mini-card-price{position:absolute;bottom:40px;left:0;right:0;text-align:center;z-index:4;font-size:10px;line-height:1.25;color:#e8ecff;text-shadow:0px 0px 4px black;display:flex;align-items:center;justify-content:center;gap:4px;flex-wrap:wrap;padding:0 4px}.mini-card-price-refresh{background:#00000059;border:none;border-radius:4px;color:#dde1ff;cursor:pointer;font-size:12px;line-height:1;padding:2px 4px}.mini-card-price-refresh:hover{background:#4f7cff59}.mini-card.selectable:hover{transform:scale(1.05);transition:.15s ease}.mini-card.selected{outline:3px solid #4f7cff;box-shadow:0 0 0 2px #4f7cff99,0 6px 18px #0006;transform:scale(1.05);z-index:2}.mini-card.selectable:hover{transform:scale(1.05)}.player-versions{display:flex;gap:12px;flex-wrap:nowrap;overflow-x:auto;padding-bottom:8px}.player-versions::-webkit-scrollbar{height:8px}.r4f-player-search-modal .queue-list,.r4f-player-search-modal .manager-panel{color:#edf1f7;border:1px solid rgba(255,255,255,.09);border-radius:18px;background:linear-gradient(180deg,#141722f5,#0a0c14fa);box-shadow:0 18px 34px #00000047}.r4f-player-search-modal .queue-list h4,.r4f-player-search-modal .manager-panel h4{margin-bottom:10px}.r4f-player-search-modal .queue-list{color:#edf1f7;padding:14px}.r4f-player-search-modal .queue-item{min-width:220px;border-radius:12px;background:linear-gradient(180deg,#272834f5,#191922f5)}.r4f-player-search-modal .original-queue-list{font-size:.85rem;color:#d6dce7}.r4f-player-search-modal .queue-run-controls{top:0}.r4f-queue-shell>.queue-container{max-width:none;margin:0;padding:0}.r4f-fodder-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.r4f-fodder-grid select,.r4f-fodder-grid input{background-color:#2d2c36;color:#fcfcfc;min-height:2.6rem;padding:0 8px;border:1px solid #4c4b59;border-radius:6px;font-family:UltimateTeam,sans-serif}@media screen and (max-width: 900px){.r4f-player-search-layout,.r4f-search-config{grid-template-columns:1fr}.r4f-queue-shell{position:static;max-height:none;overflow:visible;padding-right:0}.r4f-fodder-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media screen and (max-width: 720px){.r4f-player-search-modal{width:min(100vw,100%);height:min(100vh,100%);border-radius:0}.r4f-player-search-modal .r4f-modal-header,.r4f-player-search-modal .r4f-modal-content{padding-left:14px;padding-right:14px}.r4f-search-workspace{padding:14px}.r4f-player-search-heading h2{font-size:1.2rem}}.r4f-price-label-host{position:relative}.r4f-price-label{position:absolute;top:2px;left:50%;transform:translate(-50%);width:auto;white-space:nowrap;padding:0 .3rem;background:#1e242a;border:1px solid cornflowerblue;border-radius:5px;font-size:11px;font-weight:700;color:#fff;z-index:2;pointer-events:none}.r4f-preview-value-host{position:relative}.r4f-preview-value{position:absolute;left:50%;bottom:3px;z-index:3;transform:translate(-50%);padding:2px 5px;border:1px solid #6fd7ff;border-radius:5px;background:#151b23f0;color:#fff;font-size:11px;font-weight:700;line-height:1.25;pointer-events:none;white-space:nowrap}.r4f-preview-value.is-discard{border-color:#d6a64b;color:#ffd980}.r4f-preview-value.is-error{border-color:#e35d6a;color:#ff9ca6}.r4f-preview-pack-summary{flex:1 0 100%;order:10;box-sizing:border-box;padding:6px 8px;color:#f4f4f6;font-size:12px;font-weight:700;text-align:center}.r4f-preview-pack-summary.is-positive{color:#65d889}.r4f-preview-pack-summary.is-negative,.r4f-preview-pack-summary-error{color:#ff7f88}.r4f-value-pack-btn:disabled{cursor:wait;opacity:.65}.r4f-quick-buy-row{display:flex;gap:4px;margin-top:4px;align-items:center;flex-wrap:nowrap}.r4f-quick-buy-input{width:72px;height:28px;background:#262c38;border:1px solid #4ee6eb;color:#4ee6eb;font-size:.875em;padding:0 4px;text-align:center}.ut-button-group .r4f-quick-buy-row button.r4f-copy-bnp-btn,.ut-button-group .r4f-quick-buy-row .ut-group-button{flex:0 1 auto;width:auto;min-width:0;margin:0;white-space:nowrap}.ut-button-group .r4f-quick-buy-row button.r4f-quick-buy-step{box-sizing:border-box;width:22px;min-width:22px;max-width:22px;height:22px;min-height:22px;margin:0;padding:0;flex:0 0 22px;display:inline-flex;align-items:center;justify-content:center;text-align:center;background:#262c38;border:1px solid #4ee6eb;border-top:1px solid #4ee6eb;color:#4ee6eb;font-size:14px;font-weight:700;line-height:1;cursor:pointer}.ut-button-group .r4f-quick-buy-row button.r4f-quick-buy-step:hover{background:#314050}.r4f-sell-price-label{display:block;text-align:center;font-size:11px;font-weight:600;color:#f0c040;padding:2px 4px;background:#000000a6;border-radius:0 0 4px 4px;margin-top:2px;letter-spacing:.3px}.r4f-sell-price-label.r4f-searching{color:#aaa}.r4f-sell-price-label.r4f-no-data,.r4f-sell-price-label.r4f-error{color:#f06060}.r4f-modal-item-row{display:flex;justify-content:space-between;align-items:center;padding:6px 4px;border-bottom:1px solid #2a2a2a;font-size:13px}.r4f-modal-item-row:last-child{border-bottom:none}.r4f-modal-item-name{color:#ccc}.r4f-modal-item-price{color:#f0c040;font-weight:600}.r4f-modal-item-skip{color:#888;font-style:italic}.r4f-modal-summary{padding:10px 4px;margin-bottom:8px;border-bottom:2px solid #333;font-size:14px;color:#fff}.r4f-modal-summary span{color:#f0c040;font-weight:700}.r4f-modal-footer{flex:0 0 auto;padding:10px 12px;display:flex;gap:10px;border-top:1px solid #333}.r4f-btn-confirm{flex:1;padding:10px;background:#2e7d32;border:none;border-radius:6px;color:#fff;font-weight:700;cursor:pointer;font-size:14px}.r4f-btn-confirm:hover{background:#388e3c}.r4f-btn-cancel{flex:1;padding:10px;background:#5a2020;border:none;border-radius:6px;color:#fff;font-weight:700;cursor:pointer;font-size:14px}.r4f-btn-cancel:hover{background:#7a2e2e}.r4f-modal-progress{padding:4px 4px 8px;font-size:12px;color:#aaa}.r4f-cfg-modal{width:min(95vw,640px);height:min(90vh,860px)}.r4f-cfg-header{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #2a2a3a;padding:10px 14px}.r4f-cfg-title{font-size:16px;font-weight:700;color:#f6f7fb;margin:0}.r4f-cfg-close{background:none;border:none;color:#aaa;font-size:22px;line-height:1;cursor:pointer;padding:0 4px}.r4f-cfg-close:hover{color:#fff}.r4f-cfg-body{display:flex;flex-direction:column;gap:20px;padding:16px}.r4f-cfg-section{display:flex;flex-direction:column;gap:8px}.r4f-cfg-section-label{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#888}.r4f-cfg-price-check-label{display:flex;align-items:flex-start;gap:10px;font-size:13px;color:#c8cce8;cursor:pointer}.r4f-cfg-price-check-label input{margin-top:2px;cursor:pointer}.r4f-cfg-price-disabled-reason{font-size:12px;color:#c9a227;opacity:.9;margin-top:4px;padding-left:26px;line-height:1.35}.r4f-cfg-chips{display:flex;flex-wrap:wrap;gap:6px;min-height:28px}.r4f-cfg-chip{display:inline-flex;align-items:center;gap:5px;background:#1e2235;border:1px solid #2f3555;border-radius:999px;padding:3px 8px 3px 6px;font-size:12px;color:#d4d8f0}.r4f-cfg-chip-img{width:20px;height:14px;object-fit:contain;border-radius:2px}.r4f-cfg-chip-label{max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.r4f-cfg-chip-remove{background:none;border:none;color:#778;font-size:15px;line-height:1;cursor:pointer;padding:0;margin-left:2px}.r4f-cfg-chip-remove:hover{color:#e05}.r4f-cfg-empty{font-size:12px;color:#555;font-style:italic}.r4f-cfg-picker-wrap{position:relative}.r4f-cfg-input{width:100%;background:#141720;border:1px solid #2a2d40;border-radius:6px;color:#d4d8f0;font-size:13px;padding:6px 10px;box-sizing:border-box;outline:none;font-family:inherit}.r4f-cfg-input:focus{border-color:#3d5afe}.r4f-cfg-dropdown{position:absolute;top:calc(100% + 4px);left:0;right:0;background:#1a1d2e;border:1px solid #2a2d40;border-radius:6px;max-height:240px;overflow-y:auto;z-index:9999;list-style:none;margin:0;padding:4px 0}.r4f-cfg-dropdown-item{display:flex;align-items:center;gap:8px;padding:6px 10px;cursor:pointer;font-size:13px;color:#c8ccec}.r4f-cfg-dropdown-item:hover{background:#252840}.r4f-cfg-dropdown-img{width:24px;height:16px;object-fit:contain;flex-shrink:0;border-radius:2px}.r4f-cfg-dropdown-hint{margin-left:auto;font-size:10px;color:#555;white-space:nowrap}.r4f-local-gallery{display:flex;flex-wrap:wrap;align-items:flex-start;gap:6px;padding:6px 8px;border-top:1px solid #333;background:#1a1a1a;color:#ddd;font-size:12px}.r4f-local-gallery-input{flex:1 1 260px;min-width:0;min-height:40px;max-height:120px;padding:4px 6px;font-family:monospace;font-size:11px;background:#121212;color:#eee;border:1px solid #444;border-radius:4px;resize:vertical}.r4f-local-gallery-actions{display:flex;flex-direction:column;gap:4px;flex:0 0 auto}.r4f-local-gallery button{padding:3px 8px;font-size:12px;line-height:1.2;cursor:pointer;color:#f4f6fb;background:#2c3340;border:1px solid rgba(154,172,198,.35);border-radius:4px}.r4f-local-gallery button:disabled{cursor:default;opacity:.5;color:#f4f6fb}.r4f-local-gallery-status{flex:1 0 100%}.r4f-local-gallery-loaded{color:#6ad38a}.r4f-local-gallery-refused,.r4f-local-gallery-empty{color:#f07a7a}.r4f-sv3-modal{width:min(95vw,1160px);height:min(92vh,720px)}.r4f-sv3-body{display:flex;flex-direction:column;overflow:hidden}.r4f-sv3-content{display:grid;flex:1 1 auto;grid-template-columns:220px minmax(0,1.05fr) minmax(0,1.2fr);gap:12px;overflow:hidden;min-height:0}.r4f-sv3-col{display:flex;flex-direction:column;min-width:0;min-height:0;background:#16161a;border:1px solid #2b2b30;border-radius:8px;padding:10px}.r4f-sv3-col-run{background:transparent;border:none;padding:0}.r4f-sv3-col-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#9a9aa6;margin-bottom:8px;flex:0 0 auto}.r4f-sv3-sales{display:flex;align-items:center;gap:8px;margin-bottom:8px;flex:0 0 auto}.r4f-sv3-sales-note{font-size:12px;opacity:.8}.r4f-sv3-history-error{margin-bottom:8px;padding:6px 8px;border-radius:6px;border:1px solid #8a3a3a;background:#2e1818;color:#ff9c9c;font-size:12px;flex:0 0 auto}.r4f-sv3-history-list{flex:1 1 auto;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:6px}.r4f-sv3-history-item{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;text-align:left;padding:8px 10px;border-radius:6px;border:1px solid #2b2b30;background:#1b1b1f;color:#e8e8ec;cursor:pointer;font-size:12px}.r4f-sv3-history-item:hover{border-color:#454552;background:#212127}.r4f-sv3-history-item.is-active{border-color:#5b8def;background:#1c2434}.r4f-sv3-history-main{display:flex;flex-direction:column;gap:2px;min-width:0}.r4f-sv3-history-meta{font-size:11px;color:#9a9aa6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.r4f-sv3-history-profit{font-weight:700;font-variant-numeric:tabular-nums;flex:0 0 auto}.r4f-sv3-history-potential{font-size:11px;color:#9a9aa6;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.r4f-sv3-log-wrap{position:relative;flex:1 1 auto;min-height:0;display:flex;flex-direction:column}.r4f-sv3-pages-shell{flex:1 1 auto;min-height:0;overflow:auto;border:1px solid #2b2b30;border-radius:6px;background:#121215}.r4f-sv3-pages-table{width:100%;border-collapse:collapse;font-size:12px;font-variant-numeric:tabular-nums}.r4f-sv3-pages-table thead th{position:sticky;top:0;z-index:1;background:#1b1b20;color:#9a9aa6;text-align:left;font-size:11px;font-weight:600;padding:6px 8px;border-bottom:1px solid #2b2b30}.r4f-sv3-page-group td{background:#18181d;color:#9a9aa6;font-size:11px;font-weight:600;padding:4px 8px;border-bottom:1px solid #25252b}.r4f-sv3-page-row td{padding:5px 8px;border-bottom:1px solid #202026;color:#e8e8ec;white-space:nowrap}.r4f-sv3-page-name{max-width:130px;overflow:hidden;text-overflow:ellipsis}.r4f-sv3-page-status{display:inline-block;font-size:11px;font-weight:600;padding:1px 6px;border-radius:4px}.r4f-sv3-page-status-won{background:#1f3d24;color:#6fcf97}.r4f-sv3-page-status-bid{background:#1f2a3d;color:#8fb6ff}.r4f-sv3-page-status-lost{background:#3d1f1f;color:#eb5757}.r4f-sv3-page-status-warn{background:#3d3418;color:#f2c94c}.r4f-sv3-page-status-info{background:#2a2a2e;color:#c8c8d0}.r4f-sv3-page-status-skip{background:#232328;color:#8e8e98}.r4f-sv3-market-above-cap{color:#f2c94c;font-weight:600}.r4f-sv3-header{display:flex;align-items:flex-start;gap:12px}.r4f-sv3-header .close{float:none;margin-left:4px;line-height:1}.r4f-sv3-heading{min-width:0}.r4f-sv3-title{margin:0;font-size:17px}.r4f-sv3-subtitle{margin-top:2px;font-size:12px;color:#9a9aa6}.r4f-sv3-pace{display:flex;flex:0 0 auto;align-self:center;border:1px solid #3a3a44;border-radius:999px;overflow:hidden}.r4f-sv3-pace-btn{background:transparent;color:#c8c8d0;border:0;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer}.r4f-sv3-pace-btn.is-active{background:#2e7d32;color:#fff}.r4f-sv3-pace-btn.is-night.is-active{background:#1a3a6b}.r4f-sv3-win{flex:0 0 auto;display:flex;align-items:center;gap:8px;min-width:0;margin-bottom:10px}.r4f-sv3-win-label{flex:0 0 auto;font-size:12px;font-weight:700;color:#9a9aa6}.r4f-sv3-win-options{display:flex;flex:1 1 auto;min-width:0;border:1px solid #3a3a44;border-radius:999px;overflow:hidden}.r4f-sv3-win-btn{flex:1 1 0;background:transparent;color:#c8c8d0;border:0;padding:6px 10px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}.r4f-sv3-win-btn.is-active{background:#2e7d32;color:#fff}.r4f-sv3-chip{margin-left:auto;flex:0 0 auto;font-size:12px;font-weight:600;padding:4px 10px;border-radius:999px;background:#1f3d24;color:#6fcf97;white-space:nowrap}.r4f-sv3-chip-stopped{background:#2a2a2e;color:#9a9aa6}.r4f-sv3-chip-wait{background:#3d3418;color:#f2c94c}.r4f-sv3-heading+.r4f-sv3-pace{margin-left:auto}.r4f-sv3-live{flex:0 0 auto;display:flex;align-items:center;gap:12px;margin-bottom:10px;padding:10px 14px;border-radius:8px;background:#2a2a2e;color:#b8b8c2}.r4f-sv3-live.is-running{background:#1f3d24;color:#6fcf97}.r4f-sv3-live.is-wait{background:#3d3418;color:#f2c94c}.r4f-sv3-live-dot{flex:0 0 auto;width:10px;height:10px;border-radius:50%;background:currentColor}.r4f-sv3-live.is-running .r4f-sv3-live-dot,.r4f-sv3-live.is-wait .r4f-sv3-live-dot{animation:r4f-sv3-live-pulse 1.4s ease-in-out infinite}@keyframes r4f-sv3-live-pulse{50%{opacity:.25}}.r4f-sv3-live-text{flex:1 1 auto;min-width:0}.r4f-sv3-live-title{font-size:16px;font-weight:700;font-variant-numeric:tabular-nums}.r4f-sv3-live-detail{overflow:hidden;font-size:12px;color:#d0d0d8;text-overflow:ellipsis;white-space:nowrap}.r4f-sv3-live-back{flex:0 0 auto;padding:6px 12px;border:1px solid currentColor;border-radius:999px;background:transparent;color:inherit;font-size:12px;font-weight:600;cursor:pointer}.r4f-sv3-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:10px;flex:0 0 auto}.r4f-sv3-stat{background:#1b1b1f;border:1px solid #2b2b30;border-radius:8px;padding:10px 12px;min-width:0}.r4f-sv3-stat-label{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#9a9aa6}.r4f-sv3-stat-value{margin-top:4px;font-size:22px;font-weight:700;font-variant-numeric:tabular-nums;line-height:1.1}.r4f-sv3-stat-sub{margin-top:2px;font-size:11px;color:#9a9aa6}.r4f-sv3-profit{color:#6fcf97}.r4f-sv3-potential{color:#a9d8f5}.r4f-sv3-coins{color:#f0c040}.r4f-sv3-dispute{color:#f2c94c}.r4f-sv3-lost{color:#eb5757}.r4f-sv3-log{flex:1 1 auto;min-height:0;overflow-y:auto;border:1px solid #2b2b30;border-radius:8px;background:#181818;font-size:13px;font-variant-numeric:tabular-nums}.r4f-sv3-row{display:grid;grid-template-columns:64px 52px minmax(0,1fr);gap:8px;align-items:baseline;padding:5px 12px;border-bottom:1px solid #222226}.r4f-sv3-time{color:#9a9aa6;font-size:12px}.r4f-sv3-tag{font-size:11px;font-weight:700;letter-spacing:.04em;text-align:center;padding:2px 0;border-radius:4px}.r4f-sv3-tag-won{background:#1f3d24;color:#6fcf97}.r4f-sv3-tag-bid{background:#1f2a3d;color:#8fb6ff}.r4f-sv3-tag-lost{background:#3d1f1f;color:#eb5757}.r4f-sv3-tag-sell{background:#3d3418;color:#f0c040}.r4f-sv3-tag-warn{background:#3d3418;color:#f2c94c}.r4f-sv3-tag-info{background:#2a2a2e;color:#c8c8d0}.r4f-sv3-empty{padding:12px;color:#888}.r4f-sv3-divider{color:#777;font-size:11px;border-top:1px solid #2b2b30;margin:8px 12px;padding-top:4px}.r4f-sv3-latest{position:absolute;right:12px;bottom:12px;font-size:12px;font-weight:600;background:#2a2a2e;color:#e8e8ec;border:1px solid #333;border-radius:999px;padding:4px 10px;cursor:pointer}.r4f-sv3-stop{background:transparent;border:1px solid #8a3a3a;color:#ff8a80}.r4f-sv3-close{background:transparent;border:1px solid #333;color:#e0e0e0}@media (max-width: 900px){.r4f-sv3-content{grid-template-columns:1fr;overflow-y:auto}.r4f-sv3-history-list{max-height:160px}.r4f-sv3-log,.r4f-sv3-pages-shell{min-height:180px}}@media (max-width: 640px){.r4f-sv3-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}.r4f-sv4-modal{width:min(95vw,1020px);height:min(92vh,720px)}.r4f-sv4-body{display:flex;flex-direction:column;overflow:hidden;gap:10px}.r4f-sv4-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;flex:0 0 auto}.r4f-sv4-content{display:grid;flex:1 1 auto;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:12px;overflow:hidden;min-height:0}@media (max-width: 900px){.r4f-sv4-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.r4f-sv4-content{grid-template-columns:1fr;overflow-y:auto}}


        `;
    let styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);
    const tabStyleSheet = document.createElement("style");
    tabStyleSheet.innerText = `
.r4f-tab-view{overflow-y:auto}
.r4f-native-tab-content{min-height:85%}
.r4f-tab-page{display:grid;gap:14px;width:100%;max-width:980px;margin:0 auto;padding:18px 14px 28px;box-sizing:border-box}
.r4f-tab-page-header{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.r4f-tab-page-title{margin:0;font-size:1.4rem;color:#f6f7fb}
.r4f-tab-page-version{font-size:.82rem;letter-spacing:.08em;text-transform:uppercase;color:#ffffffbf}
.r4f-panel-inline{position:static;width:100%;max-height:none;border-radius:18px;box-shadow:none;border-color:#ffffff14;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.r4f-panel-inline:after{content:none}
.r4f-fallback-panel{position:fixed;z-index:2147482000;overflow-y:auto;background:#191820;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}
@media screen and (max-width:720px){.r4f-tab-page{padding:12px 10px 20px}.r4f-panel-inline{grid-template-columns:minmax(0,1fr)}}
`;
    document.head.appendChild(tabStyleSheet);

  function waitForBody(fn) {
    if (document.body) return fn();
    const obs = new MutationObserver(() => {
      if (document.body) {
        obs.disconnect();
        fn();
      }
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
  }

  const EXPECTED_BUNDLE_VERSION = "v12.5.106";
  const startupState = {
    failed: false,
    reason: null,
  };
  const eaWindow = typeof unsafeWindow !== "undefined" && unsafeWindow ? unsafeWindow : window;

  function cacheLastUTSID(value) {
    if (typeof value !== "string") return;
    const sid = value.trim();
    if (!sid) return;
    const changed = sid !== eaWindow.__fcxLastUTSID;
    eaWindow.__fcxLastUTSID = sid;
    window.__fcxLastUTSID = sid;
    try {
      sessionStorage.setItem("fcx.lastUTSID", sid);
    } catch {
      // Ignore storage errors (private mode/quota/etc)
    }
    if (changed) {
      console.debug("[R4F] X-UT-SID refreshed (" + sid.length + " chars)");
    }
  }

  function readUTSIDFromHeaders(headers) {
    if (!headers) return null;

    try {
      if (typeof Headers !== "undefined" && headers instanceof Headers) {
        return headers.get("X-UT-SID");
      }
    } catch {
      // Ignore and continue to other formats.
    }

    if (Array.isArray(headers)) {
      for (const entry of headers) {
        if (!Array.isArray(entry) || entry.length < 2) continue;
        const [name, value] = entry;
        if (typeof name === "string" && name.toLowerCase() === "x-ut-sid") {
          return value;
        }
      }
      return null;
    }

    if (typeof headers === "object") {
      for (const [name, value] of Object.entries(headers)) {
        if (typeof name === "string" && name.toLowerCase() === "x-ut-sid") {
          return value;
        }
      }
    }

    return null;
  }

  function installUTSIDCapture() {
    if (eaWindow.__r4fUTSIDCaptureInstalled) return;
    eaWindow.__r4fUTSIDCaptureInstalled = true;

    if (typeof eaWindow.fetch === "function") {
      const originalFetch = eaWindow.fetch;
      eaWindow.fetch = function (...args) {
        try {
          const input = args[0];
          const init = args[1];
          // Capture from a Request object (e.g. fetch(new Request(url, { headers })))
          if (input && typeof Request !== "undefined" && input instanceof Request) {
            const sidFromRequest = readUTSIDFromHeaders(input.headers);
            if (sidFromRequest) cacheLastUTSID(sidFromRequest);
          }
          // Capture from init.headers (covers fetch(url, { headers: { "X-UT-SID": ... } }))
          const sidFromInit = readUTSIDFromHeaders(init?.headers);
          if (sidFromInit) {
            cacheLastUTSID(sidFromInit);
          }
        } catch {
          // Ignore and continue fetch.
        }
        return originalFetch.apply(this, args);
      };
    }

    if (eaWindow.XMLHttpRequest?.prototype?.setRequestHeader) {
      const xhrProto = eaWindow.XMLHttpRequest.prototype;
      if (!xhrProto.__r4fUTSIDHeaderPatched) {
        const originalSetRequestHeader = xhrProto.setRequestHeader;
        xhrProto.setRequestHeader = function (name, value) {
          try {
            if (typeof name === "string" && name.toLowerCase() === "x-ut-sid") {
              cacheLastUTSID(value);
            }
          } catch {
            // Ignore and continue XHR header setup.
          }
          return originalSetRequestHeader.apply(this, arguments);
        };
        xhrProto.__r4fUTSIDHeaderPatched = true;
      }
    }
  }

  installUTSIDCapture();

  // Probe EA's session service directly every 30 s so that a rotated SID is
  // picked up even when no fetch/XHR carrying the new SID has fired yet.
  function installUTSIDSessionProbe() {
    const PROBE_INTERVAL_MS = 30_000;

    function probeSession() {
      try {
        const servicesApi = getEAServices();
        if (!servicesApi?.Authentication) return;
        const session = servicesApi.Authentication.getUtasSession();
        if (session && typeof session.sid === "string" && session.sid) {
          cacheLastUTSID(session.sid);
        }
      } catch {
        // Ignore probe errors — EA services may not be ready yet.
      }
    }

    probeSession();
    setInterval(probeSession, PROBE_INTERVAL_MS);
  }

  installUTSIDSessionProbe();

  async function initDecisionLogging() {
    if (!window.React4Football?.decisionLogger) {
      console.warn("[R4F] Decision logger bundle API not available");
      return;
    }

    try {
      await window.React4Football.initDecisionLogging();
      window.R4FDecisionLogger = window.React4Football.decisionLogger;
      console.log("[R4F] Decision logger ready");
    } catch (error) {
      console.error("[R4F] Failed to initialize decision logger", error);
    }
  }

  function getEAServices() {
    if (eaWindow?.services) return eaWindow.services;
    if (typeof services !== "undefined") return services;
    return null;
  }

  function getNegativeNotificationType() {
    if (typeof UINotificationType !== "undefined") return UINotificationType.NEGATIVE;
    return eaWindow?.UINotificationType?.NEGATIVE;
  }

  function showNotification(message, type = getNegativeNotificationType()) {
    const servicesApi = getEAServices();
    if (servicesApi?.Notification?.queue) {
      servicesApi.Notification.queue(type === undefined ? [message] : [message, type]);
    } else {
      const logger = type === getNegativeNotificationType() ? console.error : console.log;
      logger("[R4F]", message);
    }
  }

  function failStartup(message) {
    if (startupState.failed) return false;
    startupState.failed = true;
    startupState.reason = message;
    showNotification(message, getNegativeNotificationType());
    return false;
  }

  // Degraded startup: a subsystem that needs EA internals is unavailable, but the
  // R4F tab itself must still load. Never sets startupState.failed.
  function warnDegraded(message) {
    console.warn("[R4F]", message);
    showNotification(message, getNegativeNotificationType());
    return false;
  }

  function runUserscriptPreflight(options = {}) {
    const { requireBundle = false, requireEAComponents = false, requireSession = true } = options;

    if (!document.body) {
      return failStartup("React4Football could not find the page body. Refresh and try again.");
    }

    if (requireBundle) {
      if (!window.React4Football || typeof window.React4Football.mount !== "function") {
        return failStartup("React4Football bundle not loaded.");
      }

      const bundleVersion = window.React4Football.version;
      if (!bundleVersion) {
        return failStartup("React4Football bundle version is missing.");
      }

      if (bundleVersion !== EXPECTED_BUNDLE_VERSION) {
        return failStartup(
          `Version mismatch: userscript expects ${EXPECTED_BUNDLE_VERSION}, got ${bundleVersion}.`
        );
      }
    }

    if (requireEAComponents) {
      const eaReady =
        typeof UTSlotActionPanelView !== "undefined"
        || typeof UTDefaultActionPanelView !== "undefined"
        || typeof eaWindow.UTSlotActionPanelView !== "undefined"
        || typeof eaWindow.UTDefaultActionPanelView !== "undefined";
      if (!eaReady) {
        return failStartup("EA Web App not ready yet. Refresh and try again.");
      }
    }

    if (requireSession && !isEaSessionReady()) {
      return failStartup("No UT session found. Open Ultimate Team and log in first.");
    }

    return true;
  }

  const R4F_TAB_TAG = 7426;
  const R4F_TAB_TITLE = "R4F";

  function getUTGameTabBarControllerCtor() {
    return eaWindow.UTGameTabBarController
      || (typeof UTGameTabBarController !== "undefined" ? UTGameTabBarController : null);
  }

  function getUTGameFlowNavigationControllerCtor() {
    return eaWindow.UTGameFlowNavigationController
      || (typeof UTGameFlowNavigationController !== "undefined" ? UTGameFlowNavigationController : null);
  }

  function getUTTabBarItemViewCtor() {
    return eaWindow.UTTabBarItemView
      || (typeof UTTabBarItemView !== "undefined" ? UTTabBarItemView : null);
  }

  function getUTHomeHubViewControllerCtor() {
    return eaWindow.UTHomeHubViewController
      || (typeof UTHomeHubViewController !== "undefined" ? UTHomeHubViewController : null);
  }

  function getUTHomeHubViewCtor() {
    return eaWindow.UTHomeHubView
      || (typeof UTHomeHubView !== "undefined" ? UTHomeHubView : null);
  }

  function getJSUtilsApi() {
    return eaWindow.JSUtils || (typeof JSUtils !== "undefined" ? JSUtils : null);
  }

  function getDOMKitApi() {
    return eaWindow.DOMKit || (typeof DOMKit !== "undefined" ? DOMKit : null);
  }

  const R4F_TAB_DEPENDENCIES = [
    { name: "UTGameTabBarController", available: () => Boolean(getUTGameTabBarControllerCtor()) },
    { name: "UTGameFlowNavigationController", available: () => Boolean(getUTGameFlowNavigationControllerCtor()) },
    { name: "UTTabBarItemView", available: () => Boolean(getUTTabBarItemViewCtor()) },
    { name: "UTHomeHubViewController", available: () => Boolean(getUTHomeHubViewControllerCtor()) },
    { name: "UTHomeHubView", available: () => Boolean(getUTHomeHubViewCtor()) },
  ];

  function getMissingR4FTabDependencies() {
    return R4F_TAB_DEPENDENCIES
      .filter(dep => !dep.available())
      .map(dep => dep.name);
  }

  function warnR4FTabDependencyFailure(prefix, missingDeps) {
    const message = `[R4F] ${prefix}. Missing EA dependency: ${missingDeps.join(", ")}`;
    console.warn(message);
    showNotification(message, getNegativeNotificationType());
  }

  function R4FTabController() {
    const HomeHubViewController = getUTHomeHubViewControllerCtor();
    if (typeof HomeHubViewController === "function") {
      HomeHubViewController.call(this);
    }
  }

  function R4FTabView() {
    const HomeHubView = getUTHomeHubViewCtor();
    if (typeof HomeHubView === "function") {
      HomeHubView.call(this);
    }
  }

  function createR4FTabItem() {
    const TabBarItemView = getUTTabBarItemViewCtor();
    if (typeof TabBarItemView !== "function") {
      throw new Error("UTTabBarItemView is unavailable");
    }
    const tab = new TabBarItemView();
    tab.init();
    tab.setTag(R4F_TAB_TAG);
    tab.setText(R4F_TAB_TITLE);
    tab.addClass("icon-settings");
    return tab;
  }

  function wireR4FTabInheritance() {
    if (R4FTabController.prototype.__r4fWired) {
      return;
    }

    const HomeHubViewController = getUTHomeHubViewControllerCtor();
    const HomeHubView = getUTHomeHubViewCtor();
    if (typeof HomeHubViewController !== "function" || typeof HomeHubView !== "function") {
      throw new Error("UTHomeHub base classes are unavailable");
    }

    const jsUtils = getJSUtilsApi();
    if (jsUtils?.inherits) {
      jsUtils.inherits(R4FTabController, HomeHubViewController);
      jsUtils.inherits(R4FTabView, HomeHubView);
    } else {
      R4FTabController.prototype = Object.create(HomeHubViewController.prototype);
      R4FTabController.prototype.constructor = R4FTabController;
      R4FTabView.prototype = Object.create(HomeHubView.prototype);
      R4FTabView.prototype.constructor = R4FTabView;
    }

    R4FTabController.prototype.getNavigationTitle = function () {
      return "React 4 Football";
    };

    R4FTabController.prototype.viewDidAppear = function () {
      this.getNavigationController().setNavigationVisibility(true, true);
      const view = typeof this.getView === "function" ? this.getView() : null;
      if (view && typeof view.mountReactApp === "function") {
        view.mountReactApp();
      }
    };

    R4FTabController.prototype.viewWillDisappear = function () {
      this.getNavigationController().setNavigationVisibility(false, false);
    };

    R4FTabController.prototype._getViewInstanceFromData = function () {
      return new R4FTabView();
    };

    R4FTabView.prototype.init = function () {
      try {
        if (this.__root && this.__root.parentNode) {
          return;
        }
        this._generate();
        if (typeof this.getRootElement !== "function") {
          this.getRootElement = () => this.__root;
        }
      } catch (error) {
        console.warn("[R4F] tab view init failed:", error);
      }
    };

    R4FTabView.prototype.mountReactApp = function () {
      if (this.__reactUnmount || !this.__mountPoint) {
        return;
      }
      if (!window.React4Football || typeof window.React4Football.mount !== "function") {
        console.warn("[R4F] React bundle mount() is unavailable while rendering tab content");
        return;
      }
      try {
        this.__reactUnmount = window.React4Football.mount(this.__mountPoint);
      } catch (error) {
        console.warn("[R4F] failed to mount React inside tab view:", error);
      }
    };

    R4FTabView.prototype._generate = function () {
      const root = document.createElement("div");
      root.classList.add("ut-market-search-filters-view", "floating", "r4f-tab-view");
      root.id = "r4f-native-tab-view";

      const content = document.createElement("div");
      content.classList.add("ut-pinned-list", "r4f-native-tab-content");
      root.appendChild(content);

      const mountPoint = document.createElement("div");
      mountPoint.id = "r4f-native-tab-root";
      content.appendChild(mountPoint);

      this.__mountPoint = mountPoint;
      this.__root = root;
    };

    R4FTabView.prototype.destroyGeneratedElements = function () {
      if (typeof this.__reactUnmount === "function") {
        this.__reactUnmount();
      }
      this.__reactUnmount = null;
      try {
        const domKit = getDOMKitApi();
        if (typeof domKit?.remove === "function") {
          domKit.remove(this.__root);
        } else if (this.__root?.parentNode) {
          this.__root.parentNode.removeChild(this.__root);
        }
      } catch (error) {
        console.warn("[R4F] failed to remove tab root:", error);
      }
      this.__mountPoint = null;
      this.__root = null;
    };

    R4FTabController.prototype.__r4fWired = true;
  }

  function hasR4FTabController(tabs) {
    return tabs.some(tabController => {
      const tabBarItem = tabController?.tabBarItem;
      if (!tabBarItem) {
        return false;
      }
      const tag =
        typeof tabBarItem.getTag === "function"
          ? tabBarItem.getTag()
          : (tabBarItem.tag ?? tabBarItem._tag);
      return Number(tag) === R4F_TAB_TAG;
    });
  }

  function installR4FTabPatch() {
    const missingDeps = getMissingR4FTabDependencies();
    if (missingDeps.length > 0) {
      warnR4FTabDependencyFailure("cannot install native tab patch", missingDeps);
      return false;
    }

    const TabBarController = getUTGameTabBarControllerCtor();
    const proto = TabBarController?.prototype;
    if (!proto || typeof proto.initWithViewControllers !== "function") {
      console.warn("[R4F] cannot install native tab patch: UTGameTabBarController.prototype.initWithViewControllers is missing");
      return false;
    }

    if (proto.__r4fPatched) {
      return true;
    }

    const originalInitWithViewControllers = proto.initWithViewControllers;
    proto.initWithViewControllers = function (tabs) {
      const viewControllers = Array.isArray(tabs) ? tabs : [];

      if (!hasR4FTabController(viewControllers)) {
        try {
          const NavController = getUTGameFlowNavigationControllerCtor();
          if (typeof NavController !== "function") {
            throw new Error("UTGameFlowNavigationController is unavailable");
          }
          const navController = new NavController();
          navController.initWithRootController(new R4FTabController());
          navController.tabBarItem = createR4FTabItem();
          viewControllers.push(navController);
        } catch (error) {
          console.warn("[R4F] failed to attach native R4F tab:", error);
        }
      }

      return originalInitWithViewControllers.call(this, viewControllers);
    };

    proto.__r4fPatched = true;
    console.log("[R4F] native tab patch installed");
    return true;
  }

  // ---- DOM fallback tab ----
  // EA renames/hides its UT* globals on each game cycle, which breaks the prototype
  // patch above. The tab bar markup (nav.ut-tab-bar > button.ut-tab-bar-item) has been
  // stable across cycles, so fall back to appending our own tab button and mounting
  // React into a fixed panel positioned over EA's content area.

  const R4F_FALLBACK_TAB_CLASS = "r4f-fallback-tab-item";
  const R4F_CONTENT_SELECTOR = ".ut-navigation-container-view--content";

  let fallbackPanelState = null;

  function positionFallbackPanel(panel) {
    const rect = document.querySelector(R4F_CONTENT_SELECTOR)?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) {
      // EA's content area is not measurable yet — sit below the nav bar.
      panel.style.top = "64px";
      panel.style.left = "0px";
      panel.style.width = "100vw";
      panel.style.height = "calc(100vh - 64px)";
      return;
    }
    panel.style.top = `${rect.top}px`;
    panel.style.left = `${rect.left}px`;
    panel.style.width = `${rect.width}px`;
    panel.style.height = `${rect.height}px`;
  }

  function ensureFallbackPanel() {
    if (fallbackPanelState?.panel?.isConnected) return fallbackPanelState;

    if (typeof fallbackPanelState?.unmount === "function") {
      try {
        fallbackPanelState.unmount();
      } catch (error) {
        console.warn("[R4F] failed to unmount detached fallback panel:", error);
      }
    }

    const panel = document.createElement("div");
    panel.id = "r4f-fallback-panel";
    panel.classList.add("r4f-tab-view", "r4f-fallback-panel");
    panel.style.display = "none";

    const content = document.createElement("div");
    content.classList.add("r4f-native-tab-content");
    panel.appendChild(content);

    const mountPoint = document.createElement("div");
    mountPoint.id = "r4f-fallback-tab-root";
    content.appendChild(mountPoint);

    document.body.appendChild(panel);
    fallbackPanelState = { panel, mountPoint, unmount: null };
    return fallbackPanelState;
  }

  function hideFallbackPanel() {
    if (fallbackPanelState?.panel) {
      fallbackPanelState.panel.style.display = "none";
    }
  }

  function showFallbackPanel() {
    const state = ensureFallbackPanel();
    positionFallbackPanel(state.panel);
    state.panel.style.display = "block";

    if (state.unmount) return;
    if (!window.React4Football || typeof window.React4Football.mount !== "function") {
      console.warn("[R4F] React bundle mount() is unavailable while opening the fallback tab");
      return;
    }
    try {
      state.unmount = window.React4Football.mount(state.mountPoint);
    } catch (error) {
      console.warn("[R4F] failed to mount React inside the fallback panel:", error);
    }
  }

  function installDomFallbackTab() {
    const tabBar = document.querySelector("nav.ut-tab-bar");
    if (!tabBar) return false;
    if (tabBar.querySelector(`.${R4F_FALLBACK_TAB_CLASS}`)) return true;

    const button = document.createElement("button");
    button.classList.add("ut-tab-bar-item", "icon-settings", R4F_FALLBACK_TAB_CLASS);
    const label = document.createElement("span");
    label.textContent = R4F_TAB_TITLE;
    button.appendChild(label);

    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      for (const item of tabBar.querySelectorAll(".ut-tab-bar-item")) {
        item.classList.remove("selected");
      }
      button.classList.add("selected");
      showFallbackPanel();
    });

    // Selecting any EA tab hands the content area back to the Web App.
    tabBar.addEventListener("click", event => {
      const item = event.target.closest?.(".ut-tab-bar-item");
      if (!item || item === button) return;
      button.classList.remove("selected");
      hideFallbackPanel();
    }, true);

    tabBar.appendChild(button);
    return true;
  }

  function keepFallbackTabInstalled() {
    const RECHECK_INTERVAL_MS = 2_000;
    setInterval(() => {
      installDomFallbackTab();
      if (fallbackPanelState?.panel?.style.display === "block") {
        positionFallbackPanel(fallbackPanelState.panel);
      }
    }, RECHECK_INTERVAL_MS);

    window.addEventListener("resize", () => {
      if (fallbackPanelState?.panel?.style.display === "block") {
        positionFallbackPanel(fallbackPanelState.panel);
      }
    });
  }

  function isBundleReadyForNativeTab() {
    if (!window.React4Football || typeof window.React4Football.mount !== "function") {
      return false;
    }

    const bundleVersion = window.React4Football.version;
    if (!bundleVersion) {
      return false;
    }

    if (bundleVersion !== EXPECTED_BUNDLE_VERSION) {
      failStartup(`Version mismatch: userscript expects ${EXPECTED_BUNDLE_VERSION}, got ${bundleVersion}.`);
      return false;
    }

    return true;
  }

  function ensureNativeTabInjection() {
    const RETRY_INTERVAL_MS = 500;
    const WARN_EVERY_ATTEMPTS = 60;
    // Give EA's own boot a few seconds before deciding its classes are gone for good.
    const FALLBACK_AFTER_ATTEMPTS = 20;
    let attempts = 0;
    let injected = false;

    function attemptInstall() {
      if (startupState.failed || injected) return;
      attempts += 1;

      if (!isBundleReadyForNativeTab()) {
        setTimeout(attemptInstall, RETRY_INTERVAL_MS);
        return;
      }

      const missingDeps = getMissingR4FTabDependencies();
      if (missingDeps.length > 0) {
        if (attempts >= FALLBACK_AFTER_ATTEMPTS && installDomFallbackTab()) {
          injected = true;
          keepFallbackTabInstalled();
          console.warn(
            `[R4F] EA tab classes unavailable (${missingDeps.join(", ")}); installed DOM fallback tab`
          );
          return;
        }
        if (attempts % WARN_EVERY_ATTEMPTS === 0) {
          console.warn(`[R4F] waiting for native tab dependencies: ${missingDeps.join(", ")}`);
        }
        setTimeout(attemptInstall, RETRY_INTERVAL_MS);
        return;
      }

      try {
        wireR4FTabInheritance();
        injected = installR4FTabPatch();
      } catch (error) {
        console.warn("[R4F] native tab injection failed; retrying:", error);
      }

      if (!injected) {
        setTimeout(attemptInstall, RETRY_INTERVAL_MS);
      }
    }

    attemptInstall();
  }

  waitForBody(() => {
    initDecisionLogging();
    ensureNativeTabInjection();
  });

  // =====================================================
  // Lock Player Functionality - DOM Injection
  // =====================================================

  const LOCKED_ITEMS_KEY = "fcx.lockedItems";
  let cachedLockedItems = null;

  // Utility functions for managing locked items
  function getLockedItems() {
    if (cachedLockedItems !== null) {
      return cachedLockedItems;
    }
    cachedLockedItems = [];
    const stored = localStorage.getItem(LOCKED_ITEMS_KEY);
    if (stored) {
      try {
        cachedLockedItems = JSON.parse(stored);
      } catch (e) {
        console.error("[R4F] Error parsing locked items:", e);
        cachedLockedItems = [];
      }
    }
    return cachedLockedItems;
  }

  function saveLockedItems() {
    localStorage.setItem(LOCKED_ITEMS_KEY, JSON.stringify(cachedLockedItems));
  }

  function isItemLocked(item) {
    const lockedItems = getLockedItems();
    return lockedItems.includes(item.definitionId);
  }

  function lockItem(item) {
    const lockedItems = getLockedItems();
    if (!lockedItems.includes(item.definitionId)) {
      lockedItems.push(item.definitionId);
      saveLockedItems();
      return true;
    }
    return false;
  }

  function unlockItem(item) {
    const lockedItems = getLockedItems();
    const index = lockedItems.indexOf(item.definitionId);
    if (index > -1) {
      lockedItems.splice(index, 1);
      saveLockedItems();
      return true;
    }
    return false;
  }

  // Helper function to insert element after another
  function insertAfter(newNode, referenceNode) {
    if (referenceNode && referenceNode.parentNode) {
      referenceNode.parentNode.insertBefore(newNode, referenceNode.nextSibling);
    }
  }

  // Helper function to update locked class on DOM elements by definitionId
  function updateLockedVisual(definitionId, isLocked) {
    const elements = document.querySelectorAll(`[data-definition-id="${definitionId}"]`);
    elements.forEach(el => {
      if (isLocked) {
        el.classList.add("locked");
      } else {
        el.classList.remove("locked");
      }
    });
  }

  const EXCLUDE_CONFIG_KEY = "fcx.excludeConfig";

  /** EA anti-automation / rate-limit responses: auto-disable unassigned price overlay. */
  const UNASSIGNED_PRICE_AUTO_OFF_STATUSES = new Set([426, 429, 503, 512]);

  /** Coalesce concurrent unassigned price fetches per definitionId (throttled path in bundle). */
  const unassignedPriceInFlight = new Map();

  function loadExcludeConfig() {
    try {
      const stored = localStorage.getItem(EXCLUDE_CONFIG_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          priceCheckEnabled: parsed.priceCheckEnabled !== false,
          priceCheckOnUnassignedEnabled: parsed.priceCheckOnUnassignedEnabled !== false,
        };
      }
    } catch (e) {
      console.error("[R4F] Error reading exclude config:", e);
    }
    return { priceCheckEnabled: true, priceCheckOnUnassignedEnabled: true };
  }

  function formatPriceK(n) {
    if (typeof n !== "number" || !Number.isFinite(n)) return "";
    return Math.round(n).toLocaleString("de-DE");
  }

  function formatPriceLabel(cached) {
    if (!cached || !cached.status) return "";
    if (cached.status === "untradable") return "Untradeable";
    if (cached.status === "not-found") return "Extinct";
    if (cached.status === "error") return "Error";
    if (cached.status === "priced") {
      const n = cached.lowestBin != null ? cached.lowestBin : cached.averageBin;
      return n != null ? formatPriceK(n) : "—";
    }
    return "";
  }

  /** Transfer-market / cache id for players (matches React PricedPlayerCard: assetId as definitionId). */
  function getPlayerPriceDefinitionId(item) {
    if (!item || !item.isPlayer || !item.isPlayer()) return null;
    if (typeof item.assetId === "number" && item.assetId > 0) return item.assetId;
    if (typeof item.definitionId === "number" && item.definitionId > 0) return item.definitionId;
    return null;
  }

  async function injectPlayerItemPrice(rootEl, item) {
    const config = loadExcludeConfig();

    function removePriceChrome() {
      const stale = rootEl.querySelector(".r4f-price-label");
      if (stale) stale.remove();
      rootEl.classList.remove("r4f-price-label-host");
    }

    if (!config.priceCheckEnabled) {
      removePriceChrome();
      return;
    }
    if (!config.priceCheckOnUnassignedEnabled) {
      removePriceChrome();
      return;
    }
    if (!item || item.untradeable) return;

    const definitionId = getPlayerPriceDefinitionId(item);
    if (definitionId == null) return;

    if (typeof window.R4F?.priceCache?.get !== "function") return;
    if (typeof window.R4F?.priceProvider?.get !== "function") return;

    rootEl.classList.add("r4f-price-label-host");

    let label = rootEl.querySelector(".r4f-price-label");
    if (!label) {
      label = document.createElement("span");
      label.className = "r4f-price-label";
      rootEl.appendChild(label);
    }
    label.textContent = "…";

    try {
      const cached = await window.R4F.priceCache.get(definitionId);
      if (cached) {
        label.textContent = formatPriceLabel(cached);
        return;
      }

      let flight = unassignedPriceInFlight.get(definitionId);
      if (!flight) {
        flight = (async () => {
          try {
            const result = await window.R4F.priceProvider.get(definitionId);
            if (
              result.status === "error" &&
              result.httpStatus !== undefined &&
              UNASSIGNED_PRICE_AUTO_OFF_STATUSES.has(result.httpStatus)
            ) {
              if (typeof window.R4F.disablePriceCheckOnUnassigned === "function") {
                window.R4F.disablePriceCheckOnUnassigned(result.httpStatus);
              }
            }
            if (result.status === "priced" || result.status === "not-found") {
              if (typeof window.R4F.priceCache.set === "function") {
                await window.R4F.priceCache.set(definitionId, result);
              }
            }
            return result;
          } finally {
            unassignedPriceInFlight.delete(definitionId);
          }
        })();
        unassignedPriceInFlight.set(definitionId, flight);
      }

      const result = await flight;
      if (result.status === "priced") {
        label.textContent = formatPriceLabel(result);
      } else if (result.status === "not-found") {
        label.textContent = "Extinct";
      } else if (result.status === "untradable") {
        label.textContent = "Untradeable";
      } else if (result.status === "error") {
        label.textContent = "Error";
      } else {
        label.textContent = "—";
      }
    } catch (err) {
      if (err && err.name === "AbortError") return;
      console.warn("[R4F] injectPlayerItemPrice failed:", err);
      label.textContent = "—";
    }
  }

  // =====================================================
  // Quick Buy helpers
  // =====================================================

  function tryReadPaletoolsPrice(item) {
    const el = document.querySelector(
      `[data-definition-id="${item.definitionId}"] .r4f-price-label`
    );
    if (el && el.textContent && /^\d[\d,.]*$/.test(el.textContent.trim())) {
      return parseInt(el.textContent.replace(/[^\d]/g, ""), 10);
    }
    return item.lastSalePrice > 0 ? item.lastSalePrice : null;
  }

  // Next listable price on the EA ladder (150, 200 … 950, 1000, 1100 …).
  // Step size follows the current price: 50 under 1000, 100 from 1000,
  // 250 above 9900, 500 from 50000, 1000 from 100000.
  function listablePriceStep(value) {
    return value >= 100000 ? 1000 :
      value >= 50000 ? 500 :
      value > 9900 ? 250 :
      value >= 1000 ? 100 :
      50;
  }

  function nextListablePriceStep(price) {
    const value = Number(price);
    if (!Number.isFinite(value) || value < 150) return 150;
    const step = listablePriceStep(value);
    return Math.min(15000000, Math.floor(value / step) * step + step);
  }

  // One rung down the same ladder. Step size is taken from the price
  // just below the current value so 1000 → 950 and 10000 → 9900.
  function previousListablePriceStep(price) {
    const value = Number(price);
    if (!Number.isFinite(value) || value <= 150) return 150;
    const step =
      value > 100000 ? 1000 :
      value > 50000 ? 500 :
      value > 10000 ? 250 :
      value > 1000 ? 100 :
      50;
    return Math.max(150, Math.floor((value - 1) / step) * step);
  }

  // Losing the cheapest card and paying a few listable steps more is still a buy
  // (250 → 400). A thin-market jump is not (400 → 1,200). The 2× cap stops a
  // step-size bug from chasing a spike. A skipped jump is remembered for a few
  // minutes so the next click during that rush does not pay the spiked price.
  const CONCEPT_BUY_MAX_STEPS = 4;
  const CONCEPT_BUY_RUSH_MS = 3 * 60 * 1000;

  function conceptBuyCeiling(anchorPrice) {
    const anchor = Number(anchorPrice);
    if (!Number.isFinite(anchor) || anchor <= 0) return 0;
    let price = anchor;
    for (let step = 0; step < CONCEPT_BUY_MAX_STEPS; step += 1) {
      const next = nextListablePriceStep(price);
      if (!Number.isFinite(next) || next <= price) break;
      price = next;
    }
    return Math.min(price, anchor * 2);
  }

  function classifyConceptRelist(anchorPrice, nextPrice) {
    const next = Number(nextPrice);
    const ceiling = conceptBuyCeiling(anchorPrice);
    if (!Number.isFinite(next) || next <= 0 || ceiling <= 0) return "skip";
    return next <= ceiling ? "buy" : "skip";
  }

  // Absolute cap for a concept buy. Empty max-price field uses the rating band.
  // A typed max replaces the band for every card. 0 and blank stay on the bands.
  // 64 and under includes ratings below 48. 75 and up includes ratings above 99.
  function conceptRatingCap(rating) {
    const value = Number(rating);
    if (!Number.isFinite(value) || value <= 0) return null;
    if (value <= 64) return 800;
    if (value <= 74) return 1200;
    return 1400;
  }

  function parseConceptBuyMaxPrice(raw) {
    const text = String(raw ?? "").replace(/,/g, "").trim();
    if (!text) return null;
    const typed = Number(text);
    if (!Number.isFinite(typed) || typed <= 0) return null;
    return typed;
  }

  function resolveConceptBuyCap(rating, override) {
    const typed = Number(override);
    if (Number.isFinite(typed) && typed > 0) return { max: typed, source: "override" };
    const band = conceptRatingCap(rating);
    if (band == null) return { max: null, source: "missing-rating" };
    return { max: band, source: "rating" };
  }

  function injectQuickBuyRow(panel, item) {
    if (panel._r4fQuickBuyRow) return;

    const row = document.createElement("div");
    row.className = "r4f-quick-buy-row";

    const input = document.createElement("input");
    input.type = "number";
    input.className = "r4f-quick-buy-input";
    input.placeholder = "Max Buy Now";
    input.min = "150";

    const stepDownBtn = document.createElement("button");
    stepDownBtn.type = "button";
    stepDownBtn.textContent = "−";
    stepDownBtn.className = "r4f-quick-buy-step";
    stepDownBtn.title = "Decrease by one market price step";
    stepDownBtn.setAttribute("aria-label", "Decrease price by one step");
    stepDownBtn.addEventListener("click", () => {
      const current = parseInt(input.value, 10);
      if (!Number.isFinite(current)) return;
      input.value = String(previousListablePriceStep(current));
    });

    const stepUpBtn = document.createElement("button");
    stepUpBtn.type = "button";
    stepUpBtn.textContent = "+";
    stepUpBtn.className = "r4f-quick-buy-step";
    stepUpBtn.title = "Increase by one market price step";
    stepUpBtn.setAttribute("aria-label", "Increase price by one step");
    stepUpBtn.addEventListener("click", () => {
      const current = parseInt(input.value, 10);
      if (!Number.isFinite(current)) return;
      input.value = String(nextListablePriceStep(current));
    });

    const copyBnpBtn = document.createElement("button");
    copyBnpBtn.textContent = "Copy";
    copyBnpBtn.title = "Copy Buy Now Price";
    copyBnpBtn.className = "r4f-copy-bnp-btn";
    copyBnpBtn.addEventListener("click", () => {
      const bnpLabel = Array.from(
        document.querySelectorAll('.ut-quick-list-panel-view .spinnerLabel')
      ).find(el => el.textContent.trim() === 'Buy Now Price:');
      const bnpInput = bnpLabel
        ? bnpLabel.closest('.panelActionRow').querySelector('input.ut-number-input-control')
        : null;
      if (bnpInput && bnpInput.value) {
        input.value = bnpInput.value.replace(/[^\d]/g, '');
      }
    });

    const btn = new UTGroupButtonControl();
    btn.init();
    btn.setText("Buy Now");

    btn.addTarget(panel, async () => {
      const maxBuyNow = parseInt(input.value, 10);
      if (!maxBuyNow || maxBuyNow < 150) return;
      btn.setInteractionState(false);
      btn.setText("Searching…");
      try {
        const defId = item.assetId ?? item.definitionId;
        const result = await searchMarket({ marketType: "player", definitionId: defId, maxb: maxBuyNow });
        const listing = result.withBin[0];
        if (!listing) {
          showNotification(`No listing ≤ ${maxBuyNow}`, UINotificationType.NEGATIVE);
        } else {
          await storeApiPut(`/trade/${listing.tradeId}/bid`, { bid: listing.buyNowPrice });
          showNotification(`Bought for ${listing.buyNowPrice} ✓`, UINotificationType.POSITIVE);
        }
      } catch (e) {
        showNotification("Quick Buy failed: " + e.message, UINotificationType.NEGATIVE);
      } finally {
        btn.setInteractionState(true);
        btn.setText("Buy Now");
      }
    }, EventType.TAP);

    row.appendChild(copyBnpBtn);
    row.appendChild(stepDownBtn);
    row.appendChild(input);
    row.appendChild(stepUpBtn);
    row.appendChild(btn.__root);
    panel.lockUnlockButton.__root.parentNode.insertBefore(row, panel.lockUnlockButton.__root);
    panel._r4fQuickBuyRow = row;
    panel._r4fQuickBuyInput = input;
  }

  // =====================================================
  // Search V2 — Add to Queue (Player Details + Search Results)
  // =====================================================

  const PLAYER_DETAILS_QUEUE_BUY_NOW = 600;

  function isQueueablePlayerItem(item) {
    return !!(
      item
      && !(item.loans > -1)
      && item.isPlayer
      && item.isPlayer()
      && item.id
      && !(item.isTimeLimited && item.isTimeLimited())
    );
  }

  function readPlayerDetailsDisplayName() {
    const active =
      document.querySelector(".DetailView .tns-slide-active .name.main-view") ||
      document.querySelector(".DetailView .tns-item:not([aria-hidden='true']) .name.main-view") ||
      document.querySelector(".DetailView .name.main-view");
    return active?.textContent?.trim() || "";
  }

  function buildSearchV2QueueInputFromItem(item) {
    const staticData = typeof item.getStaticData === "function" ? item.getStaticData() : null;
    const meta = item._metaData || staticData || {};
    return {
      id: item.definitionId ?? item.id,
      definitionId: item.definitionId,
      assetId: item.assetId ?? item.definitionId,
      resourceId: item.resourceId ?? item.definitionId,
      rating: item.rating,
      rareflag: item.rareflag,
      nation: item.nation,
      leagueId: item.leagueId,
      teamid: item.teamId ?? item.teamid,
      preferredPosition: item.preferredPosition,
      guidAssetId: item.guidAssetId,
      commonName: meta.commonName || item.commonName,
      firstName: meta.firstName || item.firstName,
      lastName: meta.lastName || item.lastName,
      name: item.name,
      displayNameFallback: readPlayerDetailsDisplayName(),
      buyNowPrice: PLAYER_DETAILS_QUEUE_BUY_NOW,
    };
  }

  function enqueuePlayerDetailsToSearchV2(item, options) {
    window.R4F = window.R4F || {};
    window.R4F.searchV2 = window.R4F.searchV2 || { pending: [], addToQueue: null };
    if (!Array.isArray(window.R4F.searchV2.pending)) {
      window.R4F.searchV2.pending = [];
    }

    const silent = !!(options && options.silent);
    const input = buildSearchV2QueueInputFromItem(item);
    const assetId = Number(input.assetId);
    if (!Number.isFinite(assetId) || assetId <= 0) {
      if (!silent) {
        showNotification("Could not add player to Search V2 queue", UINotificationType.NEGATIVE);
      }
      return false;
    }

    if (typeof window.R4F.searchV2.addToQueue === "function") {
      const ok = window.R4F.searchV2.addToQueue(input);
      if (!ok) {
        if (!silent) {
          showNotification("Could not add player to Search V2 queue", UINotificationType.NEGATIVE);
        }
        return false;
      }
      if (!silent) {
        showNotification("Added to Search V2 queue", UINotificationType.POSITIVE);
      }
      return true;
    }

    window.R4F.searchV2.pending.push(input);
    if (!silent) {
      showNotification("Added to Search V2 queue", UINotificationType.POSITIVE);
    }
    return true;
  }

  function getActionPanelRoot(panel) {
    return panel.__root
      || (typeof panel.getRootElement === "function" ? panel.getRootElement() : null)
      || panel._rootElement
      || null;
  }

  function getActionPanelButtonGroup(panel) {
    if (panel.__itemActions) return panel.__itemActions;
    const root = getActionPanelRoot(panel);
    if (!root || typeof root.querySelector !== "function") return null;
    return root.querySelector(".ut-button-group");
  }

  function injectAddToQueueButton(panel, item) {
    panel._r4fAddToQueueItem = item;

    if (panel._r4fAddToQueueButton) {
      return;
    }

    const lockRoot = panel.lockUnlockButton?.__root;
    const bioRoot = panel._btnBio?.__root || panel._bioButton?.__root;
    const anchor = lockRoot || bioRoot;
    const buttonGroup = getActionPanelButtonGroup(panel);
    if ((!anchor || !anchor.parentNode) && !buttonGroup) return;

    const button = new UTGroupButtonControl();
    button.init();
    button.setInteractionState(true);
    button.setText("Add to Queue");
    if (anchor?.parentNode) {
      insertAfter(button.__root, lockRoot || bioRoot);
    } else {
      buttonGroup.appendChild(button.__root);
    }

    button.addTarget(panel, () => {
      enqueuePlayerDetailsToSearchV2(panel._r4fAddToQueueItem || item);
    }, EventType.TAP);

    panel._r4fAddToQueueButton = button;
  }

  function actionButtonLabel(el) {
    if (!el) return "";
    const btnText = typeof el.querySelector === "function"
      ? el.querySelector(".btn-text")
      : null;
    return (btnText?.textContent || el.textContent || "").trim();
  }

  function findListOnTransferMarketButton(panel) {
    const root = getActionPanelRoot(panel);
    const detailPanel =
      (root && typeof root.closest === "function"
        ? root.closest(".DetailPanel")
        : null)
      || document.querySelector(
        ".ut-navigation-container-view.ui-layout-right .DetailPanel"
      );
    const scopes = [
      detailPanel?.querySelector?.(".ut-quick-list-panel-view"),
      detailPanel,
      root,
    ].filter(Boolean);

    for (const scope of scopes) {
      if (typeof scope.querySelectorAll !== "function") continue;
      const found = Array.from(scope.querySelectorAll("button")).find(
        (el) => actionButtonLabel(el) === "List on Transfer Market"
      );
      if (found) return found;
    }
    return null;
  }

  function removeOrphanSellAtMarketPriceButtons(group, keepRoot) {
    if (!group || typeof group.querySelectorAll !== "function") return;
    Array.from(group.querySelectorAll("button")).forEach((el) => {
      if (keepRoot && el === keepRoot) return;
      const isOurs =
        el.classList?.contains("r4f-sell-at-market-price")
        || actionButtonLabel(el) === "Sell at Market Price";
      if (isOurs) el.remove();
    });
  }

  function findSelectedUnassignedListItem(root) {
    const scope = root && typeof root.querySelector === "function" ? root : document;
    const list = scope.querySelector(".ut-unassigned-view.ui-layout-left ul.itemList");
    if (!list) return null;
    return list.querySelector("li.listFUTItem.selected");
  }

  function unassignedListRows(list) {
    return Array.from(list?.children || []).filter((el) => el.classList?.contains("listFUTItem"));
  }

  function unassignedRowItemId(row) {
    const node = typeof row?.querySelector === "function"
      ? row.querySelector("[data-lock-override-id]")
      : null;
    const id = Number(node?.getAttribute?.("data-lock-override-id"));
    return Number.isFinite(id) ? id : null;
  }

  function itemRecord(value) {
    if (!value || typeof value !== "object" || value.id == null) return null;
    const id = Number(value.id);
    return Number.isFinite(id) ? value : null;
  }

  function itemArray(value) {
    if (!Array.isArray(value) || value.length === 0) return null;
    const items = value.map(itemRecord).filter(Boolean);
    return items.length ? items : null;
  }

  function readViewItems(view) {
    if (!view || typeof view !== "object") return null;
    let fromGetter = null;
    if (typeof view.getItems === "function") {
      try {
        fromGetter = itemArray(view.getItems());
      } catch (error) {
        console.warn("[R4F] Unassigned list getItems failed", error);
      }
    }
    if (fromGetter) return fromGetter;
    const direct = itemArray(view.items)
      || itemArray(view._items)
      || itemArray(view._collection)
      || itemArray(view._data);
    if (direct) return direct;
    const sections = view._sections || view.sections;
    if (!Array.isArray(sections)) return null;
    const flat = [];
    sections.forEach((section) => {
      const nested = itemArray(section?.items) || itemArray(section?._items);
      if (nested) flat.push(...nested);
    });
    return flat.length ? flat : null;
  }

  function collectUnassignedListViews(list, extraViews) {
    const views = [];
    const seen = new Set();
    const push = (value) => {
      if (!value || typeof value !== "object" || seen.has(value)) return;
      seen.add(value);
      views.push(value);
    };
    const names = ["__view", "_view", "__controller", "_controller", "__itemList", "_list", "_itemList"];
    let node = list;
    while (node) {
      names.forEach((name) => push(node[name]));
      node = node.parentElement;
    }
    (extraViews || []).forEach((view) => {
      push(view);
      names.forEach((name) => push(view?.[name]));
    });
    return views;
  }

  function viewForRowCount(views, rowCount) {
    const ranked = views.map((view) => ({ view, items: readViewItems(view) }));
    return ranked.find((entry) => entry.items && entry.items.length === rowCount)
      || ranked.find((entry) => typeof entry.view?.selectListRow === "function" && entry.items)
      || ranked.find((entry) => entry.items)
      || null;
  }

  function itemOnRow(row) {
    const nodes = [row, row?.querySelector?.(".rowContent"), row?.querySelector?.(".entityContainer")];
    for (const node of nodes) {
      if (!node) continue;
      const direct = itemRecord(node.__item) || itemRecord(node._item) || itemRecord(node.item) || itemRecord(node.data);
      if (direct) return direct;
      const view = node.__view || node._view;
      const nested = itemRecord(view?.item) || itemRecord(view?._item) || itemRecord(view?.__item) || itemRecord(view?.data);
      if (nested) return nested;
    }
    return null;
  }

  function lookupEaItemById(id) {
    const numericId = Number(id);
    if (!Number.isFinite(numericId)) return null;
    const sources = [];
    try {
      if (typeof getEAServices === "function") sources.push(getEAServices()?.Item);
    } catch (error) {
      // The sell button can run before EA services exist.
    }
    try {
      if (typeof eaWindow !== "undefined") sources.push(eaWindow?.services?.Item, eaWindow?.repositories?.Item);
    } catch (error) {
      // eaWindow is absent in tests.
    }
    try {
      if (typeof services !== "undefined") sources.push(services?.Item);
    } catch (error) {
      // EA's services global is absent in tests.
    }

    for (const source of sources) {
      if (!source) continue;
      const dao = source.itemDao;
      const found = itemRecord(dao?._collection?.[numericId])
        || itemRecord(dao?._collection?.[String(numericId)])
        || callItemLookup(dao?.get, dao, numericId)
        || callItemLookup(dao?.getItem, dao, numericId)
        || callItemLookup(source.getItem, source, numericId)
        || callItemLookup(source.get, source, numericId);
      if (found && Number(found.id) === numericId) return found;
    }
    return null;
  }

  function callItemLookup(fn, owner, id) {
    if (typeof fn !== "function") return null;
    try {
      return itemRecord(fn.call(owner, id));
    } catch (error) {
      return null;
    }
  }

  function storedSellItemId(group) {
    const id = Number(group?._r4fSellAtMarketPriceItem?.id);
    return Number.isFinite(id) ? id : null;
  }

  function rememberNextSellItem(context, item) {
    const record = itemRecord(item);
    const soldId = Number(context?.soldItemId);
    if (!record || !context?.group || Number(record.id) === soldId) return false;
    context.group._r4fSellAtMarketPriceItem = record;
    if (typeof context.panel?.setItem === "function") {
      try {
        context.panel.setItem(record);
      } catch (error) {
        console.warn("[R4F] Could not show the next unassigned player", error);
      }
    }
    console.log("[R4F] Unassigned sell advanced", { soldItemId: context.soldItemId, nextItemId: record.id });
    return true;
  }

  function clearSoldSellItem(context) {
    const soldId = Number(context?.soldItemId);
    if (!context?.group || !Number.isFinite(soldId)) return;
    if (storedSellItemId(context.group) !== soldId) return;
    context.group._r4fSellAtMarketPriceItem = null;
    console.log("[R4F] Unassigned sell advanced", { soldItemId: soldId, nextItemId: null });
  }

  function tapUnassignedRow(row) {
    const target = row?.querySelector?.(".rowContent") || row;
    if (!target || typeof target.dispatchEvent !== "function") return;
    const init = { bubbles: true, cancelable: true, composed: true, button: 0, buttons: 1 };
    if (typeof PointerEvent === "function") {
      target.dispatchEvent(new PointerEvent("pointerdown", init));
      target.dispatchEvent(new PointerEvent("pointerup", init));
    }
    target.dispatchEvent(new MouseEvent("mousedown", init));
    target.dispatchEvent(new MouseEvent("mouseup", init));
    if (typeof target.click === "function") target.click();
  }

  function selectUnassignedViewRow(view, index) {
    if (!view || index < 0) return false;
    const name = ["selectListRow", "selectRow", "setSelectedIndex"].find((method) => typeof view[method] === "function");
    if (!name) return false;
    try {
      view[name](index);
      return true;
    } catch (error) {
      console.warn("[R4F] Unassigned list selection failed", error);
      return false;
    }
  }

  function dropSoldUnassignedItem(view, soldId, rowCount) {
    if (!view || typeof view.setItems !== "function" || !Number.isFinite(soldId)) return false;
    const items = readViewItems(view);
    if (!items || items.length !== rowCount) return false;
    const remaining = items.filter((item) => Number(item.id) !== soldId);
    if (remaining.length === items.length) return false;
    try {
      view.setItems(remaining);
      return true;
    } catch (error) {
      console.warn("[R4F] Unassigned list item removal failed", error);
      return false;
    }
  }

  function markUnassignedRowSelected(row) {
    if (!row?.classList) return;
    row.classList.add("selected");
    const content = row.querySelector?.(".rowContent");
    if (content?.classList) content.classList.add("active");
  }

  function removeSelectedUnassignedListItem(selected, context) {
    if (!selected || !selected.isConnected || typeof selected.closest !== "function") return false;
    const list = selected.closest(".ut-unassigned-view.ui-layout-left ul.itemList");
    if (!list || !list.contains(selected)) return false;

    const rows = unassignedListRows(list);
    const index = rows.indexOf(selected);
    const soldId = Number(context?.soldItemId);
    const storedId = storedSellItemId(context?.group);
    const selectionMoved = Number.isFinite(soldId) && storedId != null && storedId !== soldId;
    const anotherSelected = rows.find((row) => row !== selected && row.classList.contains("selected"));
    if (selectionMoved || anotherSelected) {
      selected.remove();
      return true;
    }

    const next = index >= 0 && index + 1 < rows.length
      ? rows[index + 1]
      : (index > 0 ? rows[index - 1] : null);
    const nextIndex = next ? rows.indexOf(next) : -1;
    const views = collectUnassignedListViews(list, context?.views);
    const choice = viewForRowCount(views, rows.length);
    const nextItem = itemOnRow(next)
      || itemRecord(choice?.items?.[nextIndex])
      || lookupEaItemById(unassignedRowItemId(next));

    const dropped = dropSoldUnassignedItem(choice?.view, soldId, rows.length);
    const liveRows = unassignedListRows(list);
    const nextId = unassignedRowItemId(next) || (nextItem ? Number(nextItem.id) : null);
    const target = (dropped
      ? liveRows.find((row) => unassignedRowItemId(row) === nextId) || liveRows[Math.min(Math.max(index, 0), liveRows.length - 1)]
      : next) || null;
    const targetIndex = target ? unassignedListRows(list).indexOf(target) : -1;

    if (target) tapUnassignedRow(target);
    const itemsAfterDrop = readViewItems(choice?.view);
    const modelIndex = nextItem
      ? (itemsAfterDrop || []).findIndex((item) => Number(item.id) === Number(nextItem.id))
      : -1;
    selectUnassignedViewRow(
      choice?.view,
      modelIndex >= 0 ? modelIndex : (targetIndex >= 0 ? targetIndex : nextIndex)
    );

    if (Number.isFinite(soldId) && storedSellItemId(context?.group) === soldId) {
      if (!rememberNextSellItem(context, nextItem)) clearSoldSellItem(context);
    }

    if (selected.isConnected && selected !== target) {
      const rowId = unassignedRowItemId(selected);
      if (!Number.isFinite(soldId) || rowId == null || rowId === soldId) selected.remove();
    }
    if (target?.isConnected && !list.querySelector("li.listFUTItem.selected")) {
      markUnassignedRowSelected(target);
    }
    return true;
  }

  function injectSellAtMarketPriceButton(panel, item) {
    const listButton = findListOnTransferMarketButton(panel);
    if (!listButton || !listButton.parentNode) {
      // Quick-list panel often mounts after the action-panel render tick.
      if (!panel._r4fSellAtMarketPriceRetryScheduled) {
        panel._r4fSellAtMarketPriceRetryScheduled = true;
        setTimeout(() => {
          panel._r4fSellAtMarketPriceRetryScheduled = false;
          injectSellAtMarketPriceButton(panel, item);
        }, 0);
      }
      return;
    }

    const group = listButton.parentNode;
    // Persist selected item on the shared quick-list group (panel instances change per player).
    group._r4fSellAtMarketPriceItem = item;

    let button = group._r4fSellAtMarketPriceButton;
    if (button && button.__root && (!button.__root.isConnected || button.__root.parentNode !== group)) {
      group._r4fSellAtMarketPriceButton = null;
      button = null;
    }

    // Drop duplicates left by prior panel instances / dual Slot+Default hooks.
    removeOrphanSellAtMarketPriceButtons(group, button?.__root || null);

    if (!button) {
      button = new UTGroupButtonControl();
      button.init();
      button.setInteractionState(true);
      button.setText("Sell at Market Price");
      if (button.__root?.classList) {
        button.__root.classList.add("r4f-sell-at-market-price");
      }
      button.addTarget(panel, async () => {
        const currentItem = group._r4fSellAtMarketPriceItem;
        if (!currentItem?.id) {
          showNotification("No player selected to list", UINotificationType.NEGATIVE);
          return;
        }
        if (group._r4fSellAtMarketPriceBusy) return;

        const selectedUnassignedItem = findSelectedUnassignedListItem();
        group._r4fSellAtMarketPriceBusy = true;
        button.setInteractionState(false);
        button.setText("Searching…");
        try {
          const getMinPrice = window.R4F?.market?.getMinPriceForItem;
          if (typeof getMinPrice !== "function") {
            showNotification("Market price lookup is not ready", UINotificationType.NEGATIVE);
            return;
          }

          const priceResult = await getMinPrice(currentItem);
          let minBin = priceResult?.minBin;
          if (!minBin) {
            showNotification(
              priceResult?.message || "No market listings found",
              UINotificationType.NEGATIVE
            );
            return;
          }

          // The first page often misses a cheaper BIN (650 hidden behind two 700s).
          // Step max buy-now down until a search comes back empty, then list at that floor.
          if (priceResult.marketType === "player" && priceResult.definitionId) {
            minBin = await refinePlayerMinBin(priceResult.definitionId, minBin);
          }

          button.setText("Listing…");
          const startingBid = calculateStartingBid(minBin);
          await listItemAtPrice(currentItem.id, minBin);
          removeSelectedUnassignedListItem(selectedUnassignedItem, {
            group,
            panel,
            soldItemId: currentItem.id,
            views: [sellAllState.lastUnassignedView],
          });
          showNotification(
            `Listed start ${Number(startingBid).toLocaleString()} / BIN ${Number(minBin).toLocaleString()} ✓`,
            UINotificationType.POSITIVE
          );
        } catch (e) {
          showNotification(
            "Sell at Market Price failed: " + (e.message || e),
            UINotificationType.NEGATIVE
          );
        } finally {
          group._r4fSellAtMarketPriceBusy = false;
          button.setInteractionState(true);
          button.setText("Sell at Market Price");
        }
      }, EventType.TAP);
      group._r4fSellAtMarketPriceButton = button;
    }

    if (listButton.nextSibling !== button.__root) {
      insertAfter(button.__root, listButton);
    }
  }

  // Override EA's UI components to inject Lock button
  function initPlayerLockOverrides() {
    const lockedLabel = "Unlock Player React FC";
    const unlockedLabel = "Lock Player React FC";

    // Override UTSlotActionPanelView.prototype.setItem
    if (typeof UTSlotActionPanelView !== "undefined") {
      const originalSetItem = UTSlotActionPanelView.prototype.setItem;
      UTSlotActionPanelView.prototype.setItem = function (item, t) {
        const result = originalSetItem.call(this, item, t);

        // Skip if not a valid player item
        if (!isQueueablePlayerItem(item)) {
          return result;
        }

        // Create lock/unlock button if not already present
        if (!this.lockUnlockButton && this._btnBio && this._btnBio.__root) {
          const label = isItemLocked(item) ? lockedLabel : unlockedLabel;
          const button = new UTGroupButtonControl();
          button.init();
          button.setInteractionState(true);
          button.setText(label);
          insertAfter(button.__root, this._btnBio.__root);

          button.addTarget(this, () => {
            if (isItemLocked(item)) {
              unlockItem(item);
              button.setText(unlockedLabel);
              updateLockedVisual(item.definitionId, false);
              showNotification("Player unlocked", UINotificationType.POSITIVE);
            } else {
              lockItem(item);
              button.setText(lockedLabel);
              updateLockedVisual(item.definitionId, true);
              showNotification("Player locked", UINotificationType.POSITIVE);
            }
          }, EventType.TAP);

          this.lockUnlockButton = button;
        } else if (this.lockUnlockButton) {
          // Update button label if item changed
          const label = isItemLocked(item) ? lockedLabel : unlockedLabel;
          this.lockUnlockButton.setText(label);
        }

        if (this.lockUnlockButton) {
          injectQuickBuyRow(this, item);
          const suggested = tryReadPaletoolsPrice(item);
          if (suggested && this._r4fQuickBuyInput) {
            this._r4fQuickBuyInput.value = String(suggested);
          }
          injectAddToQueueButton(this, item);
        }
        injectSellAtMarketPriceButton(this, item);

        return result;
      };
      console.log("[R4F] UTSlotActionPanelView override applied");
    }

    // Override UTDefaultActionPanelView.prototype.render
    if (typeof UTDefaultActionPanelView !== "undefined") {
      const originalRender = UTDefaultActionPanelView.prototype.render;
      UTDefaultActionPanelView.prototype.render = function (item, t, i, o, n, r, s) {
        const result = originalRender.call(this, item, t, i, o, n, r, s);

        // Skip if not a valid player item
        if (!isQueueablePlayerItem(item)) {
          return result;
        }

        // Create lock/unlock button if not already present
        if (!this.lockUnlockButton && this._bioButton && this._bioButton.__root) {
          const label = isItemLocked(item) ? lockedLabel : unlockedLabel;
          const button = new UTGroupButtonControl();
          button.init();
          button.setInteractionState(true);
          button.setText(label);
          insertAfter(button.__root, this._bioButton.__root);

          button.addTarget(this, () => {
            if (isItemLocked(item)) {
              unlockItem(item);
              button.setText(unlockedLabel);
              updateLockedVisual(item.definitionId, false);
              showNotification("Player unlocked", UINotificationType.POSITIVE);
            } else {
              lockItem(item);
              button.setText(lockedLabel);
              updateLockedVisual(item.definitionId, true);
              showNotification("Player locked", UINotificationType.POSITIVE);
            }
          }, EventType.TAP);

          this.lockUnlockButton = button;
        } else if (this.lockUnlockButton) {
          // Update button label if item changed
          const label = isItemLocked(item) ? lockedLabel : unlockedLabel;
          this.lockUnlockButton.setText(label);
        }

        if (this.lockUnlockButton) {
          injectQuickBuyRow(this, item);
          const suggested = tryReadPaletoolsPrice(item);
          if (suggested && this._r4fQuickBuyInput) {
            this._r4fQuickBuyInput.value = String(suggested);
          }
          injectAddToQueueButton(this, item);
        }
        injectSellAtMarketPriceButton(this, item);

        return result;
      };
      console.log("[R4F] UTDefaultActionPanelView override applied");
    }

    // Transfer Market Search Results (and other auction detail panels)
    const AuctionActionPanelView =
      typeof UTAuctionActionPanelView !== "undefined"
        ? UTAuctionActionPanelView
        : eaWindow.UTAuctionActionPanelView;
    if (AuctionActionPanelView?.prototype?.render) {
      const originalAuctionRender = AuctionActionPanelView.prototype.render;
      AuctionActionPanelView.prototype.render = function (item, t) {
        const result = originalAuctionRender.call(this, item, t);
        if (!isQueueablePlayerItem(item)) {
          return result;
        }
        injectAddToQueueButton(this, item);
        return result;
      };
      console.log("[R4F] UTAuctionActionPanelView override applied");
    }

    // Override UTPlayerItemView.prototype.renderItem for visual feedback
    if (typeof UTPlayerItemView !== "undefined") {
      const originalRenderItem = UTPlayerItemView.prototype.renderItem;
      UTPlayerItemView.prototype.renderItem = function (item, t) {
        const result = originalRenderItem.call(this, item, t);

        // Try multiple ways to find the root element
        const rootEl = this.__root || this.getRootElement?.() || this._rootElement;

        if (item && rootEl) {
          if (isItemLocked(item)) {
            rootEl.classList.add("locked");
          } else {
            rootEl.classList.remove("locked");
          }
          void injectPlayerItemPrice(rootEl, item);
        }

        return result;
      };
      console.log("[R4F] UTPlayerItemView override applied");
    }
  }

  function getUTSBCSquadDetailPanelViewCtor() {
    return eaWindow.UTSBCSquadDetailPanelView
      || (typeof UTSBCSquadDetailPanelView !== "undefined" ? UTSBCSquadDetailPanelView : null);
  }

  function isConceptSquadItem(item) {
    if (!item || typeof item !== "object") return false;
    if (item.concept === true || item.dream === true) return true;
    if (item.itemType === "concept" || item.type === "concept") return true;
    if (item.itemData && (item.itemData.dream === true || item.itemData.concept === true)) return true;
    try {
      if (typeof item.isConcept === "function" && item.isConcept()) return true;
    } catch (_) {}
    try {
      if (typeof item.isDream === "function" && item.isDream()) return true;
    } catch (_) {}
    return false;
  }

  function stampConceptSquadIndex(item, entry) {
    const index = Number(entry?.index ?? entry?._index);
    if (!item || !Number.isFinite(index)) return item;
    try {
      item._r4fSquadIndex = index;
    } catch (_) {}
    return item;
  }

  function conceptItemFromEntry(entry) {
    if (!entry || typeof entry !== "object") return null;
    const candidates = [entry, entry.item, entry._item, entry.player, entry._player];
    for (const item of candidates) {
      if (!isConceptSquadItem(item)) continue;
      const assetId = Number(item.assetId ?? item.definitionId ?? item.resourceId ?? item.id);
      if (!Number.isFinite(assetId) || assetId <= 0) continue;
      return stampConceptSquadIndex(item, entry);
    }
    const data = entry.itemData;
    if (data && (data.dream === true || data.concept === true)) {
      const assetId = Number(data.assetId ?? data.resourceId);
      if (Number.isFinite(assetId) && assetId > 0 && data.itemType !== "manager") {
        return stampConceptSquadIndex(data, entry);
      }
    }
    return null;
  }

  function squadPlayerLists(squad) {
    const lists = [];
    if (!squad || typeof squad !== "object") return lists;
    for (const name of ["getPlayers", "getFieldPlayers", "getSubPlayers", "getReservePlayers"]) {
      if (typeof squad[name] !== "function") continue;
      try {
        const list = squad[name]();
        if (Array.isArray(list)) lists.push(list);
      } catch (_) {}
    }
    if (Array.isArray(squad._players)) lists.push(squad._players);
    if (Array.isArray(squad.players)) lists.push(squad.players);
    return lists;
  }

  function readPanelChallengeId(panelView) {
    try {
      const candidates = [
        panelView?._challenge,
        panelView?.challenge,
        panelView?._controller?._challenge,
        panelView?._controller?.challenge,
      ];
      for (const candidate of candidates) {
        if (!candidate || typeof candidate !== "object") continue;
        const challengeId = candidate.challengeId ?? candidate.id;
        if (challengeId != null && Number.isFinite(Number(challengeId))) return Number(challengeId);
      }
    } catch (_) {}
    return r4fSbcContext.lastChallengeId;
  }

  function conceptsOnNode(node) {
    const items = [];
    if (!node || typeof node !== "object") return items;
    const holders = [node];
    try {
      if (node.squad) holders.push(node.squad);
      if (node._squad) holders.push(node._squad);
      if (typeof node.getSquad === "function") holders.push(node.getSquad());
    } catch (_) {}
    for (const holder of holders) {
      for (const list of squadPlayerLists(holder)) {
        for (const entry of list) {
          const item = conceptItemFromEntry(entry);
          if (item) items.push(item);
        }
      }
    }
    return items;
  }

  function collectLiveConceptItems(panelView) {
    const seen = new Set();
    const queue = [];
    const push = (value) => {
      if (value && typeof value === "object" && !value.nodeType && !seen.has(value)) {
        queue.push(value);
      }
    };

    push(panelView);
    push(panelView?._controller);
    try {
      if (typeof panelView?.getController === "function") push(panelView.getController());
    } catch (_) {}
    try {
      const getApp =
        (typeof getAppMain !== "undefined" ? getAppMain : null) ||
        (eaWindow && typeof eaWindow.getAppMain === "function" ? eaWindow.getAppMain : null);
      const current = getApp?.()
        ?.getRootViewController()
        ?.getPresentedViewController()
        ?.getCurrentViewController();
      push(current);
      if (typeof current?.getCurrentController === "function") push(current.getCurrentController());
      const children = current?.childViewControllers;
      if (Array.isArray(children)) children.forEach(push);
    } catch (err) {
      console.warn("[R4F] Queue Concepts view lookup failed:", err);
    }

    const linkKey = /^(?:_?challenge|_?sbcChallenge|_?squad|_?controller|_?leftController|_?rightController|_?viewModel|_?model|_?data)$/i;
    while (queue.length && seen.size < 80) {
      const node = queue.shift();
      if (!node || seen.has(node)) continue;
      seen.add(node);

      const found = conceptsOnNode(node);
      if (found.length) return found;

      let keys = [];
      try {
        keys = Object.keys(node);
      } catch (_) {
        continue;
      }
      for (const key of keys) {
        if (key !== "childViewControllers" && !linkKey.test(key)) continue;
        let val;
        try {
          val = node[key];
        } catch (_) {
          continue;
        }
        if (Array.isArray(val)) val.forEach(push);
        else push(val);
      }
    }
    return [];
  }

  function collectCachedConceptItems(panelView) {
    const cached = r4fSbcContext.lastSquad;
    if (!cached || !Array.isArray(cached.players)) return [];
    const wantedId = readPanelChallengeId(panelView);
    if (
      wantedId != null &&
      cached.challengeId != null &&
      Number(wantedId) !== Number(cached.challengeId)
    ) {
      return [];
    }

    const items = [];
    for (const slot of cached.players) {
      const data = slot?.itemData;
      if (!data || (data.dream !== true && data.concept !== true)) continue;
      if (data.itemType && data.itemType !== "player") continue;
      const assetId = Number(data.assetId ?? data.resourceId);
      if (!Number.isFinite(assetId) || assetId <= 0) continue;
      items.push(stampConceptSquadIndex(data, slot));
    }
    return items;
  }

  function conceptMarketDefinitionId(item) {
    const resourceId = Number(item?.resourceId);
    if (Number.isFinite(resourceId) && resourceId > 0) return resourceId;
    const assetId = Number(item?.assetId ?? item?.definitionId);
    if (Number.isFinite(assetId) && assetId > 0) return assetId;
    return null;
  }

  function conceptPlayerLabel(item) {
    const staticData = item && typeof item.getStaticData === "function" ? item.getStaticData() : null;
    const meta = item?._metaData || staticData || {};
    const name = meta.commonName || item?.commonName || meta.lastName || item?.lastName || item?.name;
    const rating = Number(item?.rating);
    const ratingPrefix = Number.isFinite(rating) && rating > 0 ? `${rating} ` : "";
    if (name) return `${ratingPrefix}${name}`.trim();
    const id = conceptMarketDefinitionId(item);
    return `${ratingPrefix}Player ${id || ""}`.trim();
  }

  function conceptPlayerRating(item) {
    const direct = Number(item?.rating);
    if (Number.isFinite(direct) && direct > 0) return direct;
    let staticData = null;
    try {
      staticData = item && typeof item.getStaticData === "function" ? item.getStaticData() : null;
    } catch (_) {
      staticData = null;
    }
    const nested = Number(item?._metaData?.rating ?? staticData?.rating);
    if (Number.isFinite(nested) && nested > 0) return nested;
    return null;
  }

  function conceptBuyFailure(error) {
    const message = String(error?.message || error);
    const status = Number(message.match(/API error:\s*(\d+)/)?.[1]);
    if (status === 429 || status === 473 || status === 512) {
      return { status: "stop", reason: "market-lock", message };
    }
    return { status: "lost", message };
  }

  function rememberedConceptRush(definitionId, deps, now) {
    if (!deps.memory || !definitionId) return null;
    const memory = deps.memory.get(definitionId);
    if (!memory) return null;
    const ttl = deps.memoryMs ?? CONCEPT_BUY_RUSH_MS;
    if (now - memory.at >= ttl) {
      deps.memory.delete(definitionId);
      return null;
    }
    return memory;
  }

  function rememberConceptRush(definitionId, deps, anchor, ceiling, now) {
    if (!deps.memory || !definitionId) return;
    if (rememberedConceptRush(definitionId, deps, now)) return;
    deps.memory.set(definitionId, { anchor, ceiling, at: now });
  }

  async function loadConceptBuyPage(item, deps) {
    try {
      return { ok: true, page: await deps.search(item) };
    } catch (error) {
      return { ok: false, failure: conceptBuyFailure(error) };
    }
  }

  /**
   * Buy the cheapest listing at the price we just saw. If that bid loses, buy the
   * next card only when it is still within a few market steps of that price.
   * The rating cap, or the typed max price, is checked before the first bid.
   * A card already sitting above that cap is skipped and the run continues.
   */
  async function buyOneConceptPlayer(item, deps) {
    const label = conceptPlayerLabel(item);
    const definitionId = conceptMarketDefinitionId(item);
    const now = deps.now ? deps.now() : Date.now();
    if (!definitionId) {
      return { status: "skipped", label, reason: "no-id" };
    }

    const cap = resolveConceptBuyCap(conceptPlayerRating(item), deps.maxPrice);
    if (cap.max == null) {
      return { status: "skipped", label, reason: "no-rating" };
    }

    const loaded = await loadConceptBuyPage(item, deps);
    if (!loaded.ok) {
      if (loaded.failure.status === "stop") {
        return { status: "stopped", label, reason: "market-lock", message: loaded.failure.message };
      }
      return { status: "missed", label, reason: "search-failed", message: loaded.failure.message };
    }

    const anchorListing = loaded.page?.withBin?.[0];
    if (!anchorListing || !(anchorListing.buyNowPrice > 0)) {
      return { status: "skipped", label, reason: "no-listing" };
    }

    const observedAnchor = anchorListing.buyNowPrice;
    if (observedAnchor > cap.max) {
      return {
        status: "skipped",
        label,
        reason: "max-price",
        capSource: cap.source,
        max: cap.max,
        anchor: observedAnchor,
        price: observedAnchor,
        nextPrice: observedAnchor,
      };
    }

    const memory = rememberedConceptRush(definitionId, deps, now);
    if (memory && observedAnchor > memory.ceiling) {
      return {
        status: "skipped",
        label,
        reason: "price-jump",
        anchor: memory.anchor,
        ceiling: memory.ceiling,
        nextPrice: observedAnchor,
        remembered: true,
      };
    }

    let anchor = observedAnchor;
    let ceiling = conceptBuyCeiling(observedAnchor);
    if (memory && memory.ceiling < ceiling) {
      anchor = memory.anchor;
      ceiling = memory.ceiling;
    }
    const payUpTo = Math.min(ceiling, cap.max);
    deps.onUpdate?.({
      phase: "checking",
      label,
      anchor,
      ceiling: payUpTo,
      price: observedAnchor,
      max: cap.max,
      capSource: cap.source,
    });

    let page = loaded.page;
    const tried = new Set();
    let bids = 0;
    while (bids < 3) {
      if (deps.shouldStop?.()) {
        return { status: "stopped", label, reason: "stopped", anchor, ceiling };
      }

      let listing = (page?.withBin || []).find(
        (auction) => auction.buyNowPrice > 0 && !tried.has(auction.tradeId)
      );
      if (!listing) {
        if (deps.pause) await deps.pause();
        const again = await loadConceptBuyPage(item, deps);
        if (!again.ok) {
          if (again.failure.status === "stop") {
            return { status: "stopped", label, reason: "market-lock", message: again.failure.message, anchor, ceiling };
          }
          return { status: "missed", label, reason: "search-failed", message: again.failure.message, anchor, ceiling };
        }
        page = again.page;
        listing = (page?.withBin || []).find(
          (auction) => auction.buyNowPrice > 0 && !tried.has(auction.tradeId)
        );
        if (!listing) {
          return { status: "skipped", label, reason: "no-listing", anchor, ceiling };
        }
      }

      if (listing.buyNowPrice > ceiling) {
        rememberConceptRush(definitionId, deps, anchor, ceiling, now);
        return {
          status: "skipped",
          label,
          reason: "price-jump",
          anchor,
          ceiling,
          nextPrice: listing.buyNowPrice,
        };
      }

      if (listing.buyNowPrice > cap.max) {
        return {
          status: "skipped",
          label,
          reason: "max-price",
          capSource: cap.source,
          max: cap.max,
          anchor,
          ceiling,
          price: listing.buyNowPrice,
          nextPrice: listing.buyNowPrice,
        };
      }

      if (typeof page?.credits === "number" && page.credits < listing.buyNowPrice) {
        return {
          status: "stopped",
          label,
          reason: "coins",
          anchor,
          ceiling,
          price: listing.buyNowPrice,
          credits: page.credits,
        };
      }

      bids += 1;
      tried.add(listing.tradeId);
      deps.onUpdate?.({ phase: "buying", label, anchor, ceiling, price: listing.buyNowPrice });
      const bid = await deps.buy(listing);
      if (bid?.status === "won") {
        deps.memory?.delete(definitionId);
        return {
          status: "bought",
          label,
          anchor,
          ceiling,
          price: listing.buyNowPrice,
          itemId: bid.itemId ?? null,
        };
      }
      if (bid?.status === "stop") {
        return {
          status: "stopped",
          label,
          reason: bid.reason || "market-lock",
          message: bid.message,
          anchor,
          ceiling,
        };
      }

      deps.onUpdate?.({ phase: "missed", label, anchor, ceiling, price: listing.buyNowPrice });
      if (deps.pause) await deps.pause();
    }

    return { status: "missed", label, anchor, ceiling };
  }

  const SBC_SQUAD_SLOT_COUNT = 23;

  function conceptSlotsFromSquad(players) {
    const slots = [];
    if (!Array.isArray(players)) return slots;
    for (const slot of players) {
      const data = slot?.itemData;
      if (!data || (data.dream !== true && data.concept !== true)) continue;
      if (data.itemType && data.itemType !== "player") continue;
      const definitionId = conceptMarketDefinitionId(data);
      const index = Number(slot.index);
      if (!definitionId || !Number.isFinite(index)) continue;
      slots.push({ index, definitionId });
    }
    return slots;
  }

  function pickPurchasedConcept(items, definitionId, usedIds) {
    const matches = [];
    for (const item of items || []) {
      if (!item || (item.itemType && item.itemType !== "player")) continue;
      if (conceptMarketDefinitionId(item) !== definitionId) continue;
      const id = Number(item.id);
      if (!Number.isFinite(id) || id <= 0) continue;
      if (usedIds && usedIds.has(id)) continue;
      matches.push(item);
    }
    matches.sort((a, b) => Number(b.timestamp || 0) - Number(a.timestamp || 0));
    return matches[0] || null;
  }

  function conceptSquadSubmission(players, placedByIndex) {
    const byIndex = new Map();
    if (Array.isArray(players)) {
      for (const slot of players) {
        const index = Number(slot?.index);
        if (Number.isFinite(index)) byIndex.set(index, slot);
      }
    }
    const out = [];
    for (let index = 0; index < SBC_SQUAD_SLOT_COUNT; index += 1) {
      const placedId = Number(placedByIndex?.get(index));
      if (Number.isFinite(placedId) && placedId > 0) {
        out.push({ index, itemData: { id: placedId, dream: false } });
        continue;
      }
      const data = byIndex.get(index)?.itemData;
      const rawId = Number(data?.id);
      const dream = data?.dream === true || data?.concept === true;
      if (!data || !Number.isFinite(rawId) || rawId <= 0) {
        out.push({ index, itemData: { id: 0, dream: false } });
        continue;
      }
      const id = dream ? conceptMarketDefinitionId(data) || rawId : rawId;
      out.push({ index, itemData: { id, dream } });
    }
    return out;
  }

  function squadCacheAfterPlacement(players, placedByIndex) {
    const submission = conceptSquadSubmission(players, placedByIndex);
    const byIndex = new Map();
    if (Array.isArray(players)) {
      for (const slot of players) {
        const index = Number(slot?.index);
        if (Number.isFinite(index)) byIndex.set(index, slot);
      }
    }
    return submission.map((slot) => {
      const original = byIndex.get(slot.index)?.itemData || {};
      const itemData = { ...original, id: slot.itemData.id, dream: slot.itemData.dream };
      if (!slot.itemData.dream) itemData.concept = false;
      return { index: slot.index, itemData };
    });
  }

  /**
   * After a concept bid wins, move that card from unassigned into the club
   * and write it into the squad slot the concept was occupying.
   */
  async function placeBoughtConcept(definitionId, slotIndex, context, deps) {
    const usedItemIds = context.usedItemIds;
    let itemId = Number(context.itemId);
    if (!Number.isFinite(itemId) || itemId <= 0 || usedItemIds.has(itemId)) {
      itemId = 0;
      for (let attempt = 0; attempt < 3 && !itemId; attempt += 1) {
        if (attempt > 0 && deps.pause) await deps.pause();
        const items = await deps.unassigned();
        const match = pickPurchasedConcept(items, definitionId, usedItemIds);
        if (match) itemId = Number(match.id);
      }
    }
    if (!itemId) return { status: "unassigned-missing" };
    usedItemIds.add(itemId);

    let club;
    try {
      club = await deps.sendToClub(itemId);
    } catch (error) {
      return { status: "club-failed", itemId, message: String(error?.message || error) };
    }
    const rows = Array.isArray(club?.itemData) ? club.itemData : [];
    const row = rows.find((entry) => Number(entry.id) === itemId) || rows[0];
    if (row && row.success === false) return { status: "club-failed", itemId };

    if (slotIndex == null || context.challengeId == null || !Array.isArray(context.players)) {
      return { status: "club-only", itemId };
    }

    context.placedByIndex.set(slotIndex, itemId);
    try {
      const players = conceptSquadSubmission(context.players, context.placedByIndex);
      await deps.saveSquad(context.challengeId, players);
    } catch (error) {
      context.placedByIndex.delete(slotIndex);
      return { status: "squad-failed", itemId, message: String(error?.message || error) };
    }
    return { status: "placed", itemId };
  }

  function sortedConceptBins(auctions) {
    return (auctions || [])
      .filter((auction) => Number(auction?.buyNowPrice) > 0 && (!auction.tradeState || auction.tradeState === "active"))
      .slice()
      .sort((a, b) => a.buyNowPrice - b.buyNowPrice);
  }

  function conceptMarketQuery(definitionId, item, price) {
    const params = new URLSearchParams({
      num: "21",
      start: "0",
      type: "player",
      maskedDefId: String(definitionId),
    });
    const nation = Number(item?.nation);
    const leagueId = Number(item?.leagueId);
    const teamId = Number(item?.teamid ?? item?.teamId);
    if (Number.isFinite(nation) && nation > 0) params.set("nat", String(nation));
    if (Number.isFinite(leagueId) && leagueId > 0) params.set("leag", String(leagueId));
    if (Number.isFinite(teamId) && teamId > 0) params.set("team", String(teamId));
    // maxb alone is the cap. A macr one step above puts that price back into
    // the search, and a full page of those cards hides the cheaper BINs.
    if (price && Number(price.maxb) > 0) params.set("maxb", String(price.maxb));
    return `/transfermarket?${params.toString()}`;
  }

  // The first transfer-market page is not the cheapest BIN. A page whose lowest
  // card is 400 can hide 300s until maxb is one step below that price.
  async function refineConceptListings(withBin, deps) {
    let listings = sortedConceptBins(withBin);
    let floor = listings[0]?.buyNowPrice;
    for (let attempt = 0; attempt < 5 && floor; attempt += 1) {
      const maxb = previousListablePriceStep(floor);
      if (!Number.isFinite(maxb) || maxb <= 0 || maxb >= floor) break;
      if (deps.pause) await deps.pause();
      let page;
      try {
        page = await deps.search({ maxb });
      } catch (_) {
        break;
      }
      const cheaper = sortedConceptBins(page?.withBin).filter((auction) => auction.buyNowPrice <= maxb);
      if (!cheaper.length || cheaper[0].buyNowPrice >= floor) break;
      listings = cheaper;
      floor = cheaper[0].buyNowPrice;
    }
    return listings;
  }

  function uniqueConceptItems(panelView) {
    const live = collectLiveConceptItems(panelView);
    const items = live.length ? live : collectCachedConceptItems(panelView);
    const source = live.length ? "squad" : items.length ? "cached-squad" : "none";
    const seen = new Set();
    const unique = [];
    for (const item of items) {
      const input = buildSearchV2QueueInputFromItem(item);
      const key = Number(input.resourceId || input.assetId);
      if (!Number.isFinite(key) || key <= 0 || seen.has(key)) continue;
      seen.add(key);
      unique.push(item);
    }
    return { items: unique, source };
  }

  function addConceptPlayersToQueue(panelView) {
    const { items, source } = uniqueConceptItems(panelView);
    console.log("[R4F] Queue Concepts", {
      count: items.length,
      source,
    });

    if (!items.length) {
      showNotification("No concept players in this squad", getNegativeNotificationType());
      return;
    }

    let added = 0;
    for (const item of items) {
      if (enqueuePlayerDetailsToSearchV2(item, { silent: true })) added += 1;
    }

    if (!added) {
      showNotification("Could not add concept players to Search V2 queue", getNegativeNotificationType());
      return;
    }

    const label = added === 1 ? "1 concept player" : `${added} concept players`;
    showNotification(`Added ${label} to Search V2 queue`, UINotificationType.POSITIVE);
  }

  function createQueueConceptsButton(panelView) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("data-r4f-queue-concepts", "1");
    btn.className = "r4f-sbc-queue-concepts-btn";
    btn.textContent = "Add Concepts to Queue";
    btn.addEventListener("click", function () {
      try {
        addConceptPlayersToQueue(panelView);
      } catch (err) {
        console.warn("[R4F] Queue Concepts click failed:", err);
        showNotification("Could not add concept players to Search V2 queue", getNegativeNotificationType());
      }
    });
    return btn;
  }

  function formatConceptCoins(value) {
    const amount = Number(value);
    if (!Number.isFinite(amount)) return "?";
    return amount.toLocaleString("en-US");
  }

  async function searchConceptMarket(item) {
    const definitionId = conceptMarketDefinitionId(item);
    if (!definitionId) return { withBin: [], credits: null };

    const load = async (price) => {
      const endpoint = conceptMarketQuery(definitionId, item, price);
      let response = await storeApiGet(endpoint);
      let auctions = response.auctionInfo || [];
      if (auctions.length === 0 && !price) {
        await sleep(400);
        response = await storeApiGet(endpoint);
        auctions = response.auctionInfo || [];
      }
      const credits = Number(response.credits);
      return {
        withBin: sortedConceptBins(auctions),
        credits: Number.isFinite(credits) ? credits : null,
      };
    };

    const first = await load();
    const withBin = await refineConceptListings(first.withBin, {
      search: load,
      pause: () => sleep(400),
    });
    return { withBin, credits: first.credits };
  }

  async function buyListingNow(listing) {
    try {
      const response = await storeApiPut(`/trade/${listing.tradeId}/bid`, { bid: listing.buyNowPrice });
      const auction = Array.isArray(response?.auctionInfo) ? response.auctionInfo[0] : null;
      if (!auction) return { status: "lost" };
      const itemId = Number(auction.itemData?.id ?? auction.itemId);
      return {
        status: "won",
        itemId: Number.isFinite(itemId) && itemId > 0 ? itemId : null,
      };
    } catch (error) {
      return conceptBuyFailure(error);
    }
  }

  async function conceptSquadForBuy(panelView) {
    const panelId = readPanelChallengeId(panelView);
    const cached = r4fSbcContext.lastSquad;
    const cachedMatches =
      cached &&
      Array.isArray(cached.players) &&
      (panelId == null || Number(cached.challengeId) === Number(panelId));
    if (cachedMatches) {
      return { challengeId: Number(cached.challengeId), players: cached.players };
    }
    const challengeId = panelId ?? r4fSbcContext.lastChallengeId;
    if (challengeId == null) return { challengeId: null, players: null };
    try {
      const data = await storeApiGet(`/sbs/challenge/${challengeId}/squad`);
      const players = data?.squad?.players;
      if (Array.isArray(players)) {
        r4fSbcContext.lastSquad = { challengeId: Number(challengeId), players };
        return { challengeId: Number(challengeId), players };
      }
    } catch (err) {
      console.warn("[R4F] Buy Concepts squad lookup failed:", err);
    }
    return { challengeId: Number(challengeId), players: null };
  }

  const conceptBuyMemory = new Map();
  // Typed max for this page session. A fresh load starts empty, so rating caps apply.
  let conceptBuyMaxPriceText = "";

  function writeConceptBuyLine(statusEl, line, kind) {
    console.log("[R4F] Buy Concepts", line);
    const row = document.createElement("div");
    row.textContent = line;
    if (kind) row.className = `is-${kind}`;
    statusEl.appendChild(row);
    statusEl.hidden = false;
    statusEl.scrollTop = statusEl.scrollHeight;
  }

  function createBuyConceptsControls(panelView) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("data-r4f-buy-concepts", "1");
    btn.className = "r4f-sbc-buy-concepts-btn";
    btn.textContent = "Buy Concepts";
    btn.title = "Buy each concept, send it to the club, and put it back in this squad. A few price steps up is ok. Cards above the rating cap, or above the max price if you set one, are skipped.";

    const maxPrice = document.createElement("input");
    maxPrice.type = "text";
    maxPrice.inputMode = "numeric";
    maxPrice.placeholder = "Max price";
    maxPrice.setAttribute("data-r4f-buy-concepts-max", "1");
    maxPrice.className = "r4f-sbc-buy-concepts-max";
    maxPrice.title = "Leave empty to use the rating caps: 800 up to 64, 1,200 for 65–74, 1,400 from 75. A number here is the max for every card.";
    maxPrice.value = conceptBuyMaxPriceText;
    maxPrice.addEventListener("input", function () {
      conceptBuyMaxPriceText = maxPrice.value;
    });

    const status = document.createElement("div");
    status.setAttribute("data-r4f-buy-concepts-status", "1");
    status.className = "r4f-sbc-buy-concepts-status";
    status.hidden = true;

    let run = null;
    btn.addEventListener("click", async function () {
      if (run) {
        run.stopped = true;
        btn.textContent = "Stopping…";
        return;
      }

      run = { stopped: false };
      btn.textContent = "Stop Buy";
      status.replaceChildren();
      const typedMax = parseConceptBuyMaxPrice(conceptBuyMaxPriceText);
      const capNote = typedMax
        ? `Max price ${formatConceptCoins(typedMax)} on every card.`
        : "Rating caps: 800 up to 64, 1,200 for 65–74, 1,400 from 75.";
      writeConceptBuyLine(
        status,
        `Buying at the price we see. A few steps up is ok. ${capNote}`
      );
      if (conceptBuyMaxPriceText.trim() && typedMax == null) {
        writeConceptBuyLine(status, "Max price is not a number, so rating caps are in use.", "skip");
      }

      const counts = { bought: 0, placed: 0, skipped: 0, missed: 0 };
      let stopLine = "";
      let squadState = { challengeId: null, players: null };
      try {
        const { items, source } = uniqueConceptItems(panelView);
        console.log("[R4F] Buy Concepts", { count: items.length, source });
        if (!items.length) {
          stopLine = "No concept players in this squad.";
          writeConceptBuyLine(status, stopLine, "stop");
          return;
        }

        squadState = await conceptSquadForBuy(panelView);
        const slotByDefinition = new Map();
        for (const slot of conceptSlotsFromSquad(squadState.players)) {
          if (!slotByDefinition.has(slot.definitionId)) {
            slotByDefinition.set(slot.definitionId, slot.index);
          }
        }
        for (const item of items) {
          const definitionId = conceptMarketDefinitionId(item);
          const liveIndex = Number(item?._r4fSquadIndex);
          if (definitionId && !slotByDefinition.has(definitionId) && Number.isFinite(liveIndex)) {
            slotByDefinition.set(definitionId, liveIndex);
          }
        }
        const placedByIndex = new Map();
        const usedItemIds = new Set();

        for (let index = 0; index < items.length; index += 1) {
          if (run.stopped) {
            stopLine = "Stopped.";
            writeConceptBuyLine(status, stopLine, "stop");
            break;
          }

          const position = `${index + 1}/${items.length}`;
          const result = await buyOneConceptPlayer(items[index], {
            search: searchConceptMarket,
            buy: buyListingNow,
            pause: () => sleep(450),
            shouldStop: () => run.stopped,
            memory: conceptBuyMemory,
            maxPrice: parseConceptBuyMaxPrice(conceptBuyMaxPriceText),
            onUpdate: (event) => {
              if (event.phase === "checking") {
                btn.textContent = `Stop ${position}`;
                writeConceptBuyLine(
                  status,
                  `${position} ${event.label} — market ${formatConceptCoins(event.price)}, will pay up to ${formatConceptCoins(event.ceiling)}`
                );
              } else if (event.phase === "buying") {
                writeConceptBuyLine(
                  status,
                  `${position} ${event.label} — buying ${formatConceptCoins(event.price)}`
                );
              } else if (event.phase === "missed") {
                writeConceptBuyLine(
                  status,
                  `${position} ${event.label} — missed ${formatConceptCoins(event.price)}, checking the next card`
                );
              }
            },
          });

          if (result.status === "bought") {
            counts.bought += 1;
            const definitionId = conceptMarketDefinitionId(items[index]);
            const slotIndex = definitionId != null && slotByDefinition.has(definitionId)
              ? slotByDefinition.get(definitionId)
              : null;
            writeConceptBuyLine(
              status,
              `${result.label} — bought for ${formatConceptCoins(result.price)}. Sending to the club…`
            );
            try {
              const moved = await placeBoughtConcept(definitionId, slotIndex, {
                itemId: result.itemId,
                challengeId: squadState.challengeId,
                players: squadState.players,
                placedByIndex,
                usedItemIds,
              }, {
                unassigned: async () => {
                  const unassigned = await storeApiGet("/purchased/items");
                  return unassigned?.itemData || [];
                },
                sendToClub: (itemId) => storeApiPut("/item", {
                  itemData: [{ id: itemId, pile: "club" }],
                }),
                saveSquad: (challengeId, players) => storeApiPut(
                  `/sbs/challenge/${challengeId}/squad`,
                  { players }
                ),
                pause: () => sleep(400),
              });
              if (moved.status === "placed") {
                counts.placed += 1;
                r4fSbcContext.lastSquad = {
                  challengeId: squadState.challengeId,
                  players: squadCacheAfterPlacement(squadState.players, placedByIndex),
                };
                writeConceptBuyLine(
                  status,
                  `${result.label} — in the club and in the squad.`,
                  "bought"
                );
              } else if (moved.status === "club-only") {
                writeConceptBuyLine(
                  status,
                  `${result.label} — sent to the club. Its squad slot was not saved.`,
                  "skip"
                );
              } else if (moved.status === "unassigned-missing") {
                writeConceptBuyLine(
                  status,
                  `${result.label} — bought, but it did not show up in unassigned.`,
                  "skip"
                );
              } else if (moved.status === "club-failed") {
                writeConceptBuyLine(
                  status,
                  `${result.label} — bought, but sending it to the club failed.`,
                  "stop"
                );
              } else {
                writeConceptBuyLine(
                  status,
                  `${result.label} — sent to the club, but it was not added to the squad.`,
                  "stop"
                );
              }
            } catch (moveErr) {
              console.warn("[R4F] Buy Concepts place failed:", moveErr);
              writeConceptBuyLine(
                status,
                `${result.label} — bought, but moving it into the squad failed.`,
                "stop"
              );
            }
          } else if (result.status === "skipped" && result.reason === "price-jump") {
            counts.skipped += 1;
            const waiting = result.remembered
              ? `${result.label} — still ${formatConceptCoins(result.nextPrice)}, above ${formatConceptCoins(result.ceiling)} from the ${formatConceptCoins(result.anchor)} we saw. Waiting out the rush.`
              : `${result.label} — skipped, next card is ${formatConceptCoins(result.nextPrice)} after ${formatConceptCoins(result.anchor)}. Waiting out the rush.`;
            writeConceptBuyLine(status, waiting, "skip");
          } else if (result.status === "skipped" && result.reason === "max-price") {
            counts.skipped += 1;
            const limitLine = result.capSource === "override"
              ? `above your ${formatConceptCoins(result.max)} max`
              : `above the ${formatConceptCoins(result.max)} rating cap`;
            writeConceptBuyLine(
              status,
              `${result.label} — market ${formatConceptCoins(result.price)} is ${limitLine}. Skipped.`,
              "skip"
            );
          } else if (result.status === "skipped" && result.reason === "no-rating") {
            counts.skipped += 1;
            writeConceptBuyLine(status, `${result.label} — skipped, no rating and no max price`, "skip");
          } else if (result.status === "skipped") {
            counts.skipped += 1;
            const reason = result.reason === "no-listing" ? "no listing" : "could not identify the card";
            writeConceptBuyLine(status, `${result.label} — skipped, ${reason}`, "skip");
          } else if (result.status === "missed") {
            counts.missed += 1;
            writeConceptBuyLine(status, `${result.label} — missed the card`, "skip");
          } else if (result.status === "stopped") {
            if (result.reason === "coins") {
              stopLine = `Stopped — ${result.label} costs ${formatConceptCoins(result.price)} and the club has ${formatConceptCoins(result.credits)}.`;
            } else if (result.reason === "market-lock") {
              stopLine = "Stopped — the market is limiting bids. Wait, then try again.";
            } else if (result.reason === "stopped") {
              stopLine = "Stopped.";
            } else {
              stopLine = `Stopped — ${result.label}.`;
            }
            if (stopLine) writeConceptBuyLine(status, stopLine, "stop");
            break;
          }

          if (index < items.length - 1 && !run.stopped) await sleep(500);
        }

        if (counts.placed > 0 && squadState.challengeId != null && r4fSbcContext.lastSetId != null) {
          writeConceptBuyLine(status, "Refreshing the squad.");
          await navigateToSbcChallenge(r4fSbcContext.lastSetId, squadState.challengeId);
        }
      } catch (err) {
        console.warn("[R4F] Buy Concepts failed:", err);
        stopLine = "Buy Concepts failed.";
        writeConceptBuyLine(status, stopLine, "stop");
      } finally {
        const summary = `Bought ${counts.bought}, placed ${counts.placed} in the squad, skipped ${counts.skipped}, missed ${counts.missed}.`;
        if (!stopLine || counts.bought || counts.placed || counts.skipped || counts.missed) {
          writeConceptBuyLine(status, summary, counts.bought ? "bought" : "stop");
        }
        showNotification(
          stopLine || summary,
          counts.bought && !stopLine ? UINotificationType.POSITIVE : getNegativeNotificationType()
        );
        run = null;
        btn.textContent = "Buy Concepts";
      }
    });

    return { btn, status, maxPrice };
  }

  function appendConceptSquadActions(container, panelView) {
    if (!container.querySelector("[data-r4f-queue-concepts]")) {
      container.appendChild(createQueueConceptsButton(panelView));
    }
    if (!container.querySelector("[data-r4f-buy-concepts]")) {
      const controls = createBuyConceptsControls(panelView);
      container.appendChild(controls.maxPrice);
      container.appendChild(controls.btn);
      container.appendChild(controls.status);
    }
  }

  /**
   * Quick Builder button: inject into the SBC squad side panel and wire click to
   * window.React4Football.runQuickSolve with the current challenge/set IDs.
   * Add Concepts to Queue still enqueues every concept player.
   * Buy Concepts purchases those players at the current market price,
   * up to the rating cap or the typed max price.
   */
  function initSbcQuickBuilderButton() {
    const PanelView = getUTSBCSquadDetailPanelViewCtor();
    if (!PanelView?.prototype || typeof PanelView.prototype._generate !== "function") {
      console.warn("[R4F] UTSBCSquadDetailPanelView._generate unavailable; Quick Builder button not installed");
      return;
    }
    if (PanelView.prototype.__r4fSbcQuickBuilderPatched) {
      return;
    }
    const originalGenerate = PanelView.prototype._generate;
    PanelView.prototype._generate = function () {
      const result = originalGenerate.apply(this, arguments);
      try {
        const root =
          this.__root
          || (typeof this.getRootElement === "function" ? this.getRootElement() : null);
        if (!root || typeof root.querySelector !== "function") {
          return result;
        }
        const container = root.querySelector(".sbc-button-container");
        if (!container) {
          return result;
        }
        const needsQuickBuilder = !container.querySelector("[data-r4f-quick-builder]");
        const needsConceptActions = !container.querySelector("[data-r4f-queue-concepts]")
          || !container.querySelector("[data-r4f-buy-concepts]");
        if (!needsQuickBuilder && !needsConceptActions) {
          return result;
        }
        if (!needsQuickBuilder) {
          appendConceptSquadActions(container, this);
          return result;
        }
        const btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("data-r4f-quick-builder", "1");
        btn.className = "r4f-sbc-quick-builder-btn";
        btn.textContent = "Quick Builder";

        // Capture view reference for ID extraction in the click handler
        const panelView = this;
        btn.addEventListener("click", function () {
          try {
            if (!window.React4Football || typeof window.React4Football.runQuickSolve !== "function") {
              showNotification("Quick Builder: R4F bundle not ready. Make sure the R4F tab has been opened first.", getNegativeNotificationType());
              return;
            }
            // Extract challengeId + setId — three-pass strategy:
            // 1. Structured property paths on the EA view
            // 2. One-level property walk of the view
            // 3. Fallback to values captured by the request interceptor
            const detail = {};
            try {
              const candidates = [
                panelView._challenge,
                panelView._sbcChallenge,
                panelView.challenge,
                panelView._model,
                panelView._model?.challenge,
                panelView._data,
                panelView._data?.challenge,
                panelView._viewModel,
                panelView._viewModel?.challenge,
                panelView._controller?._challenge,
                panelView._controller?._model,
                panelView._controller?._data,
              ];
              for (const candidate of candidates) {
                if (!candidate || typeof candidate !== "object") continue;
                const cId = candidate.challengeId ?? candidate.id;
                const sId = candidate.setId;
                if (cId != null && detail.challengeId == null) detail.challengeId = Number(cId);
                if (sId != null && detail.setId == null) detail.setId = Number(sId);
                if (detail.challengeId != null && detail.setId != null) break;
              }
              // Pass 2: walk own string-keyed properties one level deep
              if (detail.challengeId == null || detail.setId == null) {
                for (const key of Object.keys(panelView)) {
                  const val = panelView[key];
                  if (!val || typeof val !== "object") continue;
                  if (detail.challengeId == null && val.challengeId != null) detail.challengeId = Number(val.challengeId);
                  if (detail.setId == null && val.setId != null) detail.setId = Number(val.setId);
                  if (detail.challengeId != null && detail.setId != null) break;
                }
              }
            } catch (extractErr) {
              console.warn("[R4F] Quick Builder ID extraction error:", extractErr);
            }
            // Pass 3: fallback to intercepted request context
            if (detail.challengeId == null && r4fSbcContext.lastChallengeId != null) {
              detail.challengeId = r4fSbcContext.lastChallengeId;
              detail._source = "interceptor";
            }
            if (detail.setId == null && r4fSbcContext.lastSetId != null) {
              detail.setId = r4fSbcContext.lastSetId;
            }
            console.log("[R4F] Quick Builder activated", detail);
            showNotification("Quick Builder: starting…", UINotificationType.POSITIVE);
            window.React4Football.runQuickSolve(detail);
          } catch (err) {
            console.warn("[R4F] Quick Builder click failed:", err);
          }
        });

        container.appendChild(btn);
        appendConceptSquadActions(container, this);
      } catch (error) {
        console.warn("[R4F] Quick Builder button inject failed:", error);
      }
      return result;
    };
    PanelView.prototype.__r4fSbcQuickBuilderPatched = true;
    console.log("[R4F] UTSBCSquadDetailPanelView Quick Builder button hook installed");
  }

  /**
   * Listen for pipeline progress events dispatched by the React bundle.
   * Shows EA toast notifications for success and error outcomes.
   * Info/warn events are intentionally kept console-only to avoid notification spam.
   */
  function initQuickSolveNotificationListener() {
    window.addEventListener("r4f:quicksolve", function (e) {
      const { type, message } = e.detail || {};
      if (!message) return;
      if (type === "success") {
        showNotification(message, UINotificationType.POSITIVE);
      } else if (type === "error") {
        showNotification(message, getNegativeNotificationType());
      }
      // info/warn: console only (already logged by the pipeline)
    });
    console.log("[R4F] Quick Builder notification listener installed");
  }

  /**
   * Navigate to the SBC challenge squad view using EA's game engine APIs.
   * Mirrors what the Auto-SBC userscript does with UTSBCSquadSplitViewController:
   *   1. requestSets → find the set
   *   2. requestChallengesForSet → find the challenge
   *   3. loadChallenge → refresh server state
   *   4. push UTSBCSquadSplitViewController → show updated squad without a page reload
   */
  async function navigateToSbcChallenge(setId, challengeId) {
    try {
      const svc = getEAServices();
      if (!svc || !svc.SBC) {
        console.warn("[R4F] EA SBC service not available for UI refresh");
        return;
      }

      const ctx = {}; // unique observer context

      // Invalidate the SBC repository cache so that every subsequent call
      // fetches fresh data from EA's servers, including the squad we just
      // submitted via REST API (Paletools uses the same pattern in createSBCTab).
      if (svc.SBC.repository && typeof svc.SBC.repository.reset === "function") {
        svc.SBC.repository.reset();
        console.log("[R4F] Quick Builder: SBC repository cache cleared");
      }

      // Step 1: get all SBC sets (fresh from server after cache reset)
      const setsData = await new Promise(function (resolve, reject) {
        svc.SBC.requestSets().observe(ctx, function (obs, res) {
          obs.unobserve(ctx);
          if (res.success) resolve(res.data);
          else reject(new Error("requestSets failed: " + res.status));
        });
      });

      const sbcSet = (setsData.sets || []).find(function (s) {
        return s.id === setId;
      });
      if (!sbcSet) {
        console.warn("[R4F] SBC set not found for navigation:", setId);
        return;
      }

      // Step 2: get challenges (fresh from server — includes the squad we filled)
      const challengesData = await new Promise(function (resolve, reject) {
        svc.SBC.requestChallengesForSet(sbcSet).observe(ctx, function (obs, res) {
          obs.unobserve(ctx);
          if (res.success) resolve(res.data);
          else reject(new Error("requestChallengesForSet failed: " + res.status));
        });
      });

      const challenge = (challengesData.challenges || []).find(function (c) {
        return c.id === challengeId;
      });
      if (!challenge) {
        console.warn("[R4F] Challenge not found for navigation:", challengeId);
        return;
      }

      // Step 3: load challenge to populate challenge.squad from the server.
      // After our REST API PUT /squad, the server holds the filled squad.
      // loadChallenge calls POST /challenge/{id} which returns the current
      // squad state and stores it in challenge.squad (used by initWithSBCSet).
      await new Promise(function (resolve) {
        svc.SBC.loadChallenge(challenge).observe(ctx, function (obs, _res) {
          obs.unobserve(ctx);
          resolve();
        });
      });

      // Step 4: navigate to the SBC squad split view
      const getApp =
        (typeof getAppMain !== "undefined" ? getAppMain : null) ||
        (eaWindow && typeof eaWindow.getAppMain === "function" ? eaWindow.getAppMain : null);

      if (!getApp) {
        console.warn("[R4F] getAppMain not available — cannot navigate to SBC view");
        return;
      }

      const currentVC = getApp()
        ?.getRootViewController()
        ?.getPresentedViewController()
        ?.getCurrentViewController();

      if (!currentVC || !currentVC.rootController) {
        console.warn("[R4F] Navigation controller not available");
        return;
      }

      const SplitVC =
        (typeof UTSBCSquadSplitViewController !== "undefined" ? UTSBCSquadSplitViewController : null) ||
        eaWindow?.UTSBCSquadSplitViewController ||
        null;

      if (!SplitVC) {
        console.warn("[R4F] UTSBCSquadSplitViewController not available");
        return;
      }

      const showSBC = new SplitVC();
      showSBC.initWithSBCSet(sbcSet, challengeId);
      const nav = currentVC.rootController.getRootNavigationController();
      nav.popViewController();
      nav.pushViewController(showSBC);

      console.log("[R4F] Quick Builder: navigated to SBC challenge view", challengeId);
    } catch (err) {
      console.warn("[R4F] Quick Builder UI refresh error:", err);
    }
  }

  /**
   * Listen for the pipeline's navigate event (fired after squad submission)
   * and use EA's game APIs to update the current view without a page reload.
   */
  function initSbcUiRefreshListener() {
    window.addEventListener("r4f:quicksolve:navigate", function (e) {
      const { challengeId, setId } = e.detail || {};
      if (challengeId && setId) {
        navigateToSbcChallenge(setId, challengeId);
      }
    });
    console.log("[R4F] SBC UI refresh listener installed");
  }

  // ---- SBC context tracker ----
  // Populated by intercepting EA's own fetch/XHR calls so Quick Builder always
  // has a fallback challengeId + setId even when the view object won't expose them.

  const r4fSbcContext = {
    lastSetId: null,
    lastChallengeId: null,
    /** challengeId → setId, built from /sbs/setId/{id}/challenges responses */
    challengeSetMap: new Map(),
    /** Latest GET/PUT /sbs/challenge/{id}/squad body, used to queue concept cards. */
    lastSquad: null,
  };

  function rememberSquadPayload(url, data) {
    const match = String(url || "").match(/\/sbs\/challenge\/(\d+)\/squad/);
    const players = data?.squad?.players;
    if (!match || !Array.isArray(players)) return;
    r4fSbcContext.lastSquad = {
      challengeId: Number(match[1]),
      players,
    };
  }

  function trackSbcUrl(method, url) {
    const u = String(url || "");
    // GET /sbs/setId/{setId}/challenges
    const setMatch = u.match(/\/sbs\/setId\/(\d+)\/challenges/);
    if (setMatch) {
      r4fSbcContext.lastSetId = Number(setMatch[1]);
      console.log("[R4F] SBC context: setId =", r4fSbcContext.lastSetId);
    }
    // POST /sbs/challenge/{challengeId}  ← challenge start
    // GET  /sbs/challenge/{challengeId}/squad  ← already started
    const challengeMatch = u.match(/\/sbs\/challenge\/(\d+)/);
    if (challengeMatch) {
      const id = Number(challengeMatch[1]);
      const isSquad = /\/squad/.test(u);
      const isPost = method.toUpperCase() === "POST";
      if (isSquad || isPost) {
        r4fSbcContext.lastChallengeId = id;
        // Resolve setId from our map if we have it
        if (r4fSbcContext.challengeSetMap.has(id)) {
          r4fSbcContext.lastSetId = r4fSbcContext.challengeSetMap.get(id);
        }
        console.log("[R4F] SBC context: challengeId =", id, "setId =", r4fSbcContext.lastSetId);
      }
    }
  }

  function initSbcRequestInterceptor() {
    // --- fetch interceptor ---
    const _origFetch = window.fetch;
    window.fetch = function (input, init) {
      const url = typeof input === "string" ? input : input?.url ?? "";
      const method = init?.method ?? (typeof input === "object" ? input?.method : null) ?? "GET";
      trackSbcUrl(method, url);

      const promise = _origFetch.apply(this, arguments);

      // Parse /sbs/setId/{id}/challenges response to build challengeId→setId map
      const setMatch = url.match(/\/sbs\/setId\/(\d+)\/challenges/);
      if (setMatch) {
        const setId = Number(setMatch[1]);
        promise.then(function (resp) {
          resp.clone().json().then(function (data) {
            if (Array.isArray(data?.challenges)) {
              for (const c of data.challenges) {
                if (c.challengeId != null) {
                  r4fSbcContext.challengeSetMap.set(Number(c.challengeId), setId);
                }
              }
              console.log("[R4F] SBC context: mapped", data.challenges.length, "challenges → setId", setId);
            }
          }).catch(function () {});
        }).catch(function () {});
      }

      if (/\/sbs\/challenge\/\d+\/squad/.test(url)) {
        promise.then(function (resp) {
          resp.clone().json().then(function (data) {
            rememberSquadPayload(url, data);
          }).catch(function () {});
        }).catch(function () {});
      }

      return promise;
    };

    // --- XHR interceptor (EA Web App may still use XHR internally) ---
    const _origOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url) {
      trackSbcUrl(method, url);

      // For challenges endpoint also parse the response body
      const setMatch = String(url || "").match(/\/sbs\/setId\/(\d+)\/challenges/);
      if (setMatch) {
        const setId = Number(setMatch[1]);
        this.addEventListener("load", function () {
          try {
            const data = JSON.parse(this.responseText);
            if (Array.isArray(data?.challenges)) {
              for (const c of data.challenges) {
                if (c.challengeId != null) {
                  r4fSbcContext.challengeSetMap.set(Number(c.challengeId), setId);
                }
              }
            }
          } catch (_) {}
        });
      }

      if (/\/sbs\/challenge\/\d+\/squad/.test(String(url || ""))) {
        const squadUrl = String(url);
        this.addEventListener("load", function () {
          try {
            rememberSquadPayload(squadUrl, JSON.parse(this.responseText));
          } catch (_) {}
        });
      }

      return _origOpen.apply(this, arguments);
    };

    console.log("[R4F] SBC request interceptor installed");
  }

  function initPreviewPackValuation() {
    let capturedPreview = { packId: null, itemList: null };

    function previewPackIdFromUrl(url) {
      const href = url instanceof URL ? url.href : String(url || "");
      const match = href.match(/\/preview\/pack\/(\d+)\/items(?:[/?#]|$)/);
      return match ? Number(match[1]) : null;
    }

    function previewPackIdFromFetchInput(input) {
      if (typeof input === "string" || input instanceof URL) {
        return previewPackIdFromUrl(input);
      }
      return previewPackIdFromUrl(input?.url ?? "");
    }

    function rememberPreviewResponse(packId, data) {
      if (capturedPreview.packId !== packId || !Array.isArray(data?.itemList)) return;
      capturedPreview = { packId, itemList: data.itemList };
      console.log("[R4F] Captured preview pack items", {
        packId,
        itemCount: data.itemList.length,
      });
    }

    const originalFetch = window.fetch;
    window.fetch = function (input) {
      const packId = previewPackIdFromFetchInput(input);
      if (packId != null) capturedPreview = { packId, itemList: null };
      const promise = originalFetch.apply(this, arguments);
      if (packId != null) {
        promise.then((response) => {
          if (!response?.ok) return;
          response.clone().json()
            .then((data) => rememberPreviewResponse(packId, data))
            .catch(() => {});
        }).catch(() => {});
      }
      return promise;
    };

    const originalOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url) {
      const packId = previewPackIdFromUrl(url);
      if (packId != null) {
        capturedPreview = { packId, itemList: null };
        this.addEventListener("load", function () {
          if (this.status < 200 || this.status >= 300) return;
          try {
            rememberPreviewResponse(
              packId,
              this.responseType === "json" ? this.response : JSON.parse(this.responseText)
            );
          } catch (_) {}
        });
      }
      return originalOpen.apply(this, arguments);
    };

    function sourceForModal(modal) {
      return {
        get packId() {
          const modalPackId = Number(
            modal.dataset.packId || modal.querySelector("[data-pack-id]")?.dataset.packId
          );
          return Number.isInteger(modalPackId) && modalPackId > 0
            ? modalPackId
            : capturedPreview.packId || undefined;
        },
        get itemList() {
          return this.packId === capturedPreview.packId && Array.isArray(capturedPreview.itemList)
            ? capturedPreview.itemList
            : undefined;
        },
      };
    }

    function attachOpenModals() {
      if (typeof window.R4F?.previewPackUi?.attach !== "function") return;
      document.querySelectorAll(".ut-store-reveal-modal-list-view").forEach((modal) => {
        window.R4F.previewPackUi.attach(modal, sourceForModal(modal));
      });
    }

    const observer = new MutationObserver(attachOpenModals);
    observer.observe(document.body, { childList: true, subtree: true });
    attachOpenModals();
    console.log("[R4F] Preview pack valuation observer installed");
  }

  function initTransferTargetsBuyNow() {
    function attach() {
      if (typeof window.R4F?.transferTargetsBuyNow?.attach !== "function") return;
      window.R4F.transferTargetsBuyNow.attach(document);
    }

    const observer = new MutationObserver(attach);
    observer.observe(document.body, { childList: true, subtree: true });
    attach();
    console.log("[R4F] Transfer targets buy-now observer installed");
  }

  // Wait for EA's app to be fully loaded before applying overrides
  /**
   * Attach window.React4Football.getEaMetadata() once EA components are ready.
   * Uses factories.DataProvider + AssetLocationUtils from EA's web app namespace.
   */
  function initEaMetadataBridge() {
    if (!window.React4Football) {
      console.warn("[R4F] getEaMetadata: React4Football not available");
      return;
    }

    window.React4Football.getEaMetadata = function () {
      try {
        const leagues = (eaWindow.factories?.DataProvider?.getLeagueDP?.() || [])
          .filter((f) => f.id > 0)
          .map((m) => ({
            id: m.id,
            label: m.label,
            imageUrl: eaWindow.AssetLocationUtils?.getLeagueImageUri?.(m.id),
          }));

        const nations = (eaWindow.factories?.DataProvider?.getNationDP?.() || [])
          .filter((f) => f.id > 0)
          .map((m) => ({
            id: m.id,
            label: m.label,
            imageUrl: eaWindow.AssetLocationUtils?.getFlagImageUri?.(m.id),
          }));

        const teams = (eaWindow.factories?.DataProvider?.getTeamDP?.() || [])
          .filter((f) => f.id > 0 && !f.label?.includes("*"))
          .map((m) => {
            const leagueName = eaWindow.repositories?.TeamConfig?.leagues
              ?._collection?.[
                eaWindow.repositories?.TeamConfig?.teams?._collection?.[m.id]?.league
              ]?.name;
            return {
              id: m.id,
              label: leagueName ? `${m.label} (${leagueName})` : m.label,
              imageUrl: eaWindow.AssetLocationUtils?.getBadgeImageUri?.(m.id),
            };
          });

        const rarities = (eaWindow.factories?.DataProvider?.getItemRarityDP?.({
          itemSubTypes: [eaWindow.ItemSubType?.PLAYER],
          itemTypes: [eaWindow.ItemType?.PLAYER],
          quality: eaWindow.SearchLevel?.ANY,
          tradableOnly: false,
        }) || [])
          .filter((f) => f.id > 0 && !f.label?.includes("*"))
          .map((m) => ({
            id: m.id,
            label: m.label,
            imageUrl: eaWindow.AssetLocationUtils?.getShellUri?.(
              m.id,
              m.id < 4 ? eaWindow.ItemRatingTier?.GOLD : eaWindow.ItemRatingTier?.NONE
            ),
          }));

        console.log("[R4F] getEaMetadata:", {
          nations: nations.length,
          leagues: leagues.length,
          teams: teams.length,
          rarities: rarities.length,
        });

        return { nations, leagues, teams, rarities };
      } catch (err) {
        console.error("[R4F] getEaMetadata failed:", err);
        return { nations: [], leagues: [], teams: [], rarities: [] };
      }
    };

    console.log("[R4F] EA metadata bridge ready");
  }

  function waitForEAApp(callback, maxAttempts = 50) {
    let attempts = 0;
    const check = () => {
      if (startupState.failed) return;
      attempts++;
      const eaComponentsReady =
        typeof UTSlotActionPanelView !== "undefined"
        || typeof UTDefaultActionPanelView !== "undefined"
        || typeof eaWindow.UTSlotActionPanelView !== "undefined"
        || typeof eaWindow.UTDefaultActionPanelView !== "undefined";
      const sessionReady = isEaSessionReady();

      if (eaComponentsReady && sessionReady) {
        if (!runUserscriptPreflight({ requireEAComponents: true, requireSession: true })) return;
        callback();
      } else if (attempts < maxAttempts) {
        setTimeout(check, 500);
      } else {
        // Degraded only: these extras need EA internals, the R4F tab does not.
        warnDegraded(
          "EA Web App internals unavailable — player lock, Quick Builder button and metadata bridge are off. The R4F tab still works."
        );
      }
    };
    check();
  }

  // Add CSS for locked player visual indicator (using Paletools SVG icons)
  const lockStyles = `
    :root {
      --lock-icon-bk: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiB2aWV3Qm94PSIwIDAgMjQgMjQiPjxwYXRoIGZpbGw9IiMwMDAwMDAiIGQ9Ik0xMiAyQzkuMjQzIDIgNyA0LjI0MyA3IDd2M0g2YTIgMiAwIDAgMC0yIDJ2OGEyIDIgMCAwIDAgMiAyaDEyYTIgMiAwIDAgMCAyLTJ2LThhMiAyIDAgMCAwLTItMmgtMVY3YzAtMi43NTctMi4yNDMtNS01LTVNOSA3YzAtMS42NTQgMS4zNDYtMyAzLTNzMyAxLjM0NiAzIDN2M0g5em00IDEwLjcyM1YyMGgtMnYtMi4yNzdhMS45OTMgMS45OTMgMCAwIDEgLjU2Ny0zLjY3N0EyLjAwMSAyLjAwMSAwIDAgMSAxNCAxNmExLjk5IDEuOTkgMCAwIDEtMSAxLjcyMyIvPjwvc3ZnPg==);
      --lock-icon-red: brightness(0) saturate(100%) invert(20%) sepia(100%) saturate(2500%) hue-rotate(319deg) brightness(100%) contrast(100%);
    }

    .item.locked::after,
    .ut-item-view.locked::after,
    .player.locked::after {
      content: "";
      position: absolute;
      top: 4px;
      right: 4px;
      width: 20px;
      height: 20px;
      background-image: var(--lock-icon-bk);
      background-size: contain;
      background-repeat: no-repeat;
      filter: var(--lock-icon-red);
      z-index: 10;
      pointer-events: none;
    }
  `;
  const lockStyleSheet = document.createElement("style");
  lockStyleSheet.innerText = lockStyles;
  document.head.appendChild(lockStyleSheet);

  const sbcQuickBuilderStyles = `
.SBCSquadPanel .sbc-button-container .r4f-sbc-quick-builder-btn,
.SBCSquadPanel .sbc-button-container .r4f-sbc-queue-concepts-btn,
.SBCSquadPanel .sbc-button-container .r4f-sbc-buy-concepts-btn {
  display: block;
  margin: 8px auto;
  width: calc(100% - 16px);
  min-height: 40px;
  padding: 0 12px;
  box-sizing: border-box;
  border: none;
  border-radius: 0;
  background-color: #2d2c36;
  color: #fcfcfc;
  font-family: UltimateTeam, sans-serif;
  font-size: 1em;
  cursor: default;
}
.SBCSquadPanel .sbc-button-container .r4f-sbc-queue-concepts-btn {
  background-color: #3d4f73;
}
.SBCSquadPanel .sbc-button-container .r4f-sbc-buy-concepts-btn {
  background-color: #1f6b45;
  cursor: pointer;
}
.SBCSquadPanel .sbc-button-container .r4f-sbc-buy-concepts-max {
  display: block;
  margin: 8px auto 0;
  width: calc(100% - 16px);
  min-height: 36px;
  padding: 0 12px;
  box-sizing: border-box;
  border: 1px solid #3d4f73;
  background-color: #12141c;
  color: #fcfcfc;
  font-family: UltimateTeam, sans-serif;
  font-size: 0.95em;
}
.SBCSquadPanel .sbc-button-container .r4f-sbc-buy-concepts-max::placeholder {
  color: #9aa0ad;
}
.SBCSquadPanel .sbc-button-container .r4f-sbc-buy-concepts-status {
  box-sizing: border-box;
  width: calc(100% - 16px);
  max-height: 180px;
  margin: 0 auto 8px;
  padding: 8px;
  overflow: auto;
  background: #12141c;
  color: #f4f4f6;
  font-family: UltimateTeam, sans-serif;
  font-size: 12px;
  line-height: 1.35;
  text-align: left;
}
.SBCSquadPanel .sbc-button-container .r4f-sbc-buy-concepts-status .is-bought { color: #7ddea0; }
.SBCSquadPanel .sbc-button-container .r4f-sbc-buy-concepts-status .is-skip { color: #ffb020; }
.SBCSquadPanel .sbc-button-container .r4f-sbc-buy-concepts-status .is-stop { color: #ff8d8d; }
`;
  const sbcQuickBuilderStyleSheet = document.createElement("style");
  sbcQuickBuilderStyleSheet.innerText = sbcQuickBuilderStyles;
  document.head.appendChild(sbcQuickBuilderStyleSheet);

  const previewPackStyleSheet = document.createElement("style");
  previewPackStyleSheet.innerText = `
.r4f-preview-value-host{position:relative}
.r4f-preview-value{position:absolute;left:50%;bottom:3px;z-index:3;transform:translateX(-50%);padding:2px 5px;border:1px solid #6fd7ff;border-radius:5px;background:rgba(21,27,35,.94);color:#fff;font-size:11px;font-weight:700;line-height:1.25;pointer-events:none;white-space:nowrap}
.r4f-preview-value.is-discard{border-color:#d6a64b;color:#ffd980}
.r4f-preview-value.is-error{border-color:#e35d6a;color:#ff9ca6}
.r4f-preview-pack-summary{flex:1 0 100%;order:10;box-sizing:border-box;padding:6px 8px;color:#f4f4f6;font-size:12px;font-weight:700;text-align:center}
.r4f-preview-pack-summary.is-positive{color:#65d889}
.r4f-preview-pack-summary.is-negative,.r4f-preview-pack-summary-error{color:#ff7f88}
.r4f-value-pack-btn:disabled{cursor:wait;opacity:.65}
.r4f-buy-now-below-250{margin-left:8px}
.r4f-buy-now-below-250:disabled{cursor:wait;opacity:.65}
.btn-standard.r4f-quick-sell-won{margin-left:8px;background:#c62828!important;color:#fff!important}
.btn-standard.r4f-quick-sell-won:hover{background:#a81f1f!important}
.r4f-quick-sell-won:disabled{cursor:wait;opacity:.65}
.btn-standard.r4f-sell-market-won{margin-left:8px;background:#2e7d32!important;color:#fff!important}
.btn-standard.r4f-sell-market-won:hover{background:#1b5e20!important}
.r4f-sell-market-won:disabled{cursor:wait;opacity:.65}
`;
  document.head.appendChild(previewPackStyleSheet);

  // Intercept EA's fetch/XHR calls to track active SBC challenge + set IDs
  initSbcRequestInterceptor();
  initPreviewPackValuation();
  initTransferTargetsBuyNow();

  // Install Quick Builder notification bridge immediately (no EA components needed)
  initQuickSolveNotificationListener();

  // Listen for post-submission navigate event to refresh the SBC squad view
  initSbcUiRefreshListener();

  // Initialize the player lock overrides and sell-all button
  waitForEAApp(() => {
    initPlayerLockOverrides();
    initSbcQuickBuilderButton();
    initEaMetadataBridge();
  });

  // =====================================================
  // Store API - Pack Opening
  // =====================================================

  const API_BASE = "https://utas.mob.v1.prd.futc-ext.gcp.ea.com/ut/game/fc27";

  function getSelectedPersona() {
    try {
      const servicesApi = getEAServices();
      if (servicesApi) {
        if (servicesApi.User?.getUser?.()?.selectedPersona) {
          return servicesApi.User.getUser().selectedPersona;
        }

        if (servicesApi.Authentication?.authData?.selectedPersona) {
          return servicesApi.Authentication.authData.selectedPersona;
        }
      }
    } catch {
      // Ignore and fall through.
    }

    return null;
  }

  function isEaSessionReady() {
    return Boolean(getSessionId() && getSelectedPersona());
  }

  function getSessionId() {
    // Try EA's services first
    const servicesApi = getEAServices();
    if (servicesApi?.Authentication) {
      const session = servicesApi.Authentication.getUtasSession();
      if (session && session.sid) return session.sid;
    }
    // Fallback to cached values (same as utils.js getUTSID)
    try {
      return (
        eaWindow.__fcxLastUTSID ||
        window.__fcxLastUTSID ||
        sessionStorage.getItem("fcx.lastUTSID") ||
        null
      );
    } catch {
      return null;
    }
  }

  function buildHeaders() {
    const sid = getSessionId();
    if (!sid) throw new Error("No session ID available. Are you logged in?");
    return {
      "Content-Type": "application/json",
      "X-UT-SID": sid,
    };
  }

  async function storeApiGet(endpoint) {
    const url = `${API_BASE}${endpoint}`;
    console.log("[StoreApi] GET", url);
    const res = await fetch(url, { headers: buildHeaders() });
    if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`);
    return res.json();
  }

  async function storeApiPost(endpoint, body = {}) {
    const url = `${API_BASE}${endpoint}`;
    console.log("[StoreApi] POST", url, body);
    const res = await fetch(url, {
      method: "POST",
      headers: buildHeaders(),
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`API error: ${res.status} ${res.statusText} - ${text}`);
    }
    return res.json();
  }

  async function storeApiPut(endpoint, body = {}) {
    const url = `${API_BASE}${endpoint}`;
    console.log("[StoreApi] PUT", url, body);
    const res = await fetch(url, {
      method: "PUT",
      headers: buildHeaders(),
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`API error: ${res.status} ${res.statusText} - ${text}`);
    }
    return res.json();
  }

  // Expose Store API for console testing
  window.storeApi = {
    // List owned packs
    listOwnedPacks: async () => {
      console.log("[StoreApi] Fetching store packs...");
      const response = await storeApiGet("/store/purchaseGroup/all?ppInfo=true&categoryInfo=true");
      
      const owned = response.purchase.filter(
        p => p.displayGroup?.value === "mypacks" && p.unopened === true && p.type === "cardpack"
      );
      
      const summary = {};
      for (const pack of owned) {
        if (!summary[pack.id]) {
          const info = pack.packContentInfo || {};
          let quality = "Mixed";
          if (info.bronzeQuantity > 0 && !info.silverQuantity && !info.goldQuantity) quality = "Bronze";
          else if (info.silverQuantity > 0 && !info.bronzeQuantity && !info.goldQuantity) quality = "Silver";
          else if (info.goldQuantity > 0 && !info.bronzeQuantity && !info.silverQuantity) quality = "Gold";
          
          summary[pack.id] = {
            packId: pack.id,
            name: info.rareQuantity > 0 
              ? `${quality} Players Premium (${info.itemQuantity} items, ${info.rareQuantity} rare)`
              : `${quality} Pack (${info.itemQuantity} items)`,
            count: 0,
          };
        }
        summary[pack.id].count++;
      }
      
      console.log("[StoreApi] Owned packs:");
      console.table(Object.values(summary));
      return { summary: Object.values(summary), owned, response };
    },

    /**
     * Open a pack
     * @param {number} packId - Pack ID (105 = Bronze Premium, 205 = Silver Premium)
     * @param {boolean} untradeable - Whether pack contents are untradeable (default: true for reward packs)
     */
    openPack: async (packId, untradeable = true) => {
      console.log(`[StoreApi] Opening pack ${packId}...`);
      try {
        const result = await storeApiPost("/purchased/items", { 
          packId, 
          untradeable, 
          usePreOrder: true 
        });
        
        const players = result.itemList.filter(i => i.itemType === "player");
        const duplicates = result.duplicateItemIdList || [];
        
        console.log(`[StoreApi] SUCCESS! Received ${result.numberItems} items:`);
        console.log(`  - ${players.length} players (ratings: ${players.map(p => p.rating).join(", ")})`);
        console.log(`  - ${duplicates.length} duplicates`);
        console.table(players.map(p => ({
          id: p.id,
          rating: p.rating,
          position: p.preferredPosition,
          rareflag: p.rareflag,
          isDuplicate: duplicates.some(d => d.itemId === p.id)
        })));
        
        return result;
      } catch (error) {
        console.error("[StoreApi] FAILED:", error.message);
        throw error;
      }
    },

    /**
     * Get unassigned items (pile: 6)
     */
    getUnassigned: async () => {
      console.log("[StoreApi] Getting unassigned items...");
      const result = await storeApiGet("/purchased/items");
      const items = result.itemData || [];
      const duplicates = result.duplicateItemIdList || [];
      
      console.log(`[StoreApi] ${items.length} unassigned items, ${duplicates.length} are duplicates`);
      console.table(items.map(p => ({
        id: p.id,
        rating: p.rating,
        position: p.preferredPosition,
        rareflag: p.rareflag,
        isDuplicate: duplicates.some(d => d.itemId === p.id)
      })));
      
      return result;
    },

    /**
     * Get SBC storage pile (pile: 10)
     */
    getStorage: async () => {
      console.log("[StoreApi] Getting SBC storage...");
      const result = await storeApiGet("/storagepile?skuMode=FUT");
      const items = result.itemData || [];
      
      console.log(`[StoreApi] ${items.length} items in SBC storage`);
      console.table(items.map(p => ({
        id: p.id,
        rating: p.rating,
        position: p.preferredPosition,
        rareflag: p.rareflag
      })));
      
      return result;
    },

    /**
     * Get credits/currencies
     */
    getCredits: async () => {
      const result = await storeApiGet("/user/credits");
      console.log(`[StoreApi] Coins: ${result.credits}, Unopened: ${result.unopenedPacks?.recoveredPacks || 0}`);
      return result;
    },

    /**
     * Send item to club (pile: "club")
     */
    sendToClub: async (itemId) => {
      console.log(`[StoreApi] Sending ${itemId} to club...`);
      return storeApiPut("/item", { itemData: [{ id: itemId, pile: "club" }] });
    },

    /**
     * Send item to SBC storage (pile: 10)
     */
    sendToStorage: async (itemId) => {
      console.log(`[StoreApi] Sending ${itemId} to SBC storage...`);
      // TODO: Need to discover correct endpoint/payload for SBC storage
      return storeApiPut("/item", { itemData: [{ id: itemId, pile: "storage" }] });
    },

    /**
     * Quick sell item
     */
    quickSell: async (itemId) => {
      console.log(`[StoreApi] Quick selling ${itemId}...`);
      // TODO: Discover correct endpoint
      return storeApiPost("/item/discard", { itemIds: [itemId] });
    },

    // Raw API access
    get: storeApiGet,
    post: storeApiPost,
    put: storeApiPut,
  };

  console.log("[R4F] Store API available at window.storeApi");
  console.log("[R4F] Commands: listOwnedPacks(), openPack(105), getUnassigned(), getStorage(), getCredits()");

  window.R4F = window.R4F || {};
  window.R4F.market = {};
  window.R4F.club = {};

  async function searchMarket({ marketType, definitionId, maxb, macr }) {
    const endpoint = buildTransferMarketEndpoint({ marketType, definitionId, maxb, macr });
    let response = await storeApiGet(endpoint);
    let auctions = response.auctionInfo || [];

    if (auctions.length === 0 && maxb === undefined) {
      await new Promise(r => setTimeout(r, 400));
      response = await storeApiGet(endpoint);
      auctions = response.auctionInfo || [];
    }

    const withBin = auctions
      .filter(a => a.buyNowPrice > 0 && (!a.tradeState || a.tradeState === "active"))
      .sort((a, b) => a.buyNowPrice - b.buyNowPrice);

    return {
      endpoint,
      auctions,
      withBin,
      minBin: withBin.length > 0 ? withBin[0].buyNowPrice : null,
    };
  }

  function buildTransferMarketEndpoint({ marketType, definitionId, maxb, macr }) {
    const params = new URLSearchParams({
      num: "21",
      start: "0",
      type: marketType,
      definitionId: String(definitionId),
    });
    // macr has to stay above maxb, otherwise EA serves a cached page.
    if (macr !== undefined && macr !== null) {
      params.set("macr", String(macr));
    }
    if (maxb !== undefined && maxb !== null) {
      params.set("maxb", String(maxb));
    }
    return `/transfermarket?${params.toString()}`;
  }

  function getSupportedMarketType(item) {
    if (!item) return null;
    if (item.itemType === "player") return "player";
    if (item.itemType === "vanity") return "vanity";
    if (item.itemType === "training") return "training";
    // Club / detail-panel items often expose isPlayer() without a string itemType.
    try {
      if (typeof item.isPlayer === "function" && item.isPlayer()) return "player";
    } catch (_) {}
    return null;
  }

  function isAutoListableUnassignedItem(item) {
    return getSupportedMarketType(item) === "player";
  }

  function canLookupMarketPrice(item) {
    return Boolean(buildMarketLookup(item));
  }

  function buildMarketLookup(item) {
    const marketType = getSupportedMarketType(item);
    if (!marketType) return null;

    const rawDefinitionId =
      marketType === "player"
        ? (item.assetId ?? item.definitionId)
        : item.resourceId;
    const definitionId = Number(rawDefinitionId);
    if (!Number.isFinite(definitionId) || definitionId <= 0) return null;

    return {
      marketType,
      definitionId,
      autoListable: marketType === "player",
    };
  }

  async function refineNonPlayerMinBin(lookup, startingMinBin) {
    let currentMinBin = startingMinBin;

    for (let attempt = 0; attempt < 3; attempt++) {
      const nextCeiling = currentMinBin - getFutIncrement(currentMinBin);
      if (nextCeiling <= 0) break;

      const refined = await searchMarket({
        marketType: lookup.marketType,
        definitionId: lookup.definitionId,
        maxb: nextCeiling,
      });

      if (!refined.minBin) break;
      currentMinBin = refined.minBin;
    }

    return currentMinBin;
  }

  // Walk one listable step below the observed BIN until the market has nothing
  // cheaper. A page of 700s can hide a 650 BIN until maxb is set to 650.
  async function refinePlayerMinBin(definitionId, startingMinBin) {
    let currentMinBin = startingMinBin;

    for (let attempt = 0; attempt < 5; attempt++) {
      const nextCeiling = previousListablePriceStep(currentMinBin);
      if (!Number.isFinite(nextCeiling) || nextCeiling <= 0 || nextCeiling >= currentMinBin) {
        break;
      }

      await sleep(400);
      const refined = await searchMarket({
        marketType: "player",
        definitionId,
        maxb: nextCeiling,
      });
      const nextMin = refined.withBin.find((auction) => auction.buyNowPrice <= nextCeiling)?.buyNowPrice;
      if (!nextMin || nextMin >= currentMinBin) break;
      currentMinBin = nextMin;
    }

    return currentMinBin;
  }

  window.R4F.market.getMinBinPrice = async function(assetId) {
    console.log("[R4F] getMinBinPrice called", { assetId });

    if (!assetId || typeof assetId !== "number") {
      return { ok: false, error: "INVALID_INPUT", message: "assetId must be a number" };
    }

    try {
      const result = await searchMarket({
        marketType: "player",
        definitionId: assetId,
      });

      return {
        ok: true,
        assetId,
        marketType: "player",
        definitionId: assetId,
        rawCount: result.auctions.length,
        minBin: result.minBin,
      };
    } catch (error) {
      return { ok: false, error: "API_ERROR", message: error.message };
    }
  };

  window.R4F.market.getMinPriceForItem = async function(item) {
    const lookup = buildMarketLookup(item);
    if (!lookup) {
      return {
        ok: false,
        itemId: item?.id ?? null,
        itemType: item?.itemType ?? null,
        autoListable: false,
        reason: "UNSUPPORTED_ITEM_TYPE",
        message: `No market lookup for item type '${item?.itemType ?? "unknown"}'`,
        minBin: null,
      };
    }

    try {
      const initial = await searchMarket(lookup);
      let minBin = initial.minBin;

      if (minBin && lookup.marketType !== "player") {
        minBin = await refineNonPlayerMinBin(lookup, minBin);
      }

      return {
        ok: true,
        itemId: item.id,
        itemType: item.itemType,
        autoListable: lookup.autoListable,
        marketType: lookup.marketType,
        definitionId: lookup.definitionId,
        rawCount: initial.auctions.length,
        minBin,
      };
    } catch (error) {
      return {
        ok: false,
        itemId: item?.id ?? null,
        itemType: item?.itemType ?? null,
        autoListable: Boolean(lookup.autoListable),
        marketType: lookup.marketType,
        definitionId: lookup.definitionId,
        reason: "API_ERROR",
        message: error.message,
        minBin: null,
      };
    }
  };

  console.log("[R4F] Test: await window.R4F.market.getMinBinPrice(239231)");

  // =====================================================
  // Sell All Unassigned - Min Market Price
  // =====================================================

  const SELL_DELAY_MS = 1500;
  const SELL_UI_REFRESH_DELAY_MS = 700;
  const SELL_ALL_BUTTON_ID = "r4f-sell-all-btn";
  const SELL_REFRESH_MODAL_ID = "r4f-refresh-modal-overlay";
  const sellAllState = {
    lastUnassignedView: null,
    cardByItemId: new Map(),
    ambiguousDefinitionIds: new Set(),
  };

  // FUT price increments: [maxPrice (exclusive), increment]
  const FUT_PRICE_TIERS = [
    [1000, 50],
    [10000, 100],
    [50000, 250],
    [100000, 500],
    [500000, 1000],
    [Infinity, 5000],
  ];

  function getFutIncrement(price) {
    for (const [max, increment] of FUT_PRICE_TIERS) {
      if (price < max) return increment;
    }
    return 5000;
  }

  function roundToFutIncrement(price) {
    const increment = getFutIncrement(price);
    return Math.floor(price / increment) * increment;
  }

  function calculateStartingBid(buyNowPrice) {
    const increment = getFutIncrement(buyNowPrice);
    const bid = buyNowPrice - increment;
    return bid > 0 ? roundToFutIncrement(bid) : roundToFutIncrement(buyNowPrice);
  }

  function buildDefinitionId(value) {
    return value === null || value === undefined ? null : String(value);
  }

  function getItemDefinitionId(item) {
    const lookup = buildMarketLookup(item);
    return item?.definitionId ?? lookup?.definitionId ?? item?.assetId ?? null;
  }

  function getItemCandidateDefinitionIds(item) {
    return Array.from(
      new Set(
        [item?.definitionId, buildMarketLookup(item)?.definitionId, item?.assetId, item?.resourceId]
          .filter(value => value !== null && value !== undefined)
          .map(value => String(value))
      )
    );
  }

  function getItemDescription(item) {
    const parts = [item.itemType];
    if (item.rating) parts.push(String(item.rating));
    if (item.preferredPosition) parts.push(item.preferredPosition);
    if (item.name) parts.push(`- ${item.name}`);
    return parts.join(" ").trim();
  }

  function resetSellAllCardBindings() {
    for (const card of sellAllState.cardByItemId.values()) {
      if (card?.dataset?.r4fItemId) {
        delete card.dataset.r4fItemId;
      }
    }
    sellAllState.cardByItemId.clear();
    sellAllState.ambiguousDefinitionIds.clear();
  }

  function getVisibleUnassignedCards() {
    return Array.from(document.querySelectorAll("li.listFUTItem")).filter(card =>
      card.querySelector("[data-definition-id]")
    );
  }

  function bindVisibleUnassignedItems(items) {
    resetSellAllCardBindings();

    const cardsByDefinitionId = new Map();
    for (const card of getVisibleUnassignedCards()) {
      const definitionId = buildDefinitionId(card.querySelector("[data-definition-id]")?.dataset?.definitionId);
      if (!definitionId) continue;
      if (!cardsByDefinitionId.has(definitionId)) {
        cardsByDefinitionId.set(definitionId, []);
      }
      cardsByDefinitionId.get(definitionId).push(card);
    }

    const itemsByDefinitionId = new Map();
    for (const item of items) {
      const definitionId = buildDefinitionId(getItemDefinitionId(item));
      if (!definitionId) continue;
      if (!itemsByDefinitionId.has(definitionId)) {
        itemsByDefinitionId.set(definitionId, []);
      }
      itemsByDefinitionId.get(definitionId).push(item);
    }

    for (const [definitionId, definitionItems] of itemsByDefinitionId.entries()) {
      const cards = cardsByDefinitionId.get(definitionId) || [];

      // Only bind exact one-to-one groups so duplicate assetIds never remove the wrong card.
      if (cards.length !== definitionItems.length) {
        sellAllState.ambiguousDefinitionIds.add(definitionId);
        console.log("[R4F] Ambiguous card binding skipped", {
          definitionId,
          itemCount: definitionItems.length,
          cardCount: cards.length,
        });
        continue;
      }

      definitionItems.forEach((item, index) => {
        const card = cards[index];
        if (!card) return;
        card.dataset.r4fItemId = String(item.id);
        sellAllState.cardByItemId.set(item.id, card);
      });
    }

    console.log("[R4F] Bound visible unassigned items", {
      tracked: sellAllState.cardByItemId.size,
      ambiguousDefinitions: Array.from(sellAllState.ambiguousDefinitionIds),
    });
  }

  function getBoundCardForItem(itemId) {
    return sellAllState.cardByItemId.get(itemId) || null;
  }

  function getCardTargetsForItem(item) {
    const boundCard = getBoundCardForItem(item.id);
    if (boundCard) return [boundCard];

    const seen = new Set();
    const targets = [];
    for (const definitionId of getItemCandidateDefinitionIds(item)) {
      const matches = Array.from(
        document.querySelectorAll(`li.listFUTItem [data-definition-id="${definitionId}"]`)
      )
        .map(itemEl => itemEl.closest("li.listFUTItem"))
        .filter(Boolean)
        .filter(li => {
          if (seen.has(li)) return false;
          seen.add(li);
          return true;
        });
      targets.push(...matches);
    }

    return targets;
  }

  async function getUnassignedTradableItems() {
    const result = await storeApiGet("/purchased/items");
    const items = result.itemData || [];
    return items.filter(item => !item.untradeable);
  }

  async function listItemAtPrice(itemId, buyNowPrice) {
    await storeApiPut("/item", { itemData: [{ id: itemId, pile: "trade" }] });
    await sleep(500);
    const startingBid = calculateStartingBid(buyNowPrice);
    return storeApiPost("/auctionhouse", {
      itemData: { id: itemId },
      startingBid,
      buyNowPrice,
      duration: 3600,
    });
  }

  function clearSellPriceLabels() {
    document.querySelectorAll(".r4f-sell-price-label").forEach(el => el.remove());
  }

  function updateCardPriceLabel(item, priceState) {
    const targets = getCardTargetsForItem(item);
    targets.forEach(li => {
      let label = li.querySelector(".r4f-sell-price-label");
      if (!label) {
        label = document.createElement("span");
        label.className = "r4f-sell-price-label";
        li.appendChild(label);
      }

      label.className = "r4f-sell-price-label";
      if (priceState === "searching") {
        label.classList.add("r4f-searching");
        label.textContent = "Searching...";
      } else if (priceState === null || priceState === undefined) {
        label.classList.add("r4f-no-data");
        label.textContent = "No listings";
      } else if (priceState === "unsupported") {
        label.classList.add("r4f-no-data");
        label.textContent = "Price lookup unavailable";
      } else if (priceState === "error") {
        label.classList.add("r4f-error");
        label.textContent = "Price unavailable";
      } else if (typeof priceState === "object" && priceState !== null) {
        if (priceState.minBin) {
          label.textContent = priceState.autoListable
            ? `Min BIN: ${Number(priceState.minBin).toLocaleString()}`
            : `Price only: ${Number(priceState.minBin).toLocaleString()}`;
        } else {
          label.classList.add("r4f-no-data");
          label.textContent = priceState.reason === "UNSUPPORTED_ITEM_TYPE"
            ? "Price lookup unavailable"
            : "No listings";
        }
      } else {
        label.textContent = `Min BIN: ${Number(priceState).toLocaleString()}`;
      }
    });
  }

  async function fetchAllMinPrices(items) {
    const priceMap = {};
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      updateCardPriceLabel(item, "searching");
      try {
        const result = canLookupMarketPrice(item)
          ? await window.R4F.market.getMinPriceForItem(item)
          : {
              ok: false,
              itemId: item.id,
              itemType: item.itemType,
              autoListable: false,
              reason: "UNSUPPORTED_ITEM_TYPE",
              minBin: null,
            };
        priceMap[item.id] = result;
        updateCardPriceLabel(item, result);
      } catch (e) {
        console.error("[R4F] Price fetch failed for", getItemDefinitionId(item), e.message);
        priceMap[item.id] = {
          ok: false,
          itemId: item.id,
          itemType: item.itemType,
          autoListable: isAutoListableUnassignedItem(item),
          reason: "API_ERROR",
          message: e.message,
          minBin: null,
        };
        updateCardPriceLabel(item, "error");
      }
      if (i < items.length - 1) await sleep(SELL_DELAY_MS);
    }
    return priceMap;
  }

  function closeSellModal() {
    const overlay = document.getElementById("r4f-sell-modal-overlay");
    if (overlay) overlay.remove();
  }

  function closeRefreshFallbackPrompt() {
    const overlay = document.getElementById(SELL_REFRESH_MODAL_ID);
    if (overlay) overlay.remove();
  }

  async function refetchUnassignedSnapshot() {
    const result = await storeApiGet("/purchased/items");
    const items = result.itemData || [];
    return {
      items,
      itemIds: new Set(items.map(item => item.id)),
      tradableItems: items.filter(item => !item.untradeable),
    };
  }

  async function attemptEAUnassignedRefresh() {
    const view = sellAllState.lastUnassignedView;
    const storeService = typeof services !== "undefined" ? services.Store : null;
    const candidates = [
      ["view.refresh", view?.refresh],
      ["view.requestData", view?.requestData],
      ["view.loadData", view?.loadData],
      ["view.reload", view?.reload],
      ["view._controller.refresh", view?._controller?.refresh],
      ["view._controller.requestData", view?._controller?.requestData],
      ["view._controller.loadData", view?._controller?.loadData],
      ["services.Store.refresh", storeService?.refresh],
      ["services.Store.requestData", storeService?.requestData],
    ].filter(([, fn]) => typeof fn === "function");

    console.log("[R4F] Unassigned refresh candidates", candidates.map(([name]) => name));

    for (const [name, fn] of candidates) {
      try {
        await fn.call(
          name.startsWith("view._controller")
            ? view?._controller
            : name.startsWith("view.")
              ? view
              : storeService
        );
        await sleep(SELL_UI_REFRESH_DELAY_MS);
        return { ok: true, method: name };
      } catch (error) {
        console.warn("[R4F] Unassigned refresh candidate failed", name, error.message);
      }
    }

    return { ok: false, method: null };
  }

  function applyLocalUnassignedSync(listedItemIds, freshUnassignedIds) {
    const removedItemIds = [];
    const ambiguousItemIds = [];
    const stillPresentItemIds = [];

    for (const itemId of listedItemIds) {
      if (freshUnassignedIds.has(itemId)) {
        stillPresentItemIds.push(itemId);
        continue;
      }

      const card = getBoundCardForItem(itemId);
      if (!card) {
        ambiguousItemIds.push(itemId);
        continue;
      }

      if (card.isConnected) {
        card.remove();
      }
      removedItemIds.push(itemId);
      sellAllState.cardByItemId.delete(itemId);
    }

    console.log("[R4F] Local unassigned sync", {
      removedItemIds,
      ambiguousItemIds,
      stillPresentItemIds,
    });

    return { removedItemIds, ambiguousItemIds, stillPresentItemIds };
  }

  function verifyUnassignedDomSync(listedItemIds, freshUnassignedIds) {
    const stillVisibleItemIds = [];
    const unresolvedItemIds = [];
    const stillInSnapshotItemIds = [];

    for (const itemId of listedItemIds) {
      if (freshUnassignedIds.has(itemId)) {
        stillInSnapshotItemIds.push(itemId);
      }

      const card = getBoundCardForItem(itemId);
      if (!card) {
        unresolvedItemIds.push(itemId);
        continue;
      }

      if (card.isConnected) {
        stillVisibleItemIds.push(itemId);
      }
    }

    return {
      ok: stillVisibleItemIds.length === 0 && unresolvedItemIds.length === 0 && stillInSnapshotItemIds.length === 0,
      stillVisibleItemIds,
      unresolvedItemIds,
      stillInSnapshotItemIds,
    };
  }

  function showRefreshFallbackPrompt(context) {
    closeRefreshFallbackPrompt();

    const overlay = document.createElement("div");
    overlay.id = SELL_REFRESH_MODAL_ID;
    overlay.className = "r4f-overlay";

    const modal = document.createElement("div");
    modal.className = "r4f-modal";

    const header = document.createElement("div");
    header.className = "r4f-modal-header";
    header.innerHTML = `<h3 style="margin:0;color:#fff;font-size:16px;">Store View Needs Refresh</h3>`;

    const content = document.createElement("div");
    content.className = "r4f-modal-content";
    content.innerHTML =
      `<div class="r4f-modal-summary">` +
      `Items were listed successfully, but the EA unassigned view is still stale.<br><br>` +
      `Listed: <span>${context.listedCount}</span> &nbsp;|&nbsp; ` +
      `Still visible: <span>${context.stillVisibleCount}</span> &nbsp;|&nbsp; ` +
      `Unresolved bindings: <span>${context.unresolvedCount}</span>` +
      `</div>` +
      `<div style="padding:0 4px;color:#ccc;font-size:13px;">` +
      `Try <strong>Refresh Store View</strong> first. If EA still does not update the unassigned pile, use <strong>Reload Page</strong> as the final fallback.` +
      `</div>`;

    const footer = document.createElement("div");
    footer.className = "r4f-modal-footer";

    const refreshBtn = document.createElement("button");
    refreshBtn.className = "r4f-btn-confirm";
    refreshBtn.textContent = "Refresh Store View";
    refreshBtn.addEventListener("click", async () => {
      refreshBtn.disabled = true;
      try {
        const snapshot = await refetchUnassignedSnapshot();
        const refreshResult = await attemptEAUnassignedRefresh();
        const verification = verifyUnassignedDomSync(context.listedItemIds, snapshot.itemIds);
        if (verification.ok) {
          closeRefreshFallbackPrompt();
          showNotification("Store view refreshed.", UINotificationType.POSITIVE);
          return;
        }

        showNotification(
          refreshResult.ok
            ? "Store refresh attempted, but stale cards are still visible."
            : "No safe store refresh hook was available. Reload may still be required.",
          UINotificationType.NEGATIVE
        );
      } catch (error) {
        showNotification("Refresh attempt failed: " + error.message, UINotificationType.NEGATIVE);
      } finally {
        refreshBtn.disabled = false;
      }
    });

    const reloadBtn = document.createElement("button");
    reloadBtn.className = "r4f-btn-cancel";
    reloadBtn.textContent = "Reload Page";
    reloadBtn.addEventListener("click", () => window.location.reload());

    footer.appendChild(refreshBtn);
    footer.appendChild(reloadBtn);
    modal.appendChild(header);
    modal.appendChild(content);
    modal.appendChild(footer);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    overlay.addEventListener("click", e => {
      if (e.target === overlay) {
        closeRefreshFallbackPrompt();
      }
    });
  }

  async function refreshUnassignedAfterSell(result) {
    const { listedItemIds } = result;

    if (!listedItemIds.length) {
      return { ok: true, mode: "none" };
    }

    let snapshot;
    try {
      snapshot = await refetchUnassignedSnapshot();
    } catch (error) {
      console.error("[R4F] Failed to refetch unassigned snapshot:", error.message);
      showRefreshFallbackPrompt({
        listedCount: listedItemIds.length,
        stillVisibleCount: listedItemIds.length,
        unresolvedCount: listedItemIds.length,
        listedItemIds,
      });
      return { ok: false, mode: "snapshot_failed", error };
    }

    const refreshAttempt = await attemptEAUnassignedRefresh();
    if (refreshAttempt.ok) {
      const postRefreshVerification = verifyUnassignedDomSync(listedItemIds, snapshot.itemIds);
      if (postRefreshVerification.ok) {
        return { ok: true, mode: "ea_refresh", refreshAttempt, verification: postRefreshVerification };
      }
    }

    const localSyncResult = applyLocalUnassignedSync(listedItemIds, snapshot.itemIds);
    const finalVerification = verifyUnassignedDomSync(listedItemIds, snapshot.itemIds);

    if (finalVerification.ok) {
      return { ok: true, mode: "local_sync", refreshAttempt, localSyncResult, verification: finalVerification };
    }

    showRefreshFallbackPrompt({
      listedCount: listedItemIds.length,
      stillVisibleCount: finalVerification.stillVisibleItemIds.length,
      unresolvedCount: finalVerification.unresolvedItemIds.length,
      listedItemIds,
    });

    return {
      ok: false,
      mode: "fallback_prompt",
      refreshAttempt,
      localSyncResult,
      verification: finalVerification,
    };
  }

  async function executeSellAll(items, priceMap) {
    closeSellModal();
    let listed = 0, skipped = 0, failed = 0;
    const listedItemIds = [];
    const skippedItemIds = [];
    const failedItemIds = [];

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const priceResult = priceMap[item.id];
      const binPrice = priceResult?.minBin ?? null;
      if (!priceResult?.autoListable || !binPrice) {
        skipped++;
        skippedItemIds.push(item.id);
        continue;
      }
      try {
        await listItemAtPrice(item.id, binPrice);
        listed++;
        listedItemIds.push(item.id);
        console.log(`[R4F] Listed item ${item.id} (def ${item.definitionId}) for ${binPrice}`);
      } catch (e) {
        console.error(`[R4F] Failed to list item ${item.id}:`, e.message);
        failed++;
        failedItemIds.push(item.id);
      }
      if (i < items.length - 1) await sleep(SELL_DELAY_MS);
    }

    clearSellPriceLabels();
    const refreshResult = await refreshUnassignedAfterSell({
      listedItemIds,
      skippedItemIds,
      failedItemIds,
    });

    const pricedOnly = skippedItemIds.filter(itemId => priceMap[itemId]?.minBin && !priceMap[itemId]?.autoListable).length;
    const noData = skipped - pricedOnly;
    const msg = `Sell All done: ${listed} listed, ${pricedOnly} priced-only, ${noData} skipped, ${failed} failed`;
    showNotification(msg, listed > 0 ? UINotificationType.POSITIVE : UINotificationType.NEGATIVE);
    if (!refreshResult.ok && listedItemIds.length > 0) {
      showNotification("Items were listed, but the unassigned view may need refresh.", UINotificationType.NEGATIVE);
    }
    console.log("[R4F]", msg);
    console.log("[R4F] Sell refresh result", refreshResult);
  }

  function showSellConfirmationModal(items, priceMap) {
    closeSellModal();

    const autoListable = items.filter(item => {
      const result = priceMap[item.id];
      return Boolean(result?.autoListable && result?.minBin);
    });
    const pricedOnly = items.filter(item => {
      const result = priceMap[item.id];
      return Boolean(!result?.autoListable && result?.minBin);
    });
    const noPrice = items.filter(item => {
      const result = priceMap[item.id];
      return !result?.minBin;
    });
    const totalCoins = autoListable.reduce((sum, item) => sum + (priceMap[item.id]?.minBin || 0), 0);

    const overlay = document.createElement("div");
    overlay.id = "r4f-sell-modal-overlay";
    overlay.className = "r4f-overlay";

    const modal = document.createElement("div");
    modal.className = "r4f-modal";

    const header = document.createElement("div");
    header.className = "r4f-modal-header";
    header.innerHTML = `<h3 style="margin:0;color:#fff;font-size:16px;">Confirm: Sell All Unassigned</h3>`;

    const content = document.createElement("div");
    content.className = "r4f-modal-content";

    const summary = document.createElement("div");
    summary.className = "r4f-modal-summary";
    summary.innerHTML =
      `<span>${autoListable.length}</span> player(s) will be listed &nbsp;|&nbsp; ` +
      `<span>${pricedOnly.length}</span> priced only &nbsp;|&nbsp; ` +
      `<span>${noPrice.length}</span> skipped (no reliable market data) &nbsp;|&nbsp; ` +
      `Est. return: <span>${totalCoins.toLocaleString()}</span> coins`;
    content.appendChild(summary);

    autoListable.forEach(item => {
      const row = document.createElement("div");
      row.className = "r4f-modal-item-row";
      const price = priceMap[item.id].minBin;
      const startBid = calculateStartingBid(price);
      row.innerHTML =
        `<span class="r4f-modal-item-name">${getItemDescription(item)} (id:${item.id})</span>` +
        `<span class="r4f-modal-item-price">Start: ${startBid.toLocaleString()} &nbsp; BIN: ${price.toLocaleString()}</span>`;
      content.appendChild(row);
    });

    if (pricedOnly.length > 0) {
      const pricedHeader = document.createElement("div");
      pricedHeader.style.cssText = "padding:8px 4px 4px;font-size:12px;color:#888;border-top:1px solid #2a2a2a;margin-top:6px;";
      pricedHeader.textContent = "Priced only (not auto-listed):";
      content.appendChild(pricedHeader);
      pricedOnly.forEach(item => {
        const row = document.createElement("div");
        row.className = "r4f-modal-item-row";
        const price = priceMap[item.id].minBin;
        row.innerHTML =
          `<span class="r4f-modal-item-name">${getItemDescription(item)} (id:${item.id})</span>` +
          `<span class="r4f-modal-item-skip">Price only: ${price.toLocaleString()}</span>`;
        content.appendChild(row);
      });
    }

    if (noPrice.length > 0) {
      const skipHeader = document.createElement("div");
      skipHeader.style.cssText = "padding:8px 4px 4px;font-size:12px;color:#888;border-top:1px solid #2a2a2a;margin-top:6px;";
      skipHeader.textContent = "Skipped (no reliable market data):";
      content.appendChild(skipHeader);
      noPrice.forEach(item => {
        const row = document.createElement("div");
        row.className = "r4f-modal-item-row";
        const reason = priceMap[item.id]?.reason === "UNSUPPORTED_ITEM_TYPE"
          ? "Price lookup unavailable"
          : "No listings found";
        row.innerHTML =
          `<span class="r4f-modal-item-name">${getItemDescription(item)}</span>` +
          `<span class="r4f-modal-item-skip">${reason}</span>`;
        content.appendChild(row);
      });
    }

    const footer = document.createElement("div");
    footer.className = "r4f-modal-footer";

    const confirmBtn = document.createElement("button");
    confirmBtn.className = "r4f-btn-confirm";
    confirmBtn.textContent = `Confirm Sell All (${autoListable.length})`;
    confirmBtn.disabled = autoListable.length === 0;
    confirmBtn.addEventListener("click", () => executeSellAll(items, priceMap));

    const cancelBtn = document.createElement("button");
    cancelBtn.className = "r4f-btn-cancel";
    cancelBtn.textContent = "Cancel";
    cancelBtn.addEventListener("click", () => {
      closeSellModal();
      clearSellPriceLabels();
    });

    footer.appendChild(confirmBtn);
    footer.appendChild(cancelBtn);
    modal.appendChild(header);
    modal.appendChild(content);
    modal.appendChild(footer);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    overlay.addEventListener("click", e => {
      if (e.target === overlay) {
        closeSellModal();
        clearSellPriceLabels();
      }
    });
  }

  async function onSellAllClicked() {
    if (!runUserscriptPreflight({ requireSession: true })) return;
    showNotification("Fetching unassigned tradable items...", UINotificationType.POSITIVE);
    let items;
    try {
      items = await getUnassignedTradableItems();
    } catch (e) {
      showNotification("Failed to load unassigned items: " + e.message, UINotificationType.NEGATIVE);
      return;
    }

    if (items.length === 0) {
      showNotification("No tradable unassigned items found.", UINotificationType.NEGATIVE);
      return;
    }

    bindVisibleUnassignedItems(items);
    showNotification(`Found ${items.length} tradable item(s). Searching market prices...`, UINotificationType.POSITIVE);
    const priceMap = await fetchAllMinPrices(items);
    showSellConfirmationModal(items, priceMap);
  }

  function injectSellAllButton(containerEl) {
    if (!containerEl || document.getElementById(SELL_ALL_BUTTON_ID)) return;
    containerEl._r4fSellAllInjected = true;

    const btn = document.createElement("button");
    btn.id = SELL_ALL_BUTTON_ID;
    btn.className = "r4f-floating-btn";
    btn.textContent = "Sell All (Min Market Price)";
    btn.style.top = "90px";
    btn.addEventListener("click", onSellAllClicked);
    document.body.appendChild(btn);
    console.log("[R4F] Sell All button injected");
  }

  function initSellAllButton() {
    if (typeof UTUnassignedItemsPileView !== "undefined") {
      const OriginalRender = UTUnassignedItemsPileView.prototype.render;
      UTUnassignedItemsPileView.prototype.render = function (...args) {
        sellAllState.lastUnassignedView = this;
        const result = OriginalRender.apply(this, args);
        injectSellAllButton(this.__root || document.body);
        return result;
      };
      console.log("[R4F] UTUnassignedItemsPileView override applied");
    } else {
      // Fallback: MutationObserver watching for unassigned item cards
      let injected = false;
      const observer = new MutationObserver(() => {
        if (injected) return;
        const items = document.querySelectorAll("li.listFUTItem");
        if (items.length > 0) {
          injected = true;
          observer.disconnect();
          injectSellAllButton(document.body);
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
      console.log("[R4F] MutationObserver watching for unassigned items view");
    }
  }

  // Expose for console testing
  window.R4F.sellAll = {
    getUnassignedTradableItems,
    fetchAllMinPrices,
    listItemAtPrice,
    bindVisibleUnassignedItems,
    refetchUnassignedSnapshot,
    attemptEAUnassignedRefresh,
    refreshUnassignedAfterSell,
    onSellAllClicked,
    dryRun: async () => {
      const items = await getUnassignedTradableItems();
      console.log(`[R4F] DryRun: ${items.length} tradable items found`);
      bindVisibleUnassignedItems(items);
      const priceMap = await fetchAllMinPrices(items);
      console.log("[R4F] DryRun: price map:", priceMap);
      showSellConfirmationModal(items, priceMap);
      return { items, priceMap };
    },
  };

  console.log("[R4F] Sell All available at window.R4F.sellAll");
  console.log("[R4F] Test: await window.R4F.sellAll.dryRun()");

  // =====================================================
  // Pack Opening Automation
  // =====================================================

  const DELAY_MIN_MS = 1000;
  const DELAY_MAX_MS = 1500;

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /**
   * Categorize an item based on rules
   * @returns {object} { destination: "club"|"trade"|"storage"|"stop", reason?: string }
   */
  function categorizeItem(item, isDuplicate) {
    const { itemType, untradeable } = item;

    if (itemType === "player") {
      if (!isDuplicate) {
        return { destination: "club" };
      } else if (untradeable) {
        return { destination: "storage" }; // Untradeable duplicate → SBC Storage
      } else {
        return { destination: "trade" }; // Tradeable duplicate → Transfer List
      }
    } else if (itemType === "manager") {
      if (!isDuplicate) {
        return { destination: "club" };
      } else {
        return { destination: "stop", reason: "Duplicate manager" };
      }
    } else {
      // Other items (balls, kits, stadiums, badges, etc.)
      if (!isDuplicate) {
        return { destination: "club" };
      } else {
        return { destination: "stop", reason: `Duplicate ${itemType}` };
      }
    }
  }

  /**
   * Process all items from an opened pack using BATCHED API calls
   * @returns {object} { processed: number, stopped: boolean, reason: string }
   */
  async function processPackItems(packResult) {
    const items = packResult.itemList || [];
    const duplicateIds = new Set((packResult.duplicateItemIdList || []).map(d => d.itemId));

    // Categorize all items first
    const toClub = [];
    const toTrade = [];
    const toStorage = [];
    let stopReason = null;

    for (const item of items) {
      const isDuplicate = duplicateIds.has(item.id);
      const { destination, reason } = categorizeItem(item, isDuplicate);
      const itemDesc = `${item.itemType} (${item.rating || '?'} ${item.preferredPosition || item.itemType})`;

      if (destination === "stop") {
        console.error(`  [STOP] ${reason}: ${itemDesc}`);
        stopReason = reason;
        break; // Stop categorizing, we'll process what we have so far
      } else if (destination === "club") {
        toClub.push({ id: item.id, pile: "club" });
        console.log(`  [→ Club] ${itemDesc}`);
      } else if (destination === "trade") {
        toTrade.push({ id: item.id, pile: "trade" });
        console.log(`  [→ Trade] ${itemDesc} (tradeable duplicate)`);
      } else if (destination === "storage") {
        toStorage.push({ id: item.id, pile: "storage" });
        console.log(`  [→ Storage] ${itemDesc} (untradeable duplicate)`);
      }
    }

    // Execute batched API calls
    let processed = 0;

    try {
      // Send all club items in one request
      if (toClub.length > 0) {
        console.log(`  Sending ${toClub.length} items to club...`);
        await storeApiPut("/item", { itemData: toClub });
        processed += toClub.length;
      }

      // Send all trade items in one request
      if (toTrade.length > 0) {
        console.log(`  Sending ${toTrade.length} items to transfer list...`);
        await storeApiPut("/item", { itemData: toTrade });
        processed += toTrade.length;
      }

      // Send all storage items in one request
      if (toStorage.length > 0) {
        console.log(`  Sending ${toStorage.length} items to SBC storage...`);
        await storeApiPut("/item", { itemData: toStorage });
        processed += toStorage.length;
      }

    } catch (error) {
      console.error(`  [ERROR] Batch operation failed:`, error.message);
      return { processed, stopped: true, reason: `API error: ${error.message}` };
    }

    if (stopReason) {
      return { processed, stopped: true, reason: stopReason };
    }

    return { processed, stopped: false };
  }

  /**
   * Main pack opening automation
   * @param {object} options
   * @param {number} options.packId - Pack ID to open (105 = Bronze, 205 = Silver)
   * @param {number} options.count - Number of packs to open (1-99, default 99 = all)
   * @param {boolean} options.dryRun - If true, only list packs without opening
   */
  async function openPacksAutomated(options = {}) {
    if (!runUserscriptPreflight({ requireSession: true })) {
      return { opened: 0, processed: 0, stopped: true, stopReason: startupState.reason };
    }

    const { packId, count = 99, dryRun = false } = options;

    console.log("═══════════════════════════════════════════════════════════");
    console.log("  Pack Opening Automation");
    console.log("═══════════════════════════════════════════════════════════");
    console.log(`  Pack ID: ${packId || 'auto (first available)'}`);
    console.log(`  Max packs: ${count}`);
    console.log(`  Delay: ${DELAY_MIN_MS}-${DELAY_MAX_MS}ms between packs`);
    console.log(`  Dry run: ${dryRun}`);
    console.log("═══════════════════════════════════════════════════════════");

    // Get available packs
    console.log("\n[1/3] Fetching available packs...");
    const storeResponse = await storeApiGet("/store/purchaseGroup/all?ppInfo=true&categoryInfo=true");
    const ownedPacks = storeResponse.purchase.filter(
      p => p.displayGroup?.value === "mypacks" && p.unopened === true && p.type === "cardpack"
    );

    if (ownedPacks.length === 0) {
      console.log("No packs available to open!");
      return { opened: 0, processed: 0, stopped: false };
    }

    // Filter by packId if specified
    let packsToOpen = packId 
      ? ownedPacks.filter(p => p.id === packId)
      : ownedPacks;

    // Limit count
    packsToOpen = packsToOpen.slice(0, count);

    // Group and display
    const packSummary = {};
    for (const pack of packsToOpen) {
      if (!packSummary[pack.id]) {
        const info = pack.packContentInfo || {};
        packSummary[pack.id] = { packId: pack.id, count: 0, items: info.itemQuantity || '?' };
      }
      packSummary[pack.id].count++;
    }
    console.log("\nPacks to open:");
    console.table(Object.values(packSummary));
    console.log(`Total: ${packsToOpen.length} packs\n`);

    if (dryRun) {
      console.log("[DRY RUN] Stopping here. Set dryRun: false to actually open packs.");
      return { opened: 0, processed: 0, stopped: false };
    }

    // Open packs
    console.log("[2/3] Opening packs...\n");
    let totalOpened = 0;
    let totalProcessed = 0;
    let stopped = false;
    let stopReason = "";

    for (let i = 0; i < packsToOpen.length; i++) {
      const pack = packsToOpen[i];
      console.log(`\n━━━ Pack ${i + 1}/${packsToOpen.length} (ID: ${pack.id}) ━━━`);

      try {
        // Open the pack
        const packResult = await storeApiPost("/purchased/items", {
          packId: pack.id,
          untradeable: true,
          usePreOrder: true,
        });

        totalOpened++;
        console.log(`Received ${packResult.numberItems || packResult.itemList?.length || 0} items`);

        // Process items
        const processResult = await processPackItems(packResult);
        totalProcessed += processResult.processed;

        if (processResult.stopped) {
          stopped = true;
          stopReason = processResult.reason;
          console.error(`\n⚠️ STOPPING: ${stopReason}`);
          break;
        }

        // Wait before next pack
        if (i < packsToOpen.length - 1) {
          const delayMs = randomBetween(DELAY_MIN_MS, DELAY_MAX_MS);
          console.log(`\n⏳ Waiting ${delayMs}ms before next pack...`);
          await sleep(delayMs);
        }

      } catch (error) {
        console.error(`\n❌ ERROR opening pack: ${error.message}`);
        stopped = true;
        stopReason = error.message;
        break;
      }
    }

    // Summary
    console.log("\n═══════════════════════════════════════════════════════════");
    console.log("  SUMMARY");
    console.log("═══════════════════════════════════════════════════════════");
    console.log(`  Packs opened: ${totalOpened}/${packsToOpen.length}`);
    console.log(`  Items processed: ${totalProcessed}`);
    console.log(`  Stopped early: ${stopped ? `Yes (${stopReason})` : 'No'}`);
    console.log("═══════════════════════════════════════════════════════════");

    return { opened: totalOpened, processed: totalProcessed, stopped, stopReason };
  }

  // Add to window.storeApi
  window.storeApi.openPacksAutomated = openPacksAutomated;

  // Convenience shortcuts
  window.storeApi.openAllBronze = (count = 99) => openPacksAutomated({ packId: 105, count });
  window.storeApi.openAllSilver = (count = 99) => openPacksAutomated({ packId: 205, count });
  window.storeApi.openAll = (count = 99) => openPacksAutomated({ count });
  window.storeApi.previewPacks = () => openPacksAutomated({ dryRun: true });

  console.log("[R4F] Pack automation: openAll(), openAllBronze(), openAllSilver(), previewPacks()");

})();
