# Ajouter une preuve

Ajoutez une preuve à la fin de `belles-preuves.md`, avec un numéro unique et
une date de disponibilité au format `AAAA-MM-JJ` :

```markdown
### Preuve 29 — Titre

**Disponible à partir du :** 2026-12-01

**Énoncé.** Le texte de l'énoncé.

**Preuve.** La démonstration.
```

Placez les éventuelles notations et références avant l'énoncé. Formulez les
résultats des articles utilisés sans démonstration avant `**Preuve.**`, et
placez les indications de preuve après ce marqueur. Choisissez une date au plus
tôt le lendemain de la publication, à l'heure de Paris. Ne modifiez pas les
numéros, dates ou contenus des preuves déjà publiées : cela pourrait modifier
les énoncés ou corrections déjà affichés.

Puis exécutez `git add belles-preuves.md`, `git commit` et `git push`.
La preuve ne sera proposée qu'à partir de sa date de disponibilité.

Les corrections ne sont pas affichées le jour même sur la page, mais restent
accessibles dans le fichier Markdown et l'historique de ce dépôt public.
