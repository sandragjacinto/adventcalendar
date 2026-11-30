/* =====================================================================
   CONTENU DU CALENDRIER : c’est le seul fichier à modifier.
   =====================================================================

   Chaque jour est une ligne entre { }. Quatre types possibles :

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

const MESSAGE_BIENVENUE =
  "Salut Julie <3\nBienvenue dans ton calendrier de l’Avent.\n\n" +
  'Du 1er au 25 décembre, je partage avec toi chaque jour quelque chose que je trouve "beau" et qui me fait penser à toi : une image, une musique, quelques mots.\n\n' +
  "Je te l'ai souvent dit, mais je le redis parce qu'il y a des choses qui doivent être (re)dites. J'ai l'impression d'avoir redécouvert le beau en moi, mais aussi d'être en capacité de le voir de nouveau partout, depuis toi. Merci.";

const CADEAUX = [
  /* 1 */ {
    type: "texte",
    titre: "Para ser grande, sê inteiro: nada, de Ricardo Reis",
    texte:
      "Para ser grande, sê inteiro: nada\n" +
      "Teu exagera ou exclui.\n\n" +
      "Sê todo em cada coisa. Põe quanto és\n" +
      "No mínimo que fazes.\n\n" +
      "Assim em cada lago a lua toda\n" +
      "Brilha, porque alta vive\n",
  },
  /* 2 */ {
    type: "musique",
    titre: "La Vita, Beverly Glenn-Copeland",
    lien: "https://open.spotify.com/track/5967j43Fh9iAzscfmxipk8?si=SSWJb4bPRraSLTyJK6cXAw&utm_source=whatsapp&sci=spotify%3Acard-config%3A1blRs6uEMZMBdORRqBGPiJ",
    texte: "Envoûtant, à écouter et laisser le cœur battre le rythme.",
  },
  /* 3 */ {
    type: "image",
    titre: "Des formes et des couleurs",
    image: "images/rocher_3.jpeg",
    texte: 'De la texture et de la couleur, cette photo prise "chez moi".',
  },
  /* 4 */ {
    type: "texte",
    titre: "L’heure dorée",
    texte:
      "Je suis frappée tous les jours par le soleil bas qui rend tout doré : les façades, les visages, les trottoirs.\nJe relève la tête et inspire ce froid et ce beau.",
  },
  /* 5 */ {
    type: "image",
    titre: "Le ciel aujourd'hui",
    image: "images/hiver_nevoeiro.jpg",
    texte:
      'Le brouillard qui laisse deviner les immeubles. Les bâtiments, "la tête dans les nuages"',
  },
  /* 6 */ {
    type: "musique",
    titre: "The return to innocence lost, The Roots",
    lien: "https://open.spotify.com/intl-fr/track/4LopXpYv1Kz38jK1u4tVa3?si=2f90cce904cf4599",
    texte:
      "Ce titre qui m'a fait découvrir Ursula Rucker et la poésie spoken words par la suite.",
  },
  /* 7 */ {
    type: "image",
    titre: "La mélancolie",
    image: "images/upside_down.jpeg",
    texte:
      "Tu le sais, je trouve la mélancolie belle, elle fait partie de ces émotions qui rappellent l'importance des choses",
  },
  /* 8 */ {
    type: "texte",
    titre: "Un mot",
    texte:
      "Crepúsculo. Il marche en français aussi. C'est un mot qui crépite un peu comme le bruit du bois dans une cheminée.",
  },
  /* 9 */ {
    type: "image",
    titre: "Les messages de la rue",
    image: "images/sitio_que_faz_falt.jpeg",
    texte: "Quand la rue nous rappelle l'essentiel.",
  },
  /* 10 */ {
    type: "texte",
    titre: "Vélo",
    texte:
      "Rouler, l’air frais sur le visage, revoir les mêmes paysages qui changent toute l'année.\nLe vent qui fait bruit blanc et le cerveau qui reçoit le beau et la divagation.",
  },
  /* 11 */ {
    type: "image",
    titre: "L'eau",
    image: "images/mer_1.jpeg",
    texte:
      "Cet endroit en Algarve et l'intensité de ce bleu, qui pourrait n'avoir ni fond ni fin.",
  },
  /* 12 */ {
    type: "musique",
    titre: "River, Ibeyi",
    lien: "https://open.spotify.com/intl-fr/track/0NbYHoDDqCgDmDFOzfLzAK?si=kwmBKZiaSsWTtq6CZx8Q1A&utm_source=copy-link&sci=spotify%3Acard-config%3A0trt2LjPv8zTJlp5OdpNd8&nd=1&dlsi=9a518c32ad364c83&autoplay_ok=1",
    texte:
      "Cette voix et les sens que peut prendre ce texte. Puis la fin, quand le fait de pas comprendre nous concentre sur les effets sur le corps",
  },
  /* 13 */ {
    type: "image",
    titre: "L'humour",
    image: "images/humour.jpg",
    texte:
      "L'humour comme source de vérité. L'autodérision. L'humour qui s'exprime partout. La moquerie avec tendresse.",
  },
  /* 14 */ {
    type: "texte",
    titre: "Les fenêtres allumées",
    texte:
      "J'aime prendre le métro 2, les métros qui sortent de terre, surtout le soir quand les appartements sont allumés et que l'on aperçoit des bouts de vies pour quelques instants.",
  },
  /* 15 */ {
    type: "image",
    titre: "Le beau des autres",
    image: "images/algo_bom.jpeg",
    texte:
      "J'aime les gens qui connaissent la valeur des petits gestes, même pour les inconnues.",
  },
  /* 16 */ {
    type: "texte",
    titre: "Fun fact",
    texte:
      "Petite, tous les mois de décembre, on prenait la voiture et mes parents roulaient sans s'arrêter jusqu'à Toulouse. On avait une voiture 9 places, une banquette pour mon frère et une pour moi. Autant je détestais la voiture, autant j'ai un souvenir doux de cette sensation d'être allongée sur ma banquette et de voir les lumières défiler, et de la sensation des pieds en chaussettes qui se posent sur le tapis de la voiture.",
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
    titre: "On partage un défi ?",
    texte:
      "Prends le premier livre que tu vois, ouvre une page au hasard, ferme les yeux et pose ton doigt sur un mot. Dessine-le, et si tu en as envie, envoie-le-moi pour que je fasse pareil.",
  },
  /* 19 */ {
    type: "image",
    titre: "Les magasins de tissus",
    image: "images/tissus.jpg",
    texte:
      "Souvent étroits, on passe, on touche les tissus, on plonge dans la matière et la couleur. Ils me donnent toujours envie d'apprendre à coudre",
  },
  /* 20 */ {
    type: "musique",
    titre: "Children's Poem, Ursula Rucker",
    lien: "https://open.spotify.com/intl-fr/track/715jGBwbQAlMWSND4iWyfh?si=4e8635f56e2a4c57",
    texte: "Avec cet album j'ai découvert le Slam politique.",
  },
  /* 21 */ {
    type: "texte",
    titre: "L'hiver",
    texte:
      "J'aime me rappeler que le début de l'hiver est le point de départ pour les journées qui se rallongent.",
  },
  /* 22 */ {
    type: "image",
    titre: "Les autocollants",
    image: "images/autocollant.jpeg",
    texte:
      "Ce que j'appelle les autocollants, une surprise qui surgit entre deux bâtiments, au fond d'une rue, comme si ça avait été collé là.",
  },
  /* 23 */ {
    type: "texte",
    titre: "Pensée",
    texte:
      "Nous sommes à deux jours de Noël, à deux jours de la fin de ce calendrier. De là où je suis (dans le temps, je veux dire) je ne sais pas comment tu vas recevoir ce cadeau. Si tu vas avoir envie de découvrir chaque jour ou si tu vas préférer laisser pour plus tard. Aujourd'hui je te laisse ces quelques mots, car c'est toujours aussi précieux, pour moi, cet espace où on peut se mettre à cœur ouvert et être entière et avoir confiance que l'autre saura lire entre les lignes, dessiner sa limite et recevoir ce qu'elle peut/ sait/ a envie. Précieux de savoir que mon entièreté peut ne pas écraser la tienne.",
  },
  /* 24 */ {
    type: "musique",
    titre: "Chega de saudade, Carlos Jobim",
    lien: "https://open.spotify.com/intl-fr/track/3vNwY4KaBRnJP4G6UBJPZH?si=adf35e7004044101",
    texte: "Une chanson qui veut mettre fin à la saudade.",
  },
  /* 25 */ {
    type: "video",
    titre: "Joyeux Noël",
    video: "images/galaxie_calin_timing.gif",
    texte:
      "J'ai pris beaucoup de plaisir à faire ce calendrier, et j'espère du plus profond de moi qu'il t'a fait plaisir.\nJe te laisse avec ce câlin et la sensation qui va avec. Merci.",
  },
];
