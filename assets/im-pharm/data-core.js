/*
  IM Pharmacology Atlas: data core
  ================================
  window.IMPHARM = { modules, classes, drugs, structures, compare, maps, systems }
  Each data-<system>.js file calls IMPHARM.add({ modules, classes, drugs, structures, compare, maps }).
    module    { spec, title, kicker, scene, intro, classes:[classId] }
    class     { name, short, sys, hook, hl:[part], chain:[anatomy, target, mechanism, effect, use], target, mech, phys,
                uses:[], pearl, board, ae:[], pitfall, q:{q,a}, drugs:[drugId], tags }
    drug      { name, cls, note, dose, also:[classId] } -> inherits everything else from its class (IMPHARM.drug(id))
    structure { name, view, sys, anat, classes:[classId], pearl }
  Adding a drug is one line in a data file: drugs: { apixaban: { name: 'Apixaban', cls: 'xai', note: '…' } }.
  Educational summary. Verify doses and labeling locally.
*/
(function () {
  'use strict';
  var D = window.IMPHARM = window.IMPHARM || { modules: {}, classes: {}, drugs: {}, structures: {}, compare: {}, maps: {} };
  D.systems = {
    cardio: { name: 'Cardiovascular', spec: 'cardio' }, heme: { name: 'Hematology', spec: 'heme' }, renal: { name: 'Renal', spec: 'renal' },
    pulm: { name: 'Pulmonary', spec: 'pulm' }, endo: { name: 'Endocrine', spec: 'endo' }, id: { name: 'Infectious disease', spec: 'id' },
    rheum: { name: 'Rheumatology', spec: 'rheum' }, neuro: { name: 'Neurology', spec: 'neuro' }, onc: { name: 'Oncology', spec: 'onc' },
    icu: { name: 'Critical care', spec: 'icu' }, allergy: { name: 'Allergy', spec: 'allergy' }, gi: { name: 'GI', spec: 'gi' }
  };
  D.add = function (part) {
    ['modules', 'classes', 'drugs', 'structures', 'compare', 'maps'].forEach(function (k) {
      var src = part[k] || {};
      Object.keys(src).forEach(function (id) {
        if (D[k][id] && k !== 'structures') throw new Error('IMPHARM duplicate ' + k + ' id: ' + id);
        if (D[k][id]) { /* a structure shared by two systems: merge its class lists */
          D[k][id].classes = (D[k][id].classes || []).concat(src[id].classes || []);
          return;
        }
        D[k][id] = src[id]; src[id].id = id;
      });
    });
  };
  /* a drug's full card: class fields, then the drug's own fields on top */
  D.drug = function (id) {
    var g = D.drugs[id]; if (!g) return null;
    var c = D.classes[g.cls] || {}, out = {};
    Object.keys(c).forEach(function (k) { out[k] = c[k]; });
    Object.keys(g).forEach(function (k) { out[k] = g[k]; });
    out.className = c.name; out.id = id;
    return out;
  };
  /* class.drugs is filled from the drug list so the two never disagree */
  D.link = function () {
    Object.keys(D.classes).forEach(function (k) { D.classes[k].drugs = []; D.classes[k].modules = []; });
    /* a drug has one home class (cls); `also` lists other classes it is used as (metoclopramide: antiemetic and prokinetic) */
    Object.keys(D.drugs).forEach(function (id) {
      [D.drugs[id].cls].concat(D.drugs[id].also || []).forEach(function (k) { var c = D.classes[k]; if (c && c.drugs.indexOf(id) < 0) c.drugs.push(id); });
    });
    /* a page loads only the data files it needs: drop classes that are not loaded */
    Object.keys(D.modules).forEach(function (m) { D.modules[m].classes = D.modules[m].classes.filter(function (c) { return D.classes[c]; }); });
    Object.keys(D.modules).forEach(function (m) { D.modules[m].classes.forEach(function (c) { if (D.classes[c]) D.classes[c].modules.push(m); }); });
  };
})();
