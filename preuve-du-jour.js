'use strict';

const statut = document.getElementById('statut-preuve');
const preuve = document.getElementById('preuve');
const dateParis = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Paris',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
});

function choixDuJour(date, nombreDePreuves) {
  let hash = 2166136261;
  for (const caractere of date) {
    hash = Math.imul(hash ^ caractere.charCodeAt(0), 16777619);
  }
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 0x7feb352d);
  hash ^= hash >>> 15;
  hash = Math.imul(hash, 0x846ca68b);
  hash ^= hash >>> 16;
  return (hash >>> 0) % nombreDePreuves;
}

function convertirMarkdown(texte) {
  const formules = [];
  const sansFormules = texte.replace(/\$\$[\s\S]+?\$\$|\$(?!\$)[^\n$]+?\$/g, formule => {
    const marqueur = `FORMULEMATHEMATIQUE${formules.length}FIN`;
    formules.push(formule);
    return marqueur;
  });
  return window.markdownit().render(sansFormules).replace(
    /FORMULEMATHEMATIQUE(\d+)FIN/g,
    (_, numero) => formules[Number(numero)]
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  );
}

async function initialiserPreuve() {
  try {
    if (typeof window.markdownit !== 'function' || !window.MathJax?.startup?.promise) {
      throw new Error('Les outils de mise en forme ne sont pas disponibles.');
    }
    await window.MathJax.startup.promise;
    const reponse = await fetch('belles-preuves.md');
    if (!reponse.ok) {
      throw new Error(`Impossible de charger le fichier (${reponse.status}).`);
    }
    const texte = await reponse.text();
    const titres = [...texte.matchAll(/^### Preuve \d+\s+—.*$/gm)];
    if (titres.length === 0) {
      throw new Error('Le fichier doit contenir au moins un titre de preuve.');
    }
    const introduction = texte.slice(0, titres[0].index);
    const preuves = titres.map((titre, index) => {
      const fin = index + 1 < titres.length ? titres[index + 1].index : texte.length;
      return texte.slice(titre.index, fin).split('\n**Remarque sur le choix.**')[0];
    });

    let dateAffichee;
    async function afficherPreuve() {
      const date = dateParis.format(new Date());
      if (date === dateAffichee) return;
      dateAffichee = date;
      window.MathJax.typesetClear([preuve]);
      preuve.innerHTML = convertirMarkdown(introduction + preuves[choixDuJour(date, preuves.length)]);
      await window.MathJax.typesetPromise([preuve]);
      statut.textContent = '';
    }
    await afficherPreuve();
    setInterval(() => {
      afficherPreuve().catch(erreur => {
        console.error(erreur);
        statut.textContent = 'Impossible de mettre à jour la preuve du jour. Rechargez la page.';
      });
    }, 60000);
  } catch (erreur) {
    console.error(erreur);
    statut.textContent = 'Impossible d’afficher la preuve du jour. Consultez le fichier de toutes les preuves.';
  }
}

initialiserPreuve();
