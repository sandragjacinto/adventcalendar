# Calendrier de l’Avent du beau

Un calendrier de l’Avent à offrir : chaque jour du 1er au 25 décembre, un partage de beau (texte, image ou musique). Fonctionne sur mobile et ordinateur, sans installation.

## Les fichiers

| Fichier | Rôle |
|---|---|
| `contenu.js` | **Le seul fichier à modifier** : l’année, la dédicace, le message de bienvenue et les 25 partages. |
| `images/` | Tes photos (remplace les fichiers `exemple-*.svg`). |
| `index.html`, `style.css`, `app.js` | La page, son style et son fonctionnement. |

## Tester sur ta machine

Ouvre simplement `index.html` dans ton navigateur (double-clic).

Pour voir toutes les cases débloquées avant décembre, ajoute `#apercu` à la fin de l’adresse (ou `#apercu-grille` pour la vue en grille).

## Ajouter tes contenus

Dans `contenu.js`, chaque jour est une ligne. Exemples :

```js
{ type: 'texte', titre: 'Un mot', texte: 'Mon message.\nDeuxième ligne.' },
{ type: 'image', titre: 'Ce matin', image: 'images/jour-03.jpg', texte: 'Légende facultative.' },
{ type: 'musique', titre: 'Ma chanson', lien: 'https://open.spotify.com/track/...', texte: 'Pourquoi je l’aime.' },
```

- **Images** : mets-les dans `images/`, avec des noms simples, sans espaces ni accents (`jour-03.jpg`). Attention, GitHub respecte les majuscules : `Jour-03.JPG` ≠ `jour-03.jpg`. Réduis les photos à environ 1 600 px de large pour qu’elles chargent vite.
- **Musique** : les liens YouTube, Spotify et Deezer affichent un lecteur directement dans la page. Pour les autres sites, un bouton « Écouter » ouvre le lien.
- **Lien sur n’importe quel jour** : ajoute `lien: 'https://…', bouton: 'Texte du bouton'`.

## Publier avec GitHub Pages

1. Sur github.com, crée un nouveau dépôt (par exemple `calendrier-avent`), **public**, sans README.
2. Dans un terminal, depuis ce dossier :

   ```bash
   git init
   git add .
   git commit -m "Calendrier de l’Avent"
   git branch -M main
   git remote add origin https://github.com/TON-PSEUDO/calendrier-avent.git
   git push -u origin main
   ```

3. Sur GitHub, dans le dépôt : **Settings → Pages → Build and deployment → Source : Deploy from a branch**, choisis `main` et `/ (root)`, puis **Save**.
4. Après une minute ou deux, le calendrier est en ligne à l’adresse `https://TON-PSEUDO.github.io/calendrier-avent/`.

Pour chaque modification ensuite :

```bash
git add .
git commit -m "Ajout du jour 12"
git push
```

## Bon à savoir

- Le blocage des cases est un jeu, pas une protection : le dépôt étant public, une personne curieuse peut lire `contenu.js` en entier. Évite d’y mettre quoi que ce soit de privé.
- La date utilisée est celle du téléphone ou de l’ordinateur de la personne qui ouvre le calendrier.
- Les cases déjà ouvertes sont mémorisées dans son navigateur. Si tu testes avec `#apercu`, cela ne change rien chez elle.
