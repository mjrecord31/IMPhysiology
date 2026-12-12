// IM Pharmacology Atlas pages: <spec>/pharmacology.html for each specialty with modules, plus pharm/atlas.html (everything).
// The interactive parts are rendered by assets/im-pharm/im-pharm-atlas.js from assets/im-pharm/data-*.js and art-*.js.
// Run: node content/pharm/pharmacology.mjs
import { page, writeOut } from '../../build/author/html.mjs';
import { REF, TEXTS } from './refs.mjs';

const JS = ['data-core', 'data-cardio', 'data-heme', 'data-renal', 'art-core', 'art-cardio', 'art-heme', 'art-renal', 'im-pharm-atlas'];
const extraHead = '\n<link rel="stylesheet" href="../assets/im-pharm/im-pharm-atlas.css">';
const extraScripts = JS.map(f => `<script src="../assets/im-pharm/${f}.js"></script>`).join('\n') + '\n';

// module metadata needed for static, searchable section headings (the data files hold the full content)
const MODS = {
  htn: { kicker: 'Cardiovascular', title: 'Hypertension', lede: 'Blood pressure is cardiac output times systemic vascular resistance, and the kidney sets the volume. First-line drugs act on the renin–angiotensin system, the arteriolar calcium channel and distal tubular sodium reabsorption.' },
  hf: { kicker: 'Cardiovascular', title: 'Heart failure with reduced EF (GDMT)', lede: 'Block the harmful neurohormonal loops (β-blocker, ARNI or ACEi/ARB, MRA), add SGLT2 inhibition, and unload volume with loop diuretics. Add-on drugs for selected patients: H-ISDN, ivabradine, vericiguat, digoxin.' },
  anticoag: { kicker: 'Hematology', title: 'Anticoagulants', lede: 'Heparins act through antithrombin; DOACs block factor Xa or thrombin directly; warfarin stops the liver making functional vitamin K-dependent factors.' },
  diuretics: { kicker: 'Renal', title: 'Diuretics by nephron segment', lede: 'Each diuretic blocks sodium entry at one segment; potency follows how much sodium that segment reclaims, and side effects follow what the downstream segments do with the extra load.' }
};
const PAGES = {
  cardio: { name: 'Cardiology', mods: ['htn', 'hf'], views: ['heart', 'hf', 'body'], refs: ['jones25', 'heid', 'allhat', 'sprint', 'paradigm', 'dapahf', 'emperor', 'rales', 'aheft', 'shift', 'victoria', 'dig', 'dose', 'transform', 'click', 'ellison'], texts: ['label'] },
  heme: { name: 'Hematology', mods: ['anticoag'], views: ['coag', 'body'], refs: ['stevens', 'tomaselli', 'joglar', 'rely', 'rocket', 'aristotle', 'engage'], texts: ['label'] },
  renal: { name: 'Nephrology', mods: ['diuretics'], views: ['nephron', 'heart', 'body'], refs: ['ellison', 'dose', 'advor', 'clorotic', 'click', 'transform', 'heid', 'kdigo24'], texts: ['label'] }
};
const ALL = { name: 'All specialties', mods: Object.keys(MODS), views: ['body', 'heart', 'hf', 'nephron', 'coag'],
  refs: [...new Set(Object.values(PAGES).flatMap(p => p.refs))], texts: ['label'] };

const RIBBON = '<ol class="ipa-ribbon ipa-legend" aria-label="How every drug card reads"><li class="r1"><span class="rk"><span class="rn" aria-hidden="true">1</span>Anatomy</span><span class="rv">the organ or cell</span></li><li class="r2"><span class="rk"><span class="rn" aria-hidden="true">2</span>Target</span><span class="rv">receptor, channel or enzyme</span></li><li class="r3"><span class="rk"><span class="rn" aria-hidden="true">3</span>Mechanism</span><span class="rv">what the drug does to it</span></li><li class="r4"><span class="rk"><span class="rn" aria-hidden="true">4</span>Physiologic effect</span><span class="rv">what changes in the body</span></li><li class="r5"><span class="rk"><span class="rn" aria-hidden="true">5</span>Clinical use</span><span class="rv">when we prescribe it</span></li></ol>';

function sections(P, isAtlas) {
  const out = [];
  const others = isAtlas ? '' : ` The <a href="../pharm/atlas.html">full pharmacology atlas</a> puts every specialty on one page.`;
  out.push(`<section class="section searchable" id="ipa-overview">
<div class="clinical-label">Overview</div>
<h2>How to use this atlas</h2>
<p>Every drug class is shown where it acts and read along the same five steps. Pick a class chip or a blue badge on a diagram to light up its target and open its card; pick a drug in the card for its own note. The anatomy explorer works the other way round: start from an organ or cell and see which classes act there.${others} The <a href="../pharm/anatomy.html">pharmacology body maps</a> cover bedside dosing, monitoring and hold rules.</p>
${RIBBON}
<div class="ipa-mount" data-ipa="finder"></div>
<div class="callout warn"><b>Educational summary. Verify doses and labeling locally.</b> Doses appear only where a standard adult dose exists; check kidney and liver function, interactions and local protocols before prescribing.</div>
</section>`);
  out.push(`<section class="section searchable" id="ipa-explorer">
<div class="clinical-label">Anatomy explorer</div>
<h2>Start from the anatomy</h2>
<p>Choose a view, then select a structure (click, tap, or Tab to it and press Enter). The panel explains what the structure does and lists the drug classes that act there; each opens its mechanism card.</p>
<div class="ipa-mount" data-ipa="explorer" data-views="${P.views.join(',')}"></div>
</section>`);
  for (const id of P.mods) {
    const m = MODS[id];
    out.push(`<section class="section searchable" id="ipa-m-${id}">
<div class="clinical-label">${m.kicker} · mechanism atlas</div>
<h2>${m.title}</h2>
<p>${m.lede}</p>
<div class="ipa-mount" data-ipa="module" data-mod="${id}"></div>
</section>`);
  }
  out.push(`<section class="section searchable" id="ipa-sources"><div class="kicker">Sources</div><h2>Guidelines and trials</h2><div class="sourcebox"><ol>
${P.refs.map(k => '<li>' + REF[k] + '</li>').join('\n')}
${P.texts.map(k => '<li>' + TEXTS[k] + '</li>').join('\n')}
</ol></div><p class="note">Each DOI was checked against its PubMed record. Drug cards summarise standard practice and these sources; they are not prescribing instructions.</p>
<p class="note ipa-foot"><b>Educational summary. Verify doses and labeling locally.</b></p></section>`);
  return out;
}

for (const [spec, P] of Object.entries(PAGES)) {
  const titles = P.mods.map(m => MODS[m].title);
  writeOut(spec + '/pharmacology.html', page({
    spec, kind: 'pharmacology', title: `${P.name} Pharmacology Atlas · IM Physiology &amp; Anatomy Atlas`, filterPh: 'Filter this page',
    topicId: 'topic-pharm', topicTitle: `${P.name} pharmacology`,
    topicSum: `Visual mechanism atlas: ${titles.join(', ')}. Anatomy → target → mechanism → physiologic effect → clinical use.`,
    hero: { kicker: 'Pharmacology', h1: `${P.name} Pharmacology Atlas`,
      p: `Where each drug class acts, what it does there and why that matters at the bedside, drawn on the anatomy: ${titles.join('; ').toLowerCase()}.`,
      chips: [`${P.mods.length} mechanism map${P.mods.length > 1 ? 's' : ''}`, 'Five-step drug cards', 'Anatomy explorer', 'Keyboard and full screen'] },
    sections: sections(P, false), extraHead, extraScripts
  }));
}
writeOut('pharm/atlas.html', page({
  spec: 'pharm', kind: 'atlas', title: 'IM Pharmacology Atlas · IM Physiology &amp; Anatomy Atlas', filterPh: 'Filter this page',
  topicId: 'topic-pharm', topicTitle: 'IM pharmacology atlas',
  topicSum: 'Every specialty on one page: drug finder, whole-body anatomy explorer and all mechanism maps.',
  hero: { kicker: 'Pharmacology', h1: 'Visual IM Pharmacology Atlas',
    p: 'Drug classes drawn where they act, from anatomy to target to mechanism to physiologic effect to clinical use. Each specialty also has its own pharmacology page with just its modules.',
    chips: [`${ALL.mods.length} mechanism maps`, 'Drug finder', 'Whole-body explorer', 'Five-step drug cards'] },
  sections: sections(ALL, true), extraHead, extraScripts
}));
