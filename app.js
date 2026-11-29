/* Fonctionnement du calendrier. Le contenu se modifie dans contenu.js */

const $ = (id) => document.getElementById(id);
const CLE_VUES = 'avent-' + ANNEE + '-vues';
const COULEURS = ['c-jaune', 'c-rose', 'c-bleu', 'c-pale'];

function lireVues() {
  try { return new Set(JSON.parse(localStorage.getItem(CLE_VUES) || '[]')); } catch (e) { return new Set(); }
}
function marquerVue(j) {
  const vues = lireVues(); vues.add(j);
  try { localStorage.setItem(CLE_VUES, JSON.stringify([...vues])); } catch (e) {}
}

function enApercu() { return location.hash.indexOf('#apercu') === 0; }
function vueGrille() { return /grille$/.test(location.hash); }
function changerVue(grille) {
  const p = enApercu();
  location.hash = grille ? (p ? 'apercu-grille' : 'grille') : (p ? 'apercu' : '');
}

/* 0 = avant le 1er décembre, 1–25 = jour en cours, 26 = après Noël */
function jourActuel() {
  if (enApercu()) return 26;
  const n = new Date();
  const a = n.getFullYear(), m = n.getMonth(), d = n.getDate();
  if (a > ANNEE) return 26;
  if (a < ANNEE || m < 11) return 0;
  return d > 25 ? 26 : d;
}
function joursAvantDebut() {
  const n = new Date();
  const auj = new Date(n.getFullYear(), n.getMonth(), n.getDate());
  return Math.round((new Date(ANNEE, 11, 1) - auj) / 86400000);
}
const nomJour = (j) => (j === 1 ? '1er' : String(j));
function dateLongue(j) {
  let s = new Date(ANNEE, 11, j).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  if (j === 1) s = s.replace(/ 1 /, ' 1er ');
  return s;
}
const majuscule = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* Un jour voisin n'est proposé que s'il a déjà été ouvert (la case Départ est toujours accessible) */
function accessible(k, vues) {
  return k === 0 || (k >= 1 && k <= 25 && k <= jourActuel() && vues.has(k));
}
function svgChevron(sens) {
  return '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="' + (sens === 'prec' ? 'M10 3L5 8l5 5' : 'M6 3l5 5-5 5') + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
const nomCourt = (k) => (k === 0 ? 'départ' : nomJour(k) + ' décembre');

let afficheJour = -1;
let focusPied = null;
let choisi = null;
let vientDOuvrir = false;

function rendre() {
  const jour = jourActuel();
  if (jour !== afficheJour) { choisi = jour === 0 ? 0 : Math.min(jour, 25); afficheJour = jour; }
  const vues = lireVues();
  const grille = vueGrille();
  $('vue-jour').hidden = grille;
  $('vue-grille').hidden = !grille;
  $('lien-vue').textContent = grille ? 'Retour au jour' : 'Toutes les cases';
  if (grille) rendreGrille(jour, vues); else rendreJour(jour, vues);
}

/* Reconnaît YouTube, Spotify et Deezer pour afficher un lecteur intégré */
function lecteurIntegre(url) {
  const yt = (id) => (id ? { genre: 'video', src: 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) } : null);
  try {
    const u = new URL(url);
    const h = u.hostname.replace(/^(www|m)\./, '');
    let m;
    if (h === 'youtu.be') return yt(u.pathname.slice(1));
    if (h === 'youtube.com' || h === 'music.youtube.com') {
      if (u.searchParams.get('v')) return yt(u.searchParams.get('v'));
      m = u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]+)/);
      if (m) return yt(m[1]);
    }
    if (h === 'open.spotify.com') {
      m = u.pathname.match(/(track|album|playlist|episode|show)\/(\w+)/);
      if (m) return { genre: (m[1] === 'track' || m[1] === 'episode') ? 'court' : 'long', src: 'https://open.spotify.com/embed/' + m[1] + '/' + m[2] };
    }
    if (h === 'deezer.com') {
      m = u.pathname.match(/(track|album|playlist)\/(\d+)/);
      if (m) return { genre: m[1] === 'track' ? 'court' : 'long', src: 'https://widget.deezer.com/widget/auto/' + m[1] + '/' + m[2] };
    }
  } catch (e) {}
  return null;
}

function contenu(c, parent) {
  const p = (classe, texte) => {
    const el = document.createElement('p');
    el.className = classe; el.textContent = texte;
    return el;
  };

  if (c.type === 'image' && c.image) {
    const fig = document.createElement('figure');
    fig.className = 'media';
    const img = new Image();
    img.src = c.image;
    img.alt = c.alt || c.titre || '';
    img.onerror = () => fig.replaceChildren(p('manquant', 'Image introuvable : ' + c.image + '. Vérifie le nom du fichier (majuscules comprises).'));
    fig.append(img);
    parent.append(fig);
    if (c.texte) parent.append(p('legende', c.texte));
  } else if (c.type === 'video' && c.video) {
    /* Vidéo qui se lit comme un GIF : automatique, en boucle, sans son */
    const fig = document.createElement('figure');
    fig.className = 'media';
    const v = document.createElement('video');
    v.muted = true;
    v.setAttribute('muted', '');
    v.autoplay = true;
    v.loop = true;
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.preload = 'auto';
    v.setAttribute('aria-label', c.alt || c.titre || '');
    v.onerror = () => fig.replaceChildren(p('manquant', 'Vidéo introuvable : ' + c.video + '. Vérifie le nom du fichier (majuscules comprises).'));
    v.src = c.video;
    fig.append(v);
    parent.append(fig);
    if (c.texte) parent.append(p('legende', c.texte));
  } else if (c.texte) {
    parent.append(p('texte', c.texte));
  }

  if (c.type === 'musique' && c.lien) {
    const l = lecteurIntegre(c.lien);
    if (l) {
      const w = document.createElement('div');
      w.className = 'lecteur lecteur-' + l.genre;
      const f = document.createElement('iframe');
      f.src = l.src;
      f.title = c.titre || 'Lecteur de musique';
      f.loading = 'lazy';
      f.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
      f.setAttribute('allowfullscreen', '');
      w.append(f);
      parent.append(w);
    }
  }

  if (c.lien) {
    const a = document.createElement('a');
    a.className = 'bouton-lien';
    a.href = c.lien;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = c.bouton || (c.type === 'musique' ? 'Écouter' : 'Ouvrir le lien');
    const d = document.createElement('div');
    d.append(a);
    parent.append(d);
  }
}

function rendreJour(jour, vues) {
  const corps = $('cad-corps');
  const cadeau = $('cadeau');
  corps.innerHTML = '';
  cadeau.classList.toggle('revele', vientDOuvrir);
  vientDOuvrir = false;

  if (choisi === 0) {
    /* Case « Départ » : le message de bienvenue, visible à tout moment */
    $('scene').dataset.v = '0';
    if (jour === 0) {
      const n = joursAvantDebut();
      $('gros').textContent = n;
      $('mois').textContent = n === 1 ? 'jour avant le début' : 'jours avant le début';
      $('cad-date').textContent = 'Bientôt';
    } else {
      $('gros').textContent = '0';
      $('mois').textContent = 'départ';
      $('cad-date').textContent = 'Case 0';
    }
    $('cad-titre').textContent = 'Le départ';
    $('cad-titre').hidden = false;
    messageDepart(corps, jour === 0);
    $('cad-ouvrir').hidden = true;
  } else {
    const j = choisi;
    const c = CADEAUX[j - 1];
    $('scene').dataset.v = String(j % 3);
    $('gros').textContent = j;
    $('mois').textContent = 'décembre';
    $('cad-date').textContent = j === jour ? 'Aujourd’hui, ' + dateLongue(j) : majuscule(dateLongue(j));

    if (vues.has(j)) {
      $('cad-titre').textContent = c.titre;
      $('cad-titre').hidden = false;
      contenu(c, corps);
      $('cad-ouvrir').hidden = true;
    } else {
      /* Case pas encore ouverte : juste la date et le bouton « Découvrir » */
      $('cad-titre').textContent = '';
      $('cad-titre').hidden = true;
      const b = $('cad-ouvrir');
      b.hidden = false;
      b.onclick = () => { marquerVue(j); vientDOuvrir = true; rendre(); };
    }
  }

  const f = $('frise');
  f.innerHTML = '';
  const d = document.createElement('button');
  d.type = 'button';
  d.className = 'puce depart';
  d.textContent = '0';
  d.setAttribute('aria-label', 'Départ : le message de bienvenue');
  if (choisi === 0) { d.classList.add('choisie'); d.setAttribute('aria-current', 'date'); }
  d.onclick = () => { choisi = 0; rendre(); };
  f.append(d);
  for (let j = 1; j <= 25; j++) {
    const dispo = jour >= j;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'puce ' + COULEURS[(j - 1) % COULEURS.length];
    b.textContent = j;
    if (!dispo) b.classList.add('future');
    else if (!vues.has(j)) b.classList.add('nouvelle');
    if (j === choisi) { b.classList.add('choisie'); b.setAttribute('aria-current', 'date'); }
    b.setAttribute('aria-label', nomJour(j) + ' décembre' + (dispo ? '' : ', pas encore disponible'));
    b.onclick = () => {
      if (!dispo) return refuser(b, j);
      choisi = j; rendre();
    };
    f.append(b);
  }
  const sel = f.querySelector('.choisie');
  if (sel && f.scrollWidth > f.clientWidth) f.scrollLeft = sel.offsetLeft - f.clientWidth / 2 + sel.offsetWidth / 2;

  /* En bas du jour : aller au jour précédent / suivant, mêmes règles que dans la vue grille */
  const pied = $('pied-jour');
  pied.innerHTML = '';
  const pas = (k, sens) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pas ' + sens;
    b.setAttribute('aria-label', (sens === 'prec' ? 'Jour précédent : ' : 'Jour suivant : ') + nomCourt(k));
    const ch = '<span class="chevron" aria-hidden="true">' + svgChevron(sens) + '</span>';
    const txt = '<span>' + majuscule(nomCourt(k)) + '</span>';
    b.innerHTML = sens === 'prec' ? ch + txt : txt + ch;
    b.onclick = () => {
      choisi = k; focusPied = sens; rendre();
      const doux = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: doux ? 'smooth' : 'auto' });
    };
    return b;
  };
  if (choisi - 1 >= 0 && accessible(choisi - 1, vues)) pied.append(pas(choisi - 1, 'prec'));
  if (choisi + 1 <= 25 && accessible(choisi + 1, vues)) pied.append(pas(choisi + 1, 'suiv'));
  pied.hidden = !pied.children.length;
  if (focusPied) {
    const cible = pied.querySelector('.' + focusPied) || pied.querySelector('.pas');
    if (cible) cible.focus({ preventScroll: true });
    focusPied = null;
  }
}

function rendreGrille(jour, vues) {
  const b = $('bandeau');
  b.innerHTML = '';
  const p = document.createElement('p');
  if (jour === 0) {
    const n = joursAvantDebut();
    p.textContent = n === 1
      ? 'Patience… La première case s’ouvre demain, le 1er décembre.'
      : 'Patience… La première case s’ouvrira le 1er décembre, dans ' + n + ' jours.';
    b.append(p);
  } else if (jour <= 25) {
    p.textContent = 'Nous sommes le ' + nomJour(jour) + ' décembre.';
    const btn = document.createElement('button');
    btn.className = 'bouton'; btn.textContent = 'Ouvrir la case du jour';
    btn.onclick = () => ouvrir(jour);
    b.append(p, btn);
  } else {
    p.textContent = 'Toutes les cases sont ouvertes. Tu peux revoir chaque partage quand tu veux.';
    b.append(p);
  }

  const g = $('grille');
  g.innerHTML = '';
  const dep = document.createElement('button');
  dep.className = 'porte depart';
  dep.setAttribute('aria-label', 'Départ : le message de bienvenue');
  const ds = document.createElement('span');
  ds.className = 'num'; ds.textContent = 'Départ';
  dep.append(ds);
  dep.onclick = () => ouvrir(0);
  g.append(dep);
  for (let j = 1; j <= 25; j++) {
    const ouverte = jour >= j;
    const btn = document.createElement('button');
    btn.className = 'porte ' + COULEURS[(j - 1) % COULEURS.length];
    if (!ouverte) btn.classList.add('verrouillee');
    if (ouverte && vues.has(j)) btn.classList.add('vue');
    if (j === jour) btn.classList.add('aujourdhui');
    btn.setAttribute('aria-label', 'Case du ' + nomJour(j) + ' décembre' +
      (ouverte ? (vues.has(j) ? ', déjà ouverte' : ', disponible') : ', pas encore disponible'));
    const s = document.createElement('span');
    s.className = 'num'; s.textContent = j;
    btn.append(s);
    btn.onclick = () => ouverte ? ouvrir(j) : refuser(btn, j);
    g.append(btn);
  }
}

function refuser(el, j) {
  el.classList.remove('secoue'); void el.offsetWidth; el.classList.add('secoue');
  toast('Patience ! Celle-ci s’ouvrira le ' + nomJour(j) + ' décembre.');
}

let minuteurToast;
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('visible');
  clearTimeout(minuteurToast);
  minuteurToast = setTimeout(() => t.classList.remove('visible'), 2600);
}

let dernierFocus = null;
function messageDepart(parent, avantDebut) {
  const intro = document.createElement('p');
  intro.className = 'intro'; intro.textContent = MESSAGE_BIENVENUE;
  parent.append(intro);
  if (avantDebut) {
    const t = document.createElement('p');
    t.className = 'texte';
    t.textContent = 'Le premier partage arrive le 1er décembre, puis un nouveau chaque jour, jusqu’à Noël.';
    parent.append(t);
  }
}

function ouvrir(j) {
  const c = CADEAUX[j - 1];
  const carte = $('carte');
  carte.innerHTML = '';
  const fermer = document.createElement('button');
  fermer.className = 'fermer'; fermer.setAttribute('aria-label', 'Fermer'); fermer.textContent = '×';
  fermer.onclick = fermerCarte;
  const date = document.createElement('p');
  date.className = 'date-carte'; date.textContent = j === 0 ? 'Case 0' : majuscule(dateLongue(j));
  /* Chevrons vers le jour précédent / suivant, seulement s'ils ont déjà été ouverts */
  const vues = lireVues();
  const actif = document.activeElement;
  let aFocus = fermer;
  const fleche = (k, sens) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chevron ' + sens;
    b.setAttribute('aria-label', (sens === 'prec' ? 'Jour précédent : ' : 'Jour suivant : ') + nomCourt(k));
    b.innerHTML = svgChevron(sens);
    b.onclick = () => ouvrir(k);
    if (actif && actif.classList && actif.classList.contains(sens)) aFocus = b;
    return b;
  };
  if (j - 1 >= 0 && accessible(j - 1, vues)) date.prepend(fleche(j - 1, 'prec'));
  if (j + 1 <= 25 && accessible(j + 1, vues)) date.append(fleche(j + 1, 'suiv'));
  const focusApres = aFocus;
  const fili = document.createElement('div');
  fili.className = 'filigrane';
  fili.dataset.v = String(j % 3);
  fili.innerHTML = '<span class="forme f1"></span><span class="forme f2"></span><span class="forme f3"></span>';
  const zone = document.createElement('div');
  zone.className = 'filigrane-zone';
  zone.setAttribute('aria-hidden', 'true');
  zone.append(fili);
  carte.append(zone, fermer, date);
  if (j === 0) {
    const h = document.createElement('h2');
    h.id = 'titre-carte'; h.textContent = 'Le départ';
    carte.append(h);
    messageDepart(carte, jourActuel() === 0);
    afficherCarte(focusApres);
    return;
  }
  const h = document.createElement('h2');
  h.id = 'titre-carte'; h.textContent = c.titre;
  carte.append(h);
  contenu(c, carte);
  afficherCarte(focusApres);
  marquerVue(j);
}
function afficherCarte(aFocus) {
  /* On ne retient l'élément d'origine qu'à la première ouverture (pas en passant d'un jour à l'autre) */
  if (!$('voile').classList.contains('visible')) dernierFocus = document.activeElement;
  $('voile').classList.add('visible');
  document.body.style.overflow = 'hidden';
  $('carte').scrollTop = 0;
  aFocus.focus();
}
function fermerCarte() {
  $('voile').classList.remove('visible');
  document.body.style.overflow = '';
  rendre();
  if (dernierFocus && document.body.contains(dernierFocus)) dernierFocus.focus();
}

$('voile').addEventListener('click', (e) => { if (e.target.id === 'voile') fermerCarte(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('voile').classList.contains('visible')) fermerCarte(); });
$('lien-vue').onclick = () => changerVue(!vueGrille());
window.addEventListener('hashchange', rendre);

/* Si l'app reste ouverte après minuit, la nouvelle case apparaît */
document.addEventListener('visibilitychange', () => { if (!document.hidden && jourActuel() !== afficheJour) rendre(); });
setInterval(() => { if (jourActuel() !== afficheJour && !$('voile').classList.contains('visible')) rendre(); }, 60000);

rendre();
