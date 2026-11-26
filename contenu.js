/* =====================================================================
   CONTENU DU CALENDRIER : c’est le seul fichier à modifier.
   =====================================================================

   Chaque jour est une ligne entre { }. Trois types possibles :

   1. Du texte
      { type: 'texte', titre: 'Mon titre', texte: 'Mon message.' },

   2. Une image (mets le fichier dans le dossier images/)
      { type: 'image', titre: 'Mon titre', image: 'images/jour-03.jpg', texte: 'Légende facultative.' },

   3. Une musique (lien YouTube, Spotify ou Deezer : le lecteur s’affiche
      directement dans la page ; pour les autres sites, un bouton s’affiche)
      { type: 'musique', titre: 'Mon titre', lien: 'https://open.spotify.com/track/...', texte: 'Pourquoi je l’aime.' },

   Facultatif sur n’importe quel jour : un lien avec un bouton
      lien: 'https://...', bouton: 'Voir l’expo'

   Astuces :
   - Pour aller à la ligne dans un texte, écris \n
   - Garde bien la virgule à la fin de chaque ligne.
   - Les apostrophes : utilise ’ (comme dans ce fichier) plutôt que '
   ===================================================================== */

const ANNEE = 2026;

const POUR = 'Chaque jour, un peu de beau à partager';

const MESSAGE_BIENVENUE =
  'Bienvenue dans ton calendrier de l’Avent du beau.\n\n' +
  'Du 1er au 25 décembre, je partage avec toi chaque jour quelque chose que je trouve beau : une image, une musique, quelques mots.\n\n' +
  'Une seule case s’ouvre par jour, il faudra donc revenir demain pour la suivante. Celles que tu as déjà ouvertes restent là, tu peux les revoir quand tu veux.\n\n' +
  'Et si toi aussi tu croises quelque chose de beau, partage-le-moi.';

const CADEAUX = [
  /* 1 */  { type: 'texte', titre: 'Pour commencer', texte: 'Le beau, ce n’est pas forcément grand. C’est une lumière sur un mur, un rire dans la rue, une chanson au bon moment.\nPendant 25 jours, je t’en offre un petit morceau.' },
  /* 2 */  { type: 'texte', titre: 'L’heure dorée', texte: 'Vers 16 h en décembre, le soleil bas rend tout doré : les façades, les visages, même les trottoirs.\nCe soir, regarde dehors au bon moment.' },
  /* 3 */  { type: 'image', titre: 'Des formes et des couleurs', image: 'images/exemple-1.svg', texte: 'Pour commencer la journée en douceur.' },
  /* 4 */  { type: 'texte', titre: 'Un mot', texte: 'Un mot que je trouve beau : « flâner ».\nMarcher sans but, juste pour regarder.' },
  /* 5 */  { type: 'musique', titre: 'Clair de lune, Debussy', lien: 'https://www.youtube.com/results?search_query=Debussy+Clair+de+lune', texte: 'Quelques minutes de piano pour ralentir. À écouter les yeux fermés, ou en regardant par la fenêtre.' },
  /* 6 */  { type: 'texte', titre: 'À ton tour', texte: 'Trouve une chose belle sur ton chemin aujourd’hui, prends-la en photo et envoie-la-moi.\nLe partage marche dans les deux sens.' },
  /* 7 */  { type: 'texte', titre: 'Les choses simples', texte: 'Le bruit d’une bouilloire, le pain chaud, un pull qui sort tout juste du sèche-linge.\nLe beau se cache aussi dans le banal.' },
  /* 8 */  { type: 'texte', titre: 'Le ciel d’hiver', texte: 'En hiver, le ciel est plus bas, plus doux, plus changeant.\nLève la tête aujourd’hui : il ne sera plus jamais exactement le même.' },
  /* 9 */  { type: 'texte', titre: 'Un geste', texte: 'Tenir une porte, laisser passer, sourire à quelqu’un qu’on ne connaît pas.\nLes gestes gentils, c’est du beau qu’on fabrique soi-même.' },
  /* 10 */ { type: 'image', titre: 'Rose, bleu, jaune', image: 'images/exemple-2.svg', texte: 'Les trois couleurs de ce calendrier. Parce qu’elles vont bien ensemble.' },
  /* 11 */ { type: 'texte', titre: 'Rouler', texte: 'Glisser dans une rue calme, l’air frais sur le visage, quelqu’un à côté qui rit.\nCertains bonheurs ont des roulettes.' },
  /* 12 */ { type: 'musique', titre: 'Gymnopédie n° 1, Satie', lien: 'https://www.youtube.com/results?search_query=Satie+Gymnopedie+1', texte: 'Une musique de plus de cent ans qui sonne toujours comme un dimanche matin.' },
  /* 13 */ { type: 'texte', titre: 'Le beau des autres', texte: 'Demande à quelqu’un aujourd’hui ce qu’il trouve beau.\nLes réponses sont souvent surprenantes.' },
  /* 14 */ { type: 'texte', titre: 'Les fenêtres allumées', texte: 'À la tombée de la nuit, les fenêtres éclairées des immeubles.\nChacune raconte une histoire qu’on ne connaîtra jamais.' },
  /* 15 */ { type: 'texte', titre: 'Un parfum', texte: 'Les clémentines qu’on épluche, la cannelle, le sapin.\nDécembre a une odeur.' },
  /* 16 */ { type: 'texte', titre: 'Une première page', texte: 'Prends un livre que tu as aimé et relis seulement sa première page.\nJuste pour le plaisir des mots.' },
  /* 17 */ { type: 'image', titre: 'Une composition', image: 'images/exemple-3.svg', texte: 'Pour le simple plaisir des formes.' },
  /* 18 */ { type: 'texte', titre: 'Le silence du matin', texte: 'Celui d’avant le réveil de la ville.\nIl a quelque chose de précieux.' },
  /* 19 */ { type: 'musique', titre: 'Suite pour violoncelle n° 1, Bach', lien: 'https://www.youtube.com/results?search_query=Bach+suite+violoncelle+1+prelude', texte: 'Un seul instrument, et pourtant tout y est.' },
  /* 20 */ { type: 'texte', titre: 'Les gens', texte: 'Ce qu’il y a de plus beau, souvent, ce sont les gens.\nPense à trois personnes qui rendent ta vie plus belle. Tu fais partie des miennes.' },
  /* 21 */ { type: 'texte', titre: 'La nuit la plus longue', texte: 'C’est le solstice d’hiver.\nÀ partir de demain, chaque jour aura un peu plus de lumière.' },
  /* 22 */ { type: 'texte', titre: 'Fait main', texte: 'Une soupe, un dessin, un mot écrit à la main.\nFabriquer quelque chose soi-même, c’est créer du beau.' },
  /* 23 */ { type: 'texte', titre: 'Presque', texte: 'Plus que deux cases.\nPrends le temps de revoir celles d’avant : laquelle as-tu préférée ?' },
  /* 24 */ { type: 'musique', titre: 'Nocturne op. 9 n° 2, Chopin', lien: 'https://www.youtube.com/results?search_query=Chopin+Nocturne+op+9+no+2', texte: 'Pour la veille de Noël, un peu de douceur.' },
  /* 25 */ { type: 'texte', titre: 'Joyeux Noël', texte: 'Vingt-cinq jours de beau partagé. Merci de les avoir ouverts avec moi.\nLe calendrier s’arrête ici, mais le partage, lui, continue.' },
];
