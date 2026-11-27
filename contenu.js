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
  "Salut Julie <3\nBienvenue dans ton calendrier de l’Avent du beau.\n\n" +
  'Du 1er au 25 décembre, je partage avec toi chaque jour quelque chose que je trouve "beau" et qui me fait penser à toi : une image, une musique, quelques mots.\n\n' +
  "Je te l'ai souvent dit, mais je le redis parce qu'il y a des choses qui doivent être (re)dites. J'ai l'impression d'avoir redécouvert le beau en moi, mais aussi d'être en capacité de le voir de nouveau partout, depuis toi. Merci.";

const CADEAUX = [
  /* 1 */ {
    type: "texte",
    titre: "Põe quanto És no Mínimo que Fazes, de Ricardo Reis",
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
    texte: "Envoutant, a écouter et laisser le coeur battre le rythme.",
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
    type: "texte",
    titre: "Un mot",
    texte:
      "Un mot que je trouve beau : Crepúsculo. Il marche en français aussi. C'est un mot qui crépite un peu comme le bruit du bois dans une cheminée.",
  },
  /* 6 */ {
    type: "texte",
    titre: "À ton tour",
    texte: "todo",
  },
  /* 7 */ {
    type: "texte",
    titre: "Les choses simples",
    texte: "todo",
  },
  /* 12 */ {
    type: "image",
    titre: "Les messages de la rue",
    image: "images/sitio_que_faz_falt.jpeg",
    texte: "Quand la rue nous rappele l'essentiel.",
  },
  /* 8 */ {
    type: "texte",
    titre: "Le ciel d’hiver",
    texte: "todo",
  },
  /* 9 */ {
    type: "texte",
    titre: "Un geste",
    texte: "todo",
  },
  /* 10 */ {
    type: "image",
    titre: "",
    image: "images/mer_1.jpeg",
    texte:
      "Cet endroit en Algarve et l'intensité de ce bleu, qui pourrait n'avoir ni fond ni fin.",
  },
  /* 11 */ {
    type: "texte",
    titre: "Velo",
    texte:
      "Rouler, l’air frais sur le visage, revoir les memes paysages qui changent toute l'année.\nLe vent qui fait bruit blanc et le cerveau qui reçoit le beau et la divagation.",
  },
  /* 13 */ {
    type: "image",
    titre: "Le beau des autres",
    image: "images/algo_bom.jpeg",
    texte:
      "J'aime les gens qui connaissent la valeur des petits gestes, même pour les inconues.",
  },
  /* 14 */ {
    type: "texte",
    titre: "Les fenêtres allumées",
    texte:
      "J'aime prendre le métro 2, les métros qui sortent de terre, surtout le soir quand les appartements sont allumés et que l'on aperçoit des bouts de vies pour quelques instants.",
  },
  /* 15 */ {
    type: "texte",
    titre: "Fun fact",
    texte:
      "Petite, tous les mois de décembre, on prenait la voiture et mes parents roulaient sans s'arrêter jusqu'à Toulouse. On avait une voiture 9 places, une banquette pour mon frère et une pour moi. Autant je détestais la voiture, autant j'ai un souvenir doux de cette sensation d'être allongée sur ma banquette et de voir les lumières défiler, et de la sensation des pieds en chaussettes qui se posent sur le tapis de la voiture.",
  },
  /* 16 */ {
    type: "texte",
    titre: "On partage un défi ?",
    texte:
      "Prends le premier livre que tu vois, ouvre une page au hasard, ferme les yeux et pose ton doigt sur un mot. Dessine-le, et si tu en as envie, envoie-le-moi pour que je fasse pareil.",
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
    texte: "Todo",
  },
  /* 19 */ {
    type: "musique",
    titre: "River, Ibeyi",
    lien: "https://open.spotify.com/intl-fr/track/0NbYHoDDqCgDmDFOzfLzAK?si=kwmBKZiaSsWTtq6CZx8Q1A&utm_source=copy-link&sci=spotify%3Acard-config%3A0trt2LjPv8zTJlp5OdpNd8&nd=1&dlsi=9a518c32ad364c83&autoplay_ok=1",
    texte:
      "Cette voix et les sens que peuvent prendre ce texte. Puis la fin, qaund le fais de pas comprendre nous concentre sur les effets sur le corps",
  },
  /* 20 */ {
    type: "texte",
    titre: "Les gens",
    texte: "todo",
  },
  /* 21 */ {
    type: "texte",
    titre: "La nuit la plus longue",
    texte:
      "J'aime me rappeler que cette nuit est le point de départ pour les journées qui se rallongent.",
  },
  /* 22 */ {
    type: "image",
    titre: "Les autocollants",
    image: "images/autocollant.jpeg",
    texte:
      "Ce que j'appelle les autocollants, une surprise qui surgit entre deux batiments, au fond d'une rue, comme si ça avait été collé la.",
  },
  /* 23 */ {
    type: "texte",
    titre: "Presque",
    texte: "todo",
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
    video: "images/calin.mp4",
    texte:
      "J'ai pris beaucoup de plaisir à faire ce calendrier, et j'espère du plus profond de moi qu'il t'a fait plaisir.\nJe te laisse avec ce câlin et la sensation qui va avec. Merci.",
  },
];
