'use strict';

const statut = document.getElementById('statut-preuve');
const enonceJour = document.getElementById('enonce-jour');
const preuveHier = document.getElementById('preuve-hier');
// Les deux premiers jours conservent les choix de l'ancienne page.
const debutRotation = '2026-11-30';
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

function jourNumero(date) {
  const [annee, mois, jour] = date.split('-').map(Number);
  return Math.floor(Date.UTC(annee, mois - 1, jour) / 86400000);
}

function dateDuJourNumero(jour) {
  return new Date(jour * 86400000).toISOString().slice(0, 10);
}

function choisirPreuve(date, preuves) {
  const disponibles = preuves.filter(preuve => preuve.disponible <= date);
  if (date < debutRotation) {
    if (disponibles.length === 0) throw new Error(`Aucune preuve disponible le ${date}.`);
    return disponibles[choixDuJour(date, disponibles.length)];
  }
  // Alterner les numéros pairs et impairs évite de révéler la preuve du jour.
  const parite = (jourNumero(date) + 1) % 2;
  const candidates = disponibles.filter(preuve => preuve.numero % 2 === parite)
    .sort((a, b) => a.numero - b.numero);
  if (candidates.length === 0) {
    throw new Error(`Aucune preuve de la parité nécessaire disponible le ${date}.`);
  }
  return candidates[choixDuJour(date, candidates.length)];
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

function extrairePreuves(texte) {
  const titres = [...texte.matchAll(/^### Preuve \d+\s+—.*$/gm)];
  if (titres.length === 0) {
    throw new Error('Le fichier doit contenir au moins un titre de preuve.');
  }
  const introduction = texte.slice(0, titres[0].index);
  const numeros = new Set();
  const preuves = titres.map((titre, index) => {
    const fin = index + 1 < titres.length ? titres[index + 1].index : texte.length;
    let contenu = texte.slice(titre.index, fin).split('\n**Remarque sur le choix.**')[0];
    const numero = Number(titre[0].match(/^### Preuve (\d+)/)[1]);
    const disponibilite = contenu.match(/^\*\*Disponible à partir du :\*\* (\d{4}-\d{2}-\d{2})[ \t]*\r?$/m);
    if (!Number.isSafeInteger(numero) || numeros.has(numero)) {
      throw new Error(`Numéro de preuve invalide ou en double : ${numero}.`);
    }
    numeros.add(numero);
    if (!disponibilite || dateDuJourNumero(jourNumero(disponibilite[1])) !== disponibilite[1]) {
      throw new Error(`Date de disponibilité invalide pour la preuve ${numero}.`);
    }
    contenu = contenu.replace(disponibilite[0], '');
    const enonce = contenu.search(/^\*\*Énoncé\.\*\*/m);
    const correction = contenu.search(/^\*\*Preuve\.\*\*/m);
    if (enonce < 0 || correction <= enonce ||
        !contenu.slice(enonce + '**Énoncé.**'.length, correction).trim() ||
        !contenu.slice(correction + '**Preuve.**'.length).trim()) {
      throw new Error(`Énoncé ou preuve manquant pour la preuve ${numero}.`);
    }
    return { numero, disponible: disponibilite[1], enonce: contenu.slice(0, correction), complet: contenu };
  });
  return { introduction, preuves };
}

async function initialiserPreuve() {
  try {
    if (typeof window.markdownit !== 'function' || !window.MathJax?.startup?.promise) {
      throw new Error('Les outils de mise en forme ne sont pas disponibles.');
    }
    await window.MathJax.startup.promise;
    let dateAffichee;
    let miseAJourEnCours = false;
    async function afficherPreuve() {
      const date = dateParis.format(new Date());
      if (date === dateAffichee || miseAJourEnCours) return;
      miseAJourEnCours = true;
      try {
        const reponse = await fetch('belles-preuves.md', { cache: 'no-store' });
        if (!reponse.ok) throw new Error(`Impossible de charger le fichier (${reponse.status}).`);
        const { introduction, preuves } = extrairePreuves(await reponse.text());
        const hier = dateDuJourNumero(jourNumero(date) - 1);
        const aujourdHui = choisirPreuve(date, preuves);
        const precedente = choisirPreuve(hier, preuves);
        if (aujourdHui.numero === precedente.numero) {
          throw new Error('Les énoncés du jour et de la veille doivent être différents.');
        }
        window.MathJax.typesetClear([enonceJour, preuveHier]);
        enonceJour.innerHTML = convertirMarkdown(introduction + aujourdHui.enonce);
        preuveHier.innerHTML = convertirMarkdown(precedente.complet);
        await window.MathJax.typesetPromise([enonceJour, preuveHier]);
        dateAffichee = date;
        statut.textContent = '';
      } finally {
        miseAJourEnCours = false;
      }
    }
    await afficherPreuve();
    setInterval(() => {
      afficherPreuve().catch(erreur => {
        console.error(erreur);
        enonceJour.innerHTML = '';
        preuveHier.innerHTML = '';
        statut.textContent = 'Impossible de mettre à jour la preuve du jour. Rechargez la page.';
      });
    }, 60000);
  } catch (erreur) {
    console.error(erreur);
    enonceJour.innerHTML = '';
    preuveHier.innerHTML = '';
    statut.textContent = 'Impossible de charger les énoncés. Vérifiez le fichier de preuves et rechargez la page.';
  }
}

initialiserPreuve();
