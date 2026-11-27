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

   4. Une vidéo qui tourne en boucle comme un GIF, sans son (fichier .mp4 dans images/)
      { type: 'video', titre: 'Mon titre', video: 'images/ma-video.mp4', texte: 'Légende facultative.' },

   Facultatif sur n’importe quel jour : un lien avec un bouton
      lien: 'https://...', bouton: 'Voir l’expo'

   Astuces :
   - Pour aller à la ligne dans un texte, écris \n
   - Garde bien la virgule à la fin de chaque ligne.
   - Les apostrophes : utilise ’ (comme dans ce fichier) plutôt que '
   ===================================================================== */

const ANNEE = 2026;

const POUR = "Chaque jour, un peu de beau à partager";

const MESSAGE_BIENVENUE =
  "Bienvenue dans ton calendrier de l’Avent du beau.\n\n" +
  'Du 1er au 25 décembre, je partage avec toi chaque jour quelque chose que je trouve "beau" et qui me font penser à toi : une image, une musique, quelques mots.\n\n' +
  "Je te l'ai souvent dis, mais je le redis parce qu'il y a des choses qui doivent etre (re)dites. J'ai l'impression d'avoir redécouvert le beau. En moi, mais d'être en capacité de le voir de nouveau partout, depuis toi. Merci";

const CADEAUX = [
  /* 1 */ {
    type: "texte",
    titre: "Põe quanto És no Mínimo que Fazes, de Ricardo Reis",
    texte:
      "Para ser grande, sê inteiro: nada\n\n" +
      "Teu exagera ou exclui.\n\n" +
      "Sê todo em cada coisa. Põe quanto és\n\n" +
      "No mínimo que fazes.\n\n" +
      "Assim em cada lago a lua toda\n\n" +
      "Brilha, porque alta vive\n\n",
  },
  /* 2 */ {
    type: "texte",
    titre: "L’heure dorée",
    texte:
      "Vers 16 h en ce moment, je suis frappée tous les jours par le soleil bas qui rend tout doré : les façades, les visages, même les trottoirs.",
  },
  /* 3 */ {
    type: "image",
    titre: "Des formes et des couleurs",
    image: "images/rocher_3.jpeg",
    texte: "Pour commencer la journée en douceur.",
  },
  /* 4 */ {
    type: "texte",
    titre: "Un mot",
    texte:
      "Un mot que je trouve beau : Crepusculo. Il marche en français aussi. C'est un mot qui crépite un peu comme les bruit du bois dans une cheminée.",
  },
  /* 5 */ {
    type: "musique",
    titre: "Chega de saudade, Carlos Jobim",
    lien: "https://open.spotify.com/intl-fr/track/3vNwY4KaBRnJP4G6UBJPZH?si=adf35e7004044101",
    texte: "Une chanson qui veut mettre fin a la saudade.",
  },
  /* 6 */ {
    type: "texte",
    titre: "À ton tour",
    texte:
      "Trouve une chose belle sur ton chemin aujourd’hui, prends-la en photo et envoie-la-moi.\nLe partage marche dans les deux sens.",
  },
  /* 7 */ {
    type: "texte",
    titre: "Les choses simples",
    texte:
      "Le bruit d’une bouilloire, le pain chaud, un pull qui sort tout juste du sèche-linge.\nLe beau se cache aussi dans le banal.",
  },
  /* 8 */ {
    type: "texte",
    titre: "Le ciel d’hiver",
    texte:
      "En hiver, le ciel est plus bas, plus doux, plus changeant.\nLève la tête aujourd’hui : il ne sera plus jamais exactement le même.",
  },
  /* 9 */ {
    type: "texte",
    titre: "Un geste",
    texte: "",
  },
  /* 10 */ {
    type: "image",
    titre: "",
    image: "images/mer_1.jpeg",
    texte: "",
  },
  /* 11 */ {
    type: "texte",
    titre: "Rouler",
    texte:
      "Glisser dans une rue calme, l’air frais sur le visage, quelqu’un à côté qui rit.\nCertains bonheurs ont des roulettes.",
  },
  /* 12 */ {
    type: "musique",
    titre: "Gymnopédie n° 1, Satie",
    lien: "https://www.youtube.com/results?search_query=Satie+Gymnopedie+1",
    texte:
      "Une musique de plus de cent ans qui sonne toujours comme un dimanche matin.",
  },
  /* 13 */ {
    type: "texte",
    titre: "Le beau des autres",
    texte: "",
  },
  /* 14 */ {
    type: "texte",
    titre: "Les fenêtres allumées",
    texte:
      "J'aime prendre le metro 2, les metros qui sortent de terre, surtout le soir quand les appartements sont allumés et que l'on aperçoit des bouts de vies pour quelques instants.",
  },
  /* 15 */ {
    type: "texte",
    titre: "Fun fact",
    texte:
      "Petite, tous les mois de décembre on prennait la voiture et mes parents roulais sans s'arreter jusqu'à toulouse. On avait une voiture 9 places, une banquette pour mon frere et une pour moi. Autant je detestait la voiture, autant j'ai un souvenir doux de cette sensation d'être allongée sur ma banquete et voir les lumieres défiler et la sensation des pieds en chaussetes qui se posent sur le tapis de la voiture.",
  },
  /* 16 */ {
    type: "texte",
    titre: "Un défis",
    texte:
      "Prends le premier livre que tu vois, ouvre une page au hasard, ferme les yeux et pose ton doigt sur un mot. Dessine-le, et si tu as envie, envoie le moi pour que je fasse pareil.",
  },
  /* 17 */ {
    type: "image",
    titre: "Une composition",
    image: "images/traboule.jpeg",
    texte:
      "Cette traboule à Lyon que j'adore. Pour le simple plaisir des formes.",
  },
  /* 18 */ {
    type: "texte",
    titre: "Le silence du matin",
    texte:
      "Celui d’avant le réveil de la ville.\nIl a quelque chose de précieux.",
  },
  /* 19 */ {
    type: "musique",
    titre: "Suite pour violoncelle n° 1, Bach",
    lien: "https://www.youtube.com/results?search_query=Bach+suite+violoncelle+1+prelude",
    texte: "Un seul instrument, et pourtant tout y est.",
  },
  /* 20 */ {
    type: "texte",
    titre: "Les gens",
    texte:
      "Ce qu’il y a de plus beau, souvent, ce sont les gens.\nPense à trois personnes qui rendent ta vie plus belle. Tu fais partie des miennes.",
  },
  /* 21 */ {
    type: "texte",
    titre: "La nuit la plus longue",
    texte:
      "C’est le solstice d’hiver.\nÀ partir de demain, chaque jour aura un peu plus de lumière.",
  },
  /* 22 */ {
    type: "texte",
    titre: "Fait main",
    texte:
      "Une soupe, un dessin, un mot écrit à la main.\nFabriquer quelque chose soi-même, c’est créer du beau.",
  },
  /* 23 */ {
    type: "texte",
    titre: "Presque",
    texte:
      "Plus que deux cases.\nPrends le temps de revoir celles d’avant : laquelle as-tu préférée ?",
  },
  /* 24 */ {
    type: "musique",
    titre: "Nocturne op. 9 n° 2, Chopin",
    lien: "https://www.youtube.com/results?search_query=Chopin+Nocturne+op+9+no+2",
    texte: "Pour la veille de Noël, un peu de douceur.",
  },
  /* 25 */ {
    type: "video",
    titre: "Joyeux Noël",
    video: "images/calin.mp4",
    texte:
      "Vingt-cinq jours de beau partagé. Merci de les avoir ouverts avec moi.\nLe calendrier s’arrête ici, mais le partage, lui, continue.",
  },
];
