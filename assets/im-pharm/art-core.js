/*
  IM Pharmacology Atlas: SVG art core
  ===================================
  window.IMPHARM_ART[scene]() -> { vb, title, desc, svg, hooks }
  Conventions (same as the GI pharmacology atlas):
    <g class="pa-s" data-s="id">   a clickable structure (window.IMPHARM.structures[id]); keyboard focus is added by the engine
    data-p="a b"                   parts that light up when a drug class lists them in `hl`
    hooks                          where a drug badge sits: { hookName: [badgeX, badgeY, targetX, targetY] }
  Every colour comes from a CSS custom property (assets/im-pharm/im-pharm-atlas.css), so light/dark themes are automatic.
  Original artwork; schematic, not to scale.
*/
(function () {
  'use strict';
  var H = {};
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  /* multi-line text: '\n' starts a new line */
  H.t = function (x, y, s, cls, anchor) {
    var lines = String(s).split('\n'), out = '';
    for (var i = 0; i < lines.length; i++) out += '<tspan x="' + x + '" dy="' + (i ? '1.15em' : '0') + '">' + lines[i] + '</tspan>';
    return '<text x="' + x + '" y="' + y + '" class="' + (cls || 'pa-t') + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + out + '</text>';
  };
  H.arr = function (d, cls) { return '<path class="pa-arr ' + (cls || '') + '" d="' + d + '" marker-end="url(#ipa-mk-arr)"/>'; };
  H.inh = function (d, cls) { return '<path class="pa-arr inh ' + (cls || '') + '" d="' + d + '" marker-end="url(#ipa-mk-bar)"/>'; };
  H.s = function (id, inner, label) { return '<g class="pa-s" data-s="' + id + '" aria-label="' + esc(label || id) + '">' + inner + '</g>'; };
  H.p = function (parts, inner, extra) { return '<g data-p="' + parts + '"' + (extra || '') + '>' + inner + '</g>'; };
  /* membrane transporter / receptor glyph: rounded capsule with a short label under (or above) it */
  H.rec = function (x, y, label, cls, above) {
    return '<g class="pa-rec ' + (cls || '') + '"><rect x="' + (x - 8) + '" y="' + (y - 15) + '" width="16" height="30" rx="7"/>' +
      (label ? H.t(x, above ? y - 21 : y + 29, label, 'pa-rec-t', 'middle') : '') + '</g>';
  };
  /* enzyme / factor node */
  H.node = function (x, y, r, label, cls) { return '<g class="pa-node ' + (cls || '') + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>' + H.t(x, y + 4.5, label, 'pa-node-t', 'middle') + '</g>'; };
  H.pill = function (x, y, w, label, cls) { return '<g class="pa-pill ' + (cls || '') + '"><rect x="' + (x - w / 2) + '" y="' + (y - 13) + '" width="' + w + '" height="26" rx="13"/>' + H.t(x, y + 4.5, label, 'pa-pill-t', 'middle') + '</g>'; };
  H.box = function (x, y, w, h, cls, rx) { return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 10 : rx) + '"/>'; };
  H.ion = function (x, y, txt, cls) { return '<g class="pa-ion ' + (cls || '') + '"><circle cx="' + x + '" cy="' + y + '" r="10"/>' + H.t(x, y + 4, txt, 'pa-ion-t', 'middle') + '</g>'; };
  H.esc = esc;

  var ART = window.IMPHARM_ART = window.IMPHARM_ART || {};
  ART._h = H;

  /* ===================================================================== whole body (explorer) */
  ART.body = function () {
    var t = H.t, s = H.s, o = '';
    o += '<path class="pa-body" d="M200,22 C236,22 252,48 250,78 C248,100 236,114 226,120 L226,132 C270,140 300,156 304,200 L316,330 C318,352 300,356 296,336 L282,232 L280,300 C282,360 276,420 270,520 L240,520 L228,380 L212,380 L200,520 L170,520 L164,420 C160,360 158,300 160,232 L146,336 C142,356 124,352 126,330 L138,200 C142,156 172,140 214,132 L214,120 C204,114 192,100 190,78 C188,48 204,22 200,22 Z" transform="translate(-20,0)"/>';
    o += s('brain', '<ellipse class="o-brain" cx="200" cy="62" rx="30" ry="24"/><path class="o-brain-ln" d="M184,52 C192,46 204,46 212,54 M182,66 C194,72 206,70 216,64"/>', 'Brain and sympathetic outflow');
    o += s('lungs', '<path class="o-lung" d="M150,160 C134,190 132,236 140,262 C156,270 176,262 182,240 L182,170 C176,156 160,152 150,160 Z"/><path class="o-lung" d="M250,160 C266,190 268,236 260,262 C244,270 224,262 218,240 L218,170 C224,156 240,152 250,160 Z"/>', 'Lungs');
    o += s('heart', '<path class="o-heart" d="M200,186 C188,172 166,178 168,198 C170,218 194,236 206,248 C220,232 238,214 234,196 C230,178 210,174 200,186 Z"/>', 'Heart');
    o += s('liver', '<path class="o-liv" d="M146,276 C168,262 216,262 244,270 C250,286 238,300 214,306 C186,312 158,306 148,296 Z"/>', 'Liver');
    o += s('adrenal', '<path class="o-adr" d="M160,312 l10,-10 l10,10 z M220,312 l10,-10 l10,10 z"/>', 'Adrenal glands');
    o += s('kidney', '<path class="o-kid" d="M162,316 C150,320 148,350 160,358 C172,362 178,350 172,340 C168,332 176,320 162,316 Z"/><path class="o-kid" d="M238,316 C250,320 252,350 240,358 C228,362 222,350 228,340 C232,332 224,320 238,316 Z"/>', 'Kidneys');
    o += s('vessels', '<path class="o-art" d="M200,248 L200,420 M200,420 L176,500 M200,420 L224,500"/><path class="o-vein" d="M210,250 L210,416"/>', 'Aorta, arterioles and veins');
    o += s('blood', '<g class="o-blood"><circle cx="186" cy="470" r="6"/><circle cx="200" cy="482" r="5"/><circle cx="214" cy="468" r="6"/></g>', 'Blood: platelets and clotting factors');
    o += t(250, 66, 'Brain / SNS', 'pa-ts') + t(256, 160, 'Lungs', 'pa-ts') + t(240, 214, 'Heart', 'pa-ts') + t(254, 290, 'Liver', 'pa-ts');
    o += t(254, 312, 'Adrenals', 'pa-ts') + t(256, 346, 'Kidneys', 'pa-ts') + t(226, 400, 'Vessels', 'pa-ts') + t(226, 480, 'Blood', 'pa-ts');
    return { vb: '0 0 360 530', title: 'Whole body: where the drug classes act', desc: 'Schematic body with brain, lungs, heart, liver, adrenal glands, kidneys, vessels and blood. Select an organ to see what it does and which drug classes act there.', svg: o, hooks: {} };
  };
})();
