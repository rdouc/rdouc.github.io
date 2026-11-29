'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const racine = path.join(__dirname, '..');
const script = fs.readFileSync(path.join(racine, 'preuve-du-jour.js'), 'utf8');
const source = fs.readFileSync(path.join(racine, 'belles-preuves.md'), 'utf8');

async function page(texte, instant) {
  let maintenant = instant;
  let actualiser;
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
    document: { getElementById: id => elements[id] },
    window: {
      markdownit: () => ({ render: texteMarkdown => texteMarkdown }),
      MathJax: { startup: { promise: Promise.resolve() }, typesetClear() {}, async typesetPromise() {} }
    },
    Date: DateSimulee, Intl, Math,
    fetch: async () => ({ ok: true, async text() { return texte; } }),
    console: { error: erreur => erreurs.push(erreur) },
    setInterval: callback => { actualiser = callback; }
  };
  vm.runInNewContext(script, contexte);
  await new Promise(resolve => setImmediate(resolve));
  return {
    elements, erreurs,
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
  const titre = texte.match(/^### Preuve (\d+)/m);
  assert.ok(titre);
  return Number(titre[1]);
}

test('le lendemain affiche la preuve du problème précédent, sans révéler celle du jour', async () => {
  const vue = await page(source, '2026-11-29T12:00:00Z');
  assert.equal(vue.elements['statut-preuve'].textContent, '');
  assert.equal(numero(vue.elements['enonce-jour'].innerHTML), 1);
  assert.equal(numero(vue.elements['preuve-hier'].innerHTML), 3);
  assert.match(vue.elements['enonce-jour'].innerHTML, /Résultat admis dans les preuves 1 et 2/);
  assert.doesNotMatch(vue.elements['enonce-jour'].innerHTML, /\*\*Preuve\.\*\*/);

  for (let jour = 1; jour <= 70; jour++) {
    const precedent = numero(vue.elements['enonce-jour'].innerHTML);
    await vue.avancer(new Date(Date.UTC(2026, 10, 29 + jour, 12)).toISOString());
    assert.equal(vue.elements['statut-preuve'].textContent, '');
    assert.equal(numero(vue.elements['preuve-hier'].innerHTML), precedent);
    assert.notEqual(numero(vue.elements['enonce-jour'].innerHTML), precedent);
    assert.doesNotMatch(vue.elements['enonce-jour'].innerHTML, /\*\*Preuve\.\*\*/);
    assert.match(vue.elements['preuve-hier'].innerHTML, /\*\*Preuve\.\*\*/);
  }
  assert.equal(vue.erreurs.length, 0);
});

test('les résultats admis des articles sont visibles avec les énoncés concernés', async () => {
  const vue = await page(source, '2026-11-29T12:00:00Z');
  const preuves = vue.extrairePreuves();
  for (const [numeroPreuve, resultats] of [
    [2, [/Résultats admis pour cette preuve/, /TCL de martingale/, /critère d'intégrabilité uniforme/]],
    [10, [/Résultat admis : TCL de martingale/]],
    [19, [/Résultat admis : lemme 2\.2/, /\\mathcal U\[\(I-P\)v\]/]],
    [23, [/Résultat admis : décomposition de Poisson/, /\\mathbb E_\\pi\[D_1\^2\]/]],
    [26, [/Résultats admis : convergence/, /proposition 3\.1 de \[8\]/]]
  ]) {
    const preuve = preuves.find(p => p.numero === numeroPreuve);
    assert.ok(preuve);
    for (const resultat of resultats) assert.match(preuve.enonce, resultat);
    assert.doesNotMatch(preuve.enonce, /\*\*Preuve\.\*\*/);
    assert.match(preuve.complet, /\*\*Preuve\.\*\*/);
  }
});

test('un ajout futur ne modifie pas les choix déjà publiés', async () => {
  const ajout = '\n### Preuve 29 — Exemple\n\n**Disponible à partir du :** 2026-12-01\n\n**Énoncé.** Question.\n\n**Preuve.** Réponse.\n';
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
    nouvellePreuveVue ||= numero(apres.elements['enonce-jour'].innerHTML) === 29;
  }
  assert.ok(nouvellePreuveVue);
});

test('une preuve mal formatée signale une erreur sans afficher de contenu incomplet', async () => {
  const vue = await page(source + '\n### Preuve 29 — Exemple\n\n**Énoncé.** Question.\n', '2026-11-30T12:00:00Z');
  assert.match(vue.elements['statut-preuve'].textContent, /Impossible/);
  assert.equal(vue.elements['enonce-jour'].innerHTML, '');
  assert.equal(vue.elements['preuve-hier'].innerHTML, '');
  assert.equal(vue.erreurs.length, 1);
});

test('le changement de jour suit minuit à Paris, y compris au changement d’heure', async () => {
  const vue = await page(source, '2027-03-27T22:59:00Z');
  const precedent = numero(vue.elements['enonce-jour'].innerHTML);
  await vue.avancer('2027-03-27T23:01:00Z');
  assert.equal(numero(vue.elements['preuve-hier'].innerHTML), precedent);
  assert.notEqual(numero(vue.elements['enonce-jour'].innerHTML), precedent);
});
