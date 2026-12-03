'use strict';

const dateParis = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Paris',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
});

function choixDuJour(date, nombre) {
  let hash = 2166136261;
  for (const caractere of date) {
    hash = Math.imul(hash ^ caractere.charCodeAt(0), 16777619);
  }
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 0x7feb352d);
  hash ^= hash >>> 15;
  hash = Math.imul(hash, 0x846ca68b);
  hash ^= hash >>> 16;
  return (hash >>> 0) % nombre;
}

function jourNumero(date) {
  const [annee, mois, jour] = date.split('-').map(Number);
  return Math.floor(Date.UTC(annee, mois - 1, jour) / 86400000);
}

function dateDuJourNumero(jour) {
  return new Date(jour * 86400000).toISOString().slice(0, 10);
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

const statutTableau = document.getElementById('statut-tableau');
const annonceJour = document.getElementById('annonce-jour');
const annonceHier = document.getElementById('annonce-hier');

function extraireAnnonces(texte) {
  const titres = [...texte.matchAll(/^## Annonce(?:[ \t]+[^\r\n]*)?[ \t]*\r?$/gm)];
  if (titres.length === 0) {
    if (texte.trim()) throw new Error('No announcement heading found.');
    return [];
  }
  return titres.map((titre, index) => {
    const fin = index + 1 < titres.length ? titres[index + 1].index : texte.length;
    let contenu = texte.slice(titre.index, fin);
    const disponibilite = contenu.match(/^\*\*Available from:\*\* (\d{4}-\d{2}-\d{2})[ \t]*\r?$/m);
    if (!disponibilite || dateDuJourNumero(jourNumero(disponibilite[1])) !== disponibilite[1]) {
      throw new Error(`Invalid availability date for announcement ${index + 1}.`);
    }
    contenu = contenu.replace(disponibilite[0], '');
    const sections = [...contenu.matchAll(/^### (Statement|Answer)[ \t]*\r?$/gm)];
    if (sections.length !== 2 || sections[0][1] !== 'Statement' || sections[1][1] !== 'Answer' ||
        !contenu.slice(titre[0].length, sections[0].index).trim() ||
        !contenu.slice(sections[0].index + sections[0][0].length, sections[1].index).trim() ||
        !contenu.slice(sections[1].index + sections[1][0].length).trim()) {
      throw new Error(`Announcement, Statement or Answer missing for announcement ${index + 1}.`);
    }
    return {
      index,
      disponible: disponibilite[1],
      annonce: contenu.slice(0, sections[0].index).replace(/^## Annonce(?=[ \t\r\n]|$)/, '## Announcement'),
      complet: contenu.replace(/^## Annonce(?=[ \t\r\n]|$)/, '## Announcement')
    };
  });
}

function choisirAnnonce(date, annonces) {
  const disponibles = annonces.filter(annonce => annonce.disponible <= date);
  if (disponibles.length === 0) return null;
  const parite = ((jourNumero(date) % 2) + 2) % 2;
  const candidates = disponibles.filter(annonce => annonce.index % 2 === parite);
  const choix = candidates.length ? candidates : disponibles;
  return choix[choixDuJour(date, choix.length)];
}

async function initialiserTableau() {
  try {
    if (typeof window.markdownit !== 'function' || !window.MathJax?.startup?.promise) {
      throw new Error('The formatting tools are unavailable.');
    }
    await window.MathJax.startup.promise;
    let dateAffichee;
    let miseAJourEnCours = false;
    async function afficherTableau() {
      const date = dateParis.format(new Date());
      if (date === dateAffichee || miseAJourEnCours) return;
      miseAJourEnCours = true;
      try {
        const reponse = await fetch('contenuTableau.md', { cache: 'no-store' });
        if (!reponse.ok) throw new Error(`Unable to load the announcements (${reponse.status}).`);
        const annonces = extraireAnnonces(await reponse.text());
        const aujourdhui = choisirAnnonce(date, annonces);
        const hier = choisirAnnonce(dateDuJourNumero(jourNumero(date) - 1), annonces);
        window.MathJax.typesetClear([annonceJour, annonceHier]);
        annonceJour.innerHTML = aujourdhui ? convertirMarkdown(aujourdhui.annonce) : '';
        annonceHier.innerHTML = hier && hier.index !== aujourdhui?.index
          ? convertirMarkdown(hier.complet)
          : '<p>Yesterday’s details will appear here when another announcement is available.</p>';
        await window.MathJax.typesetPromise([annonceJour, annonceHier]);
        statutTableau.textContent = aujourdhui ? '' : 'No announcements are available yet.';
        dateAffichee = date;
      } finally {
        miseAJourEnCours = false;
      }
    }
    await afficherTableau();
    setInterval(() => {
      afficherTableau().catch(erreur => {
        console.error(erreur);
        annonceJour.innerHTML = '';
        annonceHier.innerHTML = '';
        statutTableau.textContent = 'Unable to update the announcements. Please reload the page.';
      });
    }, 60000);
  } catch (erreur) {
    console.error(erreur);
    annonceJour.innerHTML = '';
    annonceHier.innerHTML = '';
    statutTableau.textContent = 'Unable to load the announcements. Check the announcements file and reload the page.';
  }
}

initialiserTableau();
