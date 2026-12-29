// 《李总，按您说的办了》粗黑线内嵌 SVG 漫画道具与怨气贴纸库（零白边、无限清晰）
(function (root) {
  'use strict';

  const PROPS = {
    elevator: `<svg viewBox="0 0 120 76" class="comic-prop-svg"><rect x="14" y="6" width="92" height="64" rx="6" fill="#D8E2DC" stroke="#1F1A17" stroke-width="3.5"/><line x1="60" y1="6" x2="60" y2="70" stroke="#1F1A17" stroke-width="3.5"/><rect x="48" y="10" width="24" height="10" rx="3" fill="#1F1A17"/><circle cx="60" cy="15" r="3" fill="#E03E2D"/><line x1="60" y1="42" x2="104" y2="56" stroke="#8C5A2B" stroke-width="5" stroke-linecap="round"/><path d="M52 38 Q62 32 68 42 Q64 52 50 48 Z" fill="#F4B400" stroke="#1F1A17" stroke-width="2.5"/></svg>`,
    contractSpy: `<svg viewBox="0 0 120 76" class="comic-prop-svg"><rect x="12" y="12" width="54" height="54" rx="4" fill="#FFFDF7" stroke="#1F1A17" stroke-width="3.5"/><line x1="22" y1="26" x2="54" y2="26" stroke="#1F1A17" stroke-width="3"/><line x1="22" y1="38" x2="50" y2="38" stroke="#1F1A17" stroke-width="3"/><circle cx="52" cy="52" r="8" fill="none" stroke="#E03E2D" stroke-width="3"/><rect x="76" y="16" width="32" height="48" rx="6" fill="#2A6F97" stroke="#1F1A17" stroke-width="3.5"/><rect x="81" y="22" width="22" height="32" rx="2" fill="#FFF6E0"/><circle cx="92" cy="38" r="5" fill="#E03E2D"/><path d="M68 28 Q72 24 72 34 M63 23 Q69 17 69 37" fill="none" stroke="#E03E2D" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    threshold: `<svg viewBox="0 0 120 76" class="comic-prop-svg"><rect x="24" y="8" width="72" height="62" rx="4" fill="#FFFDF7" stroke="#1F1A17" stroke-width="3.5"/><rect x="24" y="34" width="72" height="36" fill="#B8B2A6" stroke="#1F1A17" stroke-width="3.5"/><line x1="24" y1="46" x2="96" y2="46" stroke="#1F1A17" stroke-width="2"/><line x1="24" y1="58" x2="96" y2="58" stroke="#1F1A17" stroke-width="2"/><line x1="48" y1="34" x2="48" y2="46" stroke="#1F1A17" stroke-width="2"/><line x1="72" y1="46" x2="72" y2="58" stroke="#1F1A17" stroke-width="2"/><rect x="6" y="18" width="12" height="52" rx="3" fill="#F4B400" stroke="#1F1A17" stroke-width="2.5"/><line x1="6" y1="28" x2="14" y2="28" stroke="#1F1A17" stroke-width="2"/><line x1="6" y1="40" x2="14" y2="40" stroke="#1F1A17" stroke-width="2"/><line x1="6" y1="52" x2="14" y2="52" stroke="#1F1A17" stroke-width="2"/></svg>`,
    printer: `<svg viewBox="0 0 120 76" class="comic-prop-svg"><path d="M40 16 Q46 6 54 12 Q62 4 70 14" fill="none" stroke="#888" stroke-width="3" stroke-linecap="round"/><rect x="22" y="28" width="76" height="36" rx="6" fill="#EAE4D3" stroke="#1F1A17" stroke-width="3.5"/><rect x="34" y="18" width="52" height="14" fill="#FFFDF7" stroke="#1F1A17" stroke-width="3"/><path d="M36 56 L84 56 L78 72 L30 72 Z" fill="#FFFDF7" stroke="#1F1A17" stroke-width="3"/><circle cx="84" cy="40" r="4.5" fill="#E03E2D"/></svg>`,
    billMop: `<svg viewBox="0 0 120 76" class="comic-prop-svg"><rect x="18" y="10" width="48" height="58" rx="4" fill="#FFFDF7" stroke="#1F1A17" stroke-width="3.5"/><line x1="28" y1="24" x2="56" y2="24" stroke="#E03E2D" stroke-width="3.5"/><line x1="28" y1="36" x2="54" y2="36" stroke="#1F1A17" stroke-width="2.5"/><line x1="28" y1="48" x2="48" y2="48" stroke="#1F1A17" stroke-width="2.5"/><line x1="88" y1="8" x2="88" y2="58" stroke="#8C5A2B" stroke-width="5" stroke-linecap="round"/><path d="M72 56 Q88 46 104 56 L108 68 Q88 72 68 68 Z" fill="#F4B400" stroke="#1F1A17" stroke-width="3"/></svg>`,
    micGun: `<svg viewBox="0 0 120 76" class="comic-prop-svg"><path d="M20 24 L62 24 L62 42 L44 42 L40 66 L26 66 L30 42 L20 42 Z" fill="#5DB7DE" stroke="#1F1A17" stroke-width="3.5" stroke-linejoin="round"/><circle cx="14" cy="33" r="8" fill="#1F1A17"/><rect x="82" y="14" width="18" height="28" rx="9" fill="#3D3835" stroke="#1F1A17" stroke-width="3"/><path d="M76 34 Q91 52 106 34" fill="none" stroke="#1F1A17" stroke-width="3"/><line x1="91" y1="44" x2="91" y2="66" stroke="#1F1A17" stroke-width="3.5"/><line x1="78" y1="66" x2="104" y2="66" stroke="#1F1A17" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    carpetDoor: `<svg viewBox="0 0 120 76" class="comic-prop-svg"><rect x="34" y="6" width="52" height="44" rx="4" fill="#FFFDF7" stroke="#1F1A17" stroke-width="3.5"/><circle cx="76" cy="28" r="3.5" fill="#F4B400" stroke="#1F1A17" stroke-width="2"/><polygon points="36,50 84,50 104,72 16,72" fill="#E03E2D" stroke="#1F1A17" stroke-width="3.5"/><line x1="42" y1="54" x2="26" y2="70" stroke="#F4B400" stroke-width="2.5"/><line x1="78" y1="54" x2="94" y2="70" stroke="#F4B400" stroke-width="2.5"/></svg>`,
    marriageToner: `<svg viewBox="0 0 120 76" class="comic-prop-svg"><rect x="14" y="10" width="52" height="58" rx="4" fill="#E03E2D" stroke="#1F1A17" stroke-width="3.5"/><rect x="22" y="18" width="36" height="42" fill="none" stroke="#F4B400" stroke-width="2.5"/><path d="M40 32 C34 24 24 32 40 46 C56 32 46 24 40 32 Z" fill="#F4B400"/><rect x="74" y="34" width="36" height="22" rx="10" fill="#2B2624" stroke="#1F1A17" stroke-width="3.5"/><circle cx="84" cy="45" r="4" fill="#5DB7DE"/></svg>`,
    pieReceipt: `<svg viewBox="0 0 120 76" class="comic-prop-svg"><path d="M24 8 L96 8 L96 68 L88 62 L80 68 L72 62 L64 68 L56 62 L48 68 L40 62 L32 68 L24 62 Z" fill="#FFFDF7" stroke="#1F1A17" stroke-width="3.5"/><circle cx="60" cy="34" r="16" fill="#F4B400" stroke="#1F1A17" stroke-width="3"/><circle cx="54" cy="30" r="2.5" fill="#8C5A2B"/><circle cx="66" cy="32" r="2.5" fill="#8C5A2B"/><circle cx="60" cy="40" r="2.5" fill="#8C5A2B"/></svg>`,
    ipoBell: `<svg viewBox="0 0 120 76" class="comic-prop-svg"><path d="M36 52 C36 22 84 22 84 52 Z" fill="#F4B400" stroke="#1F1A17" stroke-width="3.5"/><rect x="28" y="52" width="64" height="10" rx="4" fill="#8C5A2B" stroke="#1F1A17" stroke-width="3.5"/><circle cx="60" cy="18" r="6" fill="#F4B400" stroke="#1F1A17" stroke-width="3"/><path d="M20 26 L28 30 M18 38 L26 38 M100 26 L92 30 M102 38 L94 38" stroke="#E03E2D" stroke-width="3" stroke-linecap="round"/></svg>`,
    blackCard: `<svg viewBox="0 0 120 76" class="comic-prop-svg"><rect x="18" y="14" width="84" height="50" rx="8" fill="#1F1A17" stroke="#F4B400" stroke-width="3.5"/><rect x="30" y="28" width="16" height="12" rx="2" fill="#F4B400"/><line x1="30" y1="50" x2="78" y2="50" stroke="#F4B400" stroke-width="3" stroke-linecap="round"/><polygon points="88,20 91,27 98,30 91,33 88,40 85,33 78,30 85,27" fill="#F4B400"/></svg>`,
    blenders: `<svg viewBox="0 0 120 76" class="comic-prop-svg"><g stroke="#1F1A17" stroke-width="3"><rect x="14" y="42" width="26" height="24" rx="4" fill="#E03E2D"/><polygon points="17,16 37,16 35,42 19,42" fill="#DDF3FF"/><rect x="47" y="42" width="26" height="24" rx="4" fill="#2A6F97"/><polygon points="50,16 70,16 68,42 52,42" fill="#DDF3FF"/><rect x="80" y="42" width="26" height="24" rx="4" fill="#F4B400"/><polygon points="83,16 103,16 101,42 85,42" fill="#DDF3FF"/></g></svg>`,
    dramaSet: `<svg viewBox="0 0 120 76" class="comic-prop-svg"><rect x="24" y="24" width="72" height="42" rx="4" fill="#1F1A17" stroke="#1F1A17" stroke-width="3"/><polygon points="24,24 96,12 99,22 27,34" fill="#FFFDF7" stroke="#1F1A17" stroke-width="3"/><line x1="40" y1="21" x2="46" y2="30" stroke="#1F1A17" stroke-width="4"/><line x1="60" y1="18" x2="66" y2="27" stroke="#1F1A17" stroke-width="4"/><line x1="80" y1="14" x2="86" y2="23" stroke="#1F1A17" stroke-width="4"/><circle cx="60" cy="48" r="9" fill="#E03E2D"/></svg>`
  };

  function getMoodSticker(empId, mood) {
    if (!mood || mood <= 0) return '';
    if (empId === 'li2') {
      if (mood === 1) return `<span class="mood-badge mood-1" title="额头贴膏药">🩹 怨气1</span>`;
      if (mood === 2) return `<span class="mood-badge mood-2" title="双肩膏药">🩹🩹 怨气2</span>`;
      return `<span class="mood-badge mood-3" title="掏出价目表">💸 价目表!</span>`;
    }
    if (empId === 'li3') {
      if (mood === 1) return `<span class="mood-badge mood-1" title="摘耳机">🎧 怨气1</span>`;
      if (mood === 2) return `<span class="mood-badge mood-2" title="录像中">🔴 REC</span>`;
      return `<span class="mood-badge mood-3" title="举场记板">🎬 开拍!</span>`;
    }
    if (mood === 1) return `<span class="mood-badge mood-1" title="记小本本">📓 记账中</span>`;
    if (mood === 2) return `<span class="mood-badge mood-2" title="复印原话">📄 原件!</span>`;
    return `<span class="mood-badge mood-3" title="一车文件">🗂️ 重签!</span>`;
  }

  function getBellSvg(disabled) {
    return `<svg viewBox="0 0 64 64" class="bell-svg ${disabled ? 'is-off' : ''}">
      <rect x="26" y="8" width="12" height="7" rx="3" fill="${disabled ? '#9B958C' : '#F4B400'}" stroke="#1F1A17" stroke-width="3.5"/>
      <path d="M12 44 C12 20 52 20 52 44 Z" fill="${disabled ? '#C7C1B8' : '#F9C74F'}" stroke="#1F1A17" stroke-width="3.5"/>
      <path d="M22 28 Q26 22 33 23" fill="none" stroke="#FFFDF7" stroke-width="3" stroke-linecap="round"/>
      <rect x="8" y="44" width="48" height="10" rx="4" fill="${disabled ? '#7D776F' : '#8C5A2B'}" stroke="#1F1A17" stroke-width="3.5"/>
    </svg>`;
  }

  root.SVG_ASSETS = {
    getProp(key) {
      return PROPS[key] || PROPS.pieReceipt;
    },
    getMoodSticker,
    getBellSvg
  };
})(typeof window !== 'undefined' ? window : globalThis);
