'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const racine = path.join(__dirname, '..');
const script = fs.readFileSync(path.join(racine, 'tableau.js'), 'utf8');
const exemples = fs.readFileSync(path.join(racine, 'contenuTableau.md'), 'utf8');

async function page(texte, instant) {
  let maintenant = instant;
  let actualiser;
  const elements = {
    'statut-tableau': { textContent: '' },
    'annonce-jour': { innerHTML: '' },
    'annonce-hier': { innerHTML: '' }
  };
  const erreurs = [];
  class DateSimulee extends Date {
    constructor(...args) { super(...(args.length ? args : [maintenant])); }
  }
  const contexte = {
    document: { getElementById: id => elements[id] },
    window: {
      markdownit: () => ({ render: contenu => contenu }),
      MathJax: { startup: { promise: Promise.resolve() }, typesetClear() {}, async typesetPromise() {} }
    },
    Date: DateSimulee, Intl, Math,
    fetch: async fichier => {
      assert.equal(fichier, 'contenuTableau.md');
      return { ok: true, async text() { return texte; } };
    },
    console: { error: erreur => erreurs.push(erreur) },
    setInterval: callback => { actualiser = callback; }
  };
  vm.runInNewContext(script, contexte);
  await new Promise(resolve => setImmediate(resolve));
  return {
    elements, erreurs,
    remplacerSource(nouveauTexte) { texte = nouveauTexte; },
    async avancer(instantSuivant) {
      maintenant = instantSuivant;
      actualiser();
      await new Promise(resolve => setImmediate(resolve));
    }
  };
}

function annonce(texte) {
  if (!/^## Announcement\r?$/m.test(texte)) return undefined;
  return texte.split('### Answer')[0].trim();
}

test('the previous announcement and its details appear the next day, not today', async () => {
  const vue = await page(exemples, '2026-12-03T12:00:00Z');
  assert.equal(vue.elements['statut-tableau'].textContent, '');
  assert.ok(annonce(vue.elements['annonce-jour'].innerHTML));
  assert.match(vue.elements['annonce-jour'].innerHTML, /### Statement/);
  assert.doesNotMatch(vue.elements['annonce-jour'].innerHTML, /### Answer|Available from/);
  assert.match(vue.elements['annonce-hier'].innerHTML, /will appear here/);
  for (let jour = 1; jour <= 70; jour++) {
    const precedent = annonce(vue.elements['annonce-jour'].innerHTML);
    await vue.avancer(new Date(Date.UTC(2026, 11, 3 + jour, 12)).toISOString());
    assert.equal(annonce(vue.elements['annonce-hier'].innerHTML), precedent);
    assert.notEqual(annonce(vue.elements['annonce-jour'].innerHTML), precedent);
    assert.match(vue.elements['annonce-jour'].innerHTML, /### Statement/);
    assert.doesNotMatch(vue.elements['annonce-jour'].innerHTML, /### Answer/);
    assert.match(vue.elements['annonce-hier'].innerHTML, /### Statement[\s\S]*### Answer/);
  }
  assert.equal(vue.erreurs.length, 0);
});

test('an appended future announcement does not change yesterday’s selection', async () => {
  const ajout = '\n## Annonce\n\n**Available from:** 2026-12-05\n\nA new announcement.\n\n### Statement\n\nDetail.\n\n### Answer\n\nAnswer.\n';
  const vue = await page(exemples, '2026-12-04T12:00:00Z');
  const precedent = annonce(vue.elements['annonce-jour'].innerHTML);
  vue.remplacerSource(exemples + ajout);
  await vue.avancer('2026-12-05T12:00:00Z');
  assert.equal(annonce(vue.elements['annonce-hier'].innerHTML), precedent);
  let nouvelleVue = false;
  for (let jour = 5; jour <= 75; jour++) {
    await vue.avancer(new Date(Date.UTC(2026, 11, jour, 12)).toISOString());
    nouvelleVue ||= annonce(vue.elements['annonce-jour'].innerHTML)?.includes('A new announcement.');
  }
  assert.ok(nouvelleVue);
  assert.equal(vue.erreurs.length, 0);
});

test('a single announcement does not reveal its own details while it is displayed', async () => {
  const seule = exemples.slice(0, exemples.indexOf('\n## Annonce', 1));
  const vue = await page(seule, '2026-12-03T12:00:00Z');
  await vue.avancer('2026-12-04T12:00:00Z');
  assert.ok(annonce(vue.elements['annonce-jour'].innerHTML));
  assert.doesNotMatch(vue.elements['annonce-hier'].innerHTML, /### Statement|### Answer/);
  assert.match(vue.elements['annonce-hier'].innerHTML, /another announcement/);
});

test('empty or future-only collections show a clear waiting message', async () => {
  for (const texte of ['', exemples]) {
    const vue = await page(texte, '2026-12-02T12:00:00Z');
    assert.match(vue.elements['statut-tableau'].textContent, /No announcements/);
    assert.equal(vue.elements['annonce-jour'].innerHTML, '');
    assert.equal(vue.erreurs.length, 0);
  }
});

test('invalid or incomplete announcements are reported without displaying content', async () => {
  for (const texte of [
    exemples.replace('2026-12-03', '2026-02-30'),
    exemples.replace('### Answer', '### Autre'),
    exemples.replace(/(### Statement\r?\n)[\s\S]*?(?=### Answer)/, '$1\n')
  ]) {
    const vue = await page(texte, '2026-12-03T12:00:00Z');
    assert.match(vue.elements['statut-tableau'].textContent, /Unable to load/);
    assert.equal(vue.elements['annonce-jour'].innerHTML, '');
    assert.equal(vue.erreurs.length, 1);
  }
});

test('the announcement changes at midnight in Paris, including the daylight-saving transition', async () => {
  const vue = await page(exemples.replace(/\n/g, '\r\n'), '2027-03-27T22:59:00Z');
  const precedent = annonce(vue.elements['annonce-jour'].innerHTML);
  await vue.avancer('2027-03-27T23:01:00Z');
  assert.equal(annonce(vue.elements['annonce-hier'].innerHTML), precedent);
  assert.notEqual(annonce(vue.elements['annonce-jour'].innerHTML), precedent);
});
