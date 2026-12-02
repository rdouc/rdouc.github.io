'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const racine = path.join(__dirname, '..');
const script = fs.readFileSync(path.join(racine, 'preuve-du-jour.js'), 'utf8');
const source = fs.readFileSync(path.join(racine, 'belles-preuves.md'), 'utf8');
const sourceCiti = fs.readFileSync(path.join(racine, 'CITI-belles-preuves.md'), 'utf8');

async function page(texte, instant, fichierPreuves) {
  let maintenant = instant;
  let actualiser;
  const fichiersDemandes = [];
  const elements = {
    'statut-preuve': { textContent: '' },
    'enonce-jour': { innerHTML: '' },
    'preuve-hier': { innerHTML: '' }
  };
  const erreurs = [];
  class DateSimulee extends Date {
    constructor(...args) { super(...(args.length ? args : [maintenant])); }
  }
  const contexte = {
    document: {
      body: { dataset: fichierPreuves ? { proofSource: fichierPreuves } : {} },
      getElementById: id => elements[id]
    },
    window: {
      markdownit: () => ({ render: texteMarkdown => texteMarkdown }),
      MathJax: { startup: { promise: Promise.resolve() }, typesetClear() {}, async typesetPromise() {} }
    },
    Date: DateSimulee, Intl, Math,
    fetch: async fichier => {
      fichiersDemandes.push(fichier);
      return { ok: true, async text() { return texte; } };
    },
    console: { error: erreur => erreurs.push(erreur) },
    setInterval: callback => { actualiser = callback; }
  };
  vm.runInNewContext(script, contexte);
  await new Promise(resolve => setImmediate(resolve));
  return {
    elements, erreurs, fichiersDemandes,
    remplacerSource(nouveauTexte) { texte = nouveauTexte; },
    extrairePreuves() {
      contexte.texteSource = texte;
      return vm.runInNewContext('extrairePreuves(texteSource).preuves', contexte);
    },
    async avancer(instantSuivant) {
      maintenant = instantSuivant;
      actualiser();
      await new Promise(resolve => setImmediate(resolve));
    }
  };
}

function numero(texte) {
  const titre = texte.match(/^### Proof (\d+)/m);
  assert.ok(titre);
  return Number(titre[1]);
}

test("the next day shows the previous problem's proof without revealing today's proof", async () => {
  const vue = await page(source, '2026-11-29T12:00:00Z');
  assert.equal(vue.elements['statut-preuve'].textContent, '');
  assert.equal(numero(vue.elements['enonce-jour'].innerHTML), 1);
  assert.equal(numero(vue.elements['preuve-hier'].innerHTML), 3);
  assert.match(vue.elements['enonce-jour'].innerHTML, /Admitted result in Proofs 1 and 2/);
  assert.doesNotMatch(vue.elements['enonce-jour'].innerHTML, /\*\*Proof\.\*\*/);

  for (let jour = 1; jour <= 70; jour++) {
    const precedent = numero(vue.elements['enonce-jour'].innerHTML);
    await vue.avancer(new Date(Date.UTC(2026, 10, 29 + jour, 12)).toISOString());
    assert.equal(vue.elements['statut-preuve'].textContent, '');
    assert.equal(numero(vue.elements['preuve-hier'].innerHTML), precedent);
    assert.notEqual(numero(vue.elements['enonce-jour'].innerHTML), precedent);
    assert.doesNotMatch(vue.elements['enonce-jour'].innerHTML, /\*\*Proof\.\*\*/);
    assert.match(vue.elements['preuve-hier'].innerHTML, /\*\*Proof\.\*\*/);
  }
  assert.equal(vue.erreurs.length, 0);
});

test('admitted results from the articles appear with the relevant statements', async () => {
  const vue = await page(source, '2026-11-29T12:00:00Z');
  const preuves = vue.extrairePreuves();
  for (const [numeroPreuve, resultats] of [
    [2, [/Results assumed for this proof/, /martingale CLT/, /uniform integrability criterion/]],
    [10, [/Admitted result: martingale CLT/]],
    [19, [/Admitted result: Lemma 2\.2/, /\\mathcal U\[\(I-P\)v\]/]],
    [23, [/Admitted result: Poisson decomposition/, /\\mathbb E_\\pi\[D_1\^2\]/]],
    [26, [/Admitted results: convergence/, /Proposition 3\.1 of \[8\]/]]
  ]) {
    const preuve = preuves.find(p => p.numero === numeroPreuve);
    assert.ok(preuve);
    for (const resultat of resultats) assert.match(preuve.enonce, resultat);
    assert.doesNotMatch(preuve.enonce, /\*\*Proof\.\*\*/);
    assert.match(preuve.complet, /\*\*Proof\.\*\*/);
  }
});

test('the general edition accepts claim headings in its latest proofs', async () => {
  const vue = await page(source, '2026-12-02T12:00:00Z');
  const recentes = Array.from(vue.extrairePreuves()).filter(({ numero: n }) => n >= 33);
  assert.deepEqual(recentes.map(({ numero: n }) => n), [33, 34, 35, 36]);
  for (const preuve of recentes) {
    assert.match(preuve.enonce, /^\*\*Claim\.\*\*/m);
    assert.doesNotMatch(preuve.enonce, /^\*\*Proof\.\*\*/m);
    assert.match(preuve.complet, /^\*\*Proof\.\*\*/m);
  }
  assert.equal(vue.elements['statut-preuve'].textContent, '');
});

test('a future addition does not change previously published selections', async () => {
  const ajout = '\n### Proof 37 — Example\n\n**Available from:** 2026-12-01\n\n**Statement.** Question.\n\n**Proof.** Answer.\n';
  const avant = await page(source, '2026-11-30T12:00:00Z');
  const apres = await page(source + ajout, '2026-11-30T12:00:00Z');
  assert.equal(numero(apres.elements['enonce-jour'].innerHTML), numero(avant.elements['enonce-jour'].innerHTML));
  assert.equal(numero(apres.elements['preuve-hier'].innerHTML), numero(avant.elements['preuve-hier'].innerHTML));
  avant.remplacerSource(source + ajout);
  await avant.avancer('2026-12-01T12:00:00Z');
  await apres.avancer('2026-12-01T12:00:00Z');
  assert.equal(numero(apres.elements['preuve-hier'].innerHTML), numero(avant.elements['preuve-hier'].innerHTML));
  assert.equal(numero(apres.elements['enonce-jour'].innerHTML), numero(avant.elements['enonce-jour'].innerHTML));
  assert.notEqual(numero(apres.elements['enonce-jour'].innerHTML), numero(apres.elements['preuve-hier'].innerHTML));
  let nouvellePreuveVue = false;
  for (let jour = 1; jour <= 70; jour++) {
    await apres.avancer(new Date(Date.UTC(2026, 11, jour, 12)).toISOString());
    nouvellePreuveVue ||= numero(apres.elements['enonce-jour'].innerHTML) === 37;
  }
  assert.ok(nouvellePreuveVue);
});

test('a malformed proof reports an error without displaying incomplete content', async () => {
  const vue = await page(source + '\n### Proof 33 — Example\n\n**Statement.** Question.\n', '2026-11-30T12:00:00Z');
  assert.match(vue.elements['statut-preuve'].textContent, /Unable/);
  assert.equal(vue.elements['enonce-jour'].innerHTML, '');
  assert.equal(vue.elements['preuve-hier'].innerHTML, '');
  assert.equal(vue.erreurs.length, 1);
});

test('the day changes at midnight in Paris, including the daylight-saving transition', async () => {
  const vue = await page(source, '2027-03-27T22:59:00Z');
  const precedent = numero(vue.elements['enonce-jour'].innerHTML);
  await vue.avancer('2027-03-27T23:01:00Z');
  assert.equal(numero(vue.elements['preuve-hier'].innerHTML), precedent);
  assert.notEqual(numero(vue.elements['enonce-jour'].innerHTML), precedent);
});

test('the CITI page uses its own collection and reveals the first proof only the next day', async () => {
  const vue = await page(sourceCiti, '2026-11-30T12:00:00Z', 'CITI-belles-preuves.md');
  assert.deepEqual(vue.fichiersDemandes, ['CITI-belles-preuves.md']);
  assert.equal(vue.elements['statut-preuve'].textContent, '');
  const premieres = vue.extrairePreuves();
  assert.equal(premieres.length, 46);
  for (const preuve of premieres) {
    assert.match(preuve.complet, /\*\*Why this is a beautiful proof\.\*\*/);
    assert.doesNotMatch(preuve.enonce, /\*\*Proof\.\*\*|Why this is a beautiful proof/);
    assert.match(preuve.enonce, /^\*\*Source\.\*\*/m);
    assert.doesNotMatch(preuve.enonce, /^\*\*Source\.\*\* Same article/im);
  }
  for (const preuve of premieres.filter(({ numero }) => numero >= 15 && numero <= 28)) {
    assert.equal(preuve.disponible, '2026-12-01');
  }
  for (const preuve of premieres.filter(({ numero }) => numero >= 29 && numero <= 44)) {
    assert.equal(preuve.disponible, '2026-12-02');
  }
  for (const preuve of premieres.filter(({ numero }) => numero >= 45)) {
    assert.equal(preuve.disponible, '2026-12-03');
    assert.match(preuve.enonce, /https:\/\/arxiv\.org\/abs\/2510\.01807/);
  }
  const premiere = numero(vue.elements['enonce-jour'].innerHTML);
  assert.match(vue.elements['preuve-hier'].innerHTML, /first solution will be available tomorrow/);
  await vue.avancer('2026-12-01T12:00:00Z');
  assert.equal(numero(vue.elements['preuve-hier'].innerHTML), premiere);
  assert.notEqual(numero(vue.elements['enonce-jour'].innerHTML), premiere);
  assert.doesNotMatch(vue.elements['enonce-jour'].innerHTML, /\*\*Proof\.\*\*/);
  assert.match(vue.elements['preuve-hier'].innerHTML, /\*\*Why this is a beautiful proof\.\*\*/);
  for (let jour = 2; jour <= 70; jour++) {
    const precedent = numero(vue.elements['enonce-jour'].innerHTML);
    await vue.avancer(new Date(Date.UTC(2026, 11, jour, 12)).toISOString());
    assert.equal(numero(vue.elements['preuve-hier'].innerHTML), precedent);
    assert.notEqual(numero(vue.elements['enonce-jour'].innerHTML), precedent);
    assert.doesNotMatch(vue.elements['enonce-jour'].innerHTML, /\*\*Proof\.\*\*/);
  }
  assert.equal(vue.erreurs.length, 0);
});
