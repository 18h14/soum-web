/* =====================================================================
   TON FICHIER À MODIFIER

   1. Tes contacts : remplis SITE. Une ligne vide ne s'affiche pas.
   2. Ta boutique : les prix sont dans SERVICES, plus bas dans le fichier.
      Les étapes du suivi sont dans ETAPES, les avis fixes dans AVIS.
      Ton identité de vendeur et ton PayPal sont dans SITE, juste en dessous.
   3. Un nouveau projet : copie le MODÈLE, colle-le en haut de PROJETS,
      change les textes. La vitrine, l'index, l'étude de cas, les catégories
      et le « projet suivant » se créent tout seuls.

   MODÈLE
   {
     id: "mon-projet",              sans espace ni accent
     nom: "Mon projet", categorie: "Web", etat: "En ligne",
     phrase: "Une phrase courte.",
     annonce: "",                   facultatif : un message en bandeau, « ça arrive bientôt » par exemple
     type: "Site vitrine", role: "Direction artistique", lien: "https://...", lienTexte: "Voir le site",
     fond: "#0b0820", texte: "#ffffff", palette: ["#0b0820", "#2417ff"],
     image: "img/mon-projet-1.webp",    grande image, 1600 x 1000 conseillé
     imageMobile: "",                   la même en vertical, 900 x 1400, facultatif
     image2: "img/mon-projet-2.webp",   détail, 1200 x 900 conseillé
     ecran: "", legende: "",            capture d'écran, facultatif
     captures: [["img/a.webp", "img/a-m.webp", "Ce qu'on voit."]],   plusieurs captures : grande, version téléphone, texte
     contexte: "...",
     objectifs: ["...", "..."],
     etapes: [["Titre", "Explication"], ["Titre", "Explication"]],
     outils: ["...", "..."],
     resultat: "..."
   },
   ===================================================================== */

const SITE = {
  mail: "westsoum@gmail.com",
  /* L'adresse que tu donnes à tes clients. Elle sert à fabriquer les liens de suivi.
     Change-la si tu mets un jour le site ailleurs. */
  adresse: "https://18h14.github.io/soum-web/",
  /* Commandes en pause. Tant que ce texte est rempli, on peut regarder la boutique mais pas commander.
     Pour ouvrir les ventes : remplis d'abord "vendeur" plus bas, puis écris pause: "" */
  pause: "Les commandes ouvrent bientôt. En attendant, regarde les services et les prix.",
  /* PayPal. paypalNom est le nom que le client voit au moment de payer.
     paypalQR est ton QR code : lien = l'adresse cachée dans le code, image = le dessin à scanner.
     Un client peut payer seulement quand TU as confirmé sa commande dans l'atelier.
     Pour retirer ce paiement, vide "lien".
     Facultatif : paypal est la fin de ton lien PayPal.Me. Pour paypal.me/monnom, écris "monnom".
     Si tu le remplis, il remplace le QR code et le bon montant s'écrit tout seul. */
  paypalNom: "Abyss Mowgli",
  paypalQR: { lien: "https://www.paypal.com/qrcodes/p2pqrc/BVZS9CH8PRWQW", image: "img/paypal-qr.png" },
  paypal: "",
  /* Obligatoire avant de vendre. Une ligne vide ne s'affiche pas, et la page légale dit ce qui manque.
     N'écris ici que de vraies infos : c'est ce qui dit au client qui il paie. */
  vendeur: {
    commercial: "Soum West", // le nom que tu montres, ton nom de studio
    nom: "",               // ton prénom et ton nom officiels, suivis de "EI" si tu es entrepreneur individuel
    statut: "",            // exemple : "Entrepreneur individuel, micro-entreprise"
    adresse: "",
    telephone: "",
    immatriculation: "",   // SIRET, et RCS ou RNE
    tva: "",               // numéro de TVA, ou "TVA non applicable, article 293 B du CGI"
    mediateur: ""          // nom et site de ton médiateur de la consommation
  },
  hebergeur: {
    nom: "GitHub, Inc., pour le service GitHub Pages",
    adresse: "88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis",
    contact: "support.github.com"
  },
  /* lien = une page à ouvrir. copie = un pseudo que le visiteur copie d'un clic. */
  reseaux: [
    { nom: "Instagram", lien: "https://www.instagram.com/soumqvv" },
    { nom: "X", lien: "https://x.com/soumqv" },
    { nom: "Discord", copie: "18h14" },
    { nom: "GitHub", lien: "https://github.com/18h14" },
    { nom: "TikTok", lien: "" }
  ]
};

const PROJETS = [
{
  id: "west-studio", nom: "West Studio", categorie: "Web", etat: "En cours",
  phrase: "Un studio web à trois, qui part de zéro.",
  annonce: "C'est mon projet majeur du moment, et il est en cours. Le nom et le logo sont là, les premiers sites arrivent.",
  type: "Studio web", role: "Fondateur, direction artistique, formation", lien: "",
  fond: "#120a7a", texte: "#eef0ff", palette: ["#2417ff","#ffb8d9","#e6ebf1","#0b0820"],
  image: "img/west-1.webp", imageMobile: "img/west-m.webp", image2: "img/west-2.webp",
  scene: "west", /* Mao saute sur le titre et tape le W : le code est dans west.js */
  ecran: "img/west-studio.gif", legende: "Le logo animé. Trois barres, une par personne.",
  contexte: "West Studio, c'est une petite équipe de trois. J'apprends à deux collègues à créer des sites web avec l'IA, puis on en fera pour de vrais clients.",
  objectifs: [
    "Que chacun crée et publie son propre site",
    "Réaliser un premier site pour une vraie cliente",
    "Trouver ensuite un premier client payant"
  ],
  etapes: [
    ["Former","On installe les outils, puis chacun fait un site où il se présente."],
    ["Signer","Un W en trois barres qui montent. On lit la lettre, on voit l'équipe."],
    ["Se lancer","Un premier site pour une cliente, puis on part en chercher d'autres."]
  ],
  outils: ["Claude et Claude Code","Visual Studio Code","HTML, CSS et JavaScript","Node.js","Next.js","Tailwind CSS","GSAP pour les animations","Figma","Blender pour la 3D","GitHub","Vercel"],
  resultat: "Le projet démarre. L'identité est prête, la formation commence, et cette page grandira avec les premiers sites."
},

{
  id: "pyrix", nom: "Pyrix", categorie: "Web", etat: "En ligne",
  phrase: "Un tableau de bord pour les serveurs FiveM.",
  type: "Site et identité", role: "Direction artistique, web design", lien: "https://pyrix.fr",
  fond: "#100206", texte: "#ffe9ea", palette: ["#e4001b","#0b0405","#8f0a12","#d9d2cf"],
  image: "img/pyrix-1.webp", imageMobile: "img/pyrix-m.webp", image2: "img/pyrix-2.webp",
  ecran: "img/pyrix-ecran.webp", legende: "Capture du vrai site, pyrix.fr.",
  contexte: "Pyrix aide les gérants de serveurs FiveM à comprendre leur économie, leurs joueurs et leurs ventes. Le design partait d'une ancienne version, au nom et aux couleurs différents.",
  objectifs: [
    "Donner au nom Pyrix un visage bien à lui",
    "Rendre des statistiques agréables à regarder",
    "Inspirer confiance dès la page d'accueil"
  ],
  etapes: [
    ["Changer de peau","Nouveau nom, nouveau logo, et toute la palette reprise de zéro."],
    ["Trouver la braise","Noir profond, un seul rouge. Le regard sait où aller."],
    ["Décliner","La même ambiance passe ensuite sur la bannière Discord."]
  ],
  outils: ["ChatGPT pour explorer les images","FiveM","Discord"],
  resultat: "Le site est en ligne sur pyrix.fr. Titres très larges, flamme en relief, et le tableau de bord visible dès l'arrivée."
},

{
  id: "soloo", nom: "Soloo", categorie: "Web", etat: "En cours",
  phrase: "Un site vitrine pour apprendre l'IA à son rythme.",
  type: "Site vitrine", role: "Direction artistique, web design", lien: "",
  fond: "#1b1311", texte: "#f6ece6", palette: ["#f1e4dc","#0c0b0a","#ff6b4a","#ffc857"],
  image: "img/soloo-1.webp", imageMobile: "img/soloo-m.webp", image2: "img/soloo-2.webp",
  ecran: "img/soloo-ecran.webp", legende: "Page d'accueil recomposée pour ce portfolio.",
  contexte: "Soloo accompagne les personnes et les entreprises qui veulent apprendre à utiliser l'IA. Il fallait un site qui impressionne sans faire peur aux débutants.",
  objectifs: [
    "Expliquer l'offre simplement",
    "Créer un effet dès la première seconde",
    "Garder un ton humain, loin du cliché robot"
  ],
  etapes: [
    ["Essayer","Première piste en noir et blanc, puis une version bleutée, écartée car trop froide."],
    ["Réchauffer","Noir chaud, corail et or. La palette a trouvé sa place."],
    ["Mettre en volume","Tour Eiffel et monuments en points de lumière, qui réagissent au curseur."]
  ],
  outils: ["Claude","Three.js","HTML et CSS"],
  resultat: "Un site complet, avec une conversation animée sur téléphone, huit monuments à manipuler et des offres claires."
},

{
  id: "odeon", nom: "Odéon", categorie: "GTA RP", etat: "En cours",
  phrase: "Un O blanc, un aigle caché, une soie magenta.",
  annonce: "Ce projet est actuellement en cours de développement afin de vous proposer une expérience à la hauteur de nos ambitions.",
  type: "Serveur FiveM", role: "", lien: "",
  fond: "#14020f", texte: "#ffe6f4", palette: ["#ff0f8f","#12020f","#5a0a3c","#fbf6f8"],
  image: "img/odeon-1.webp", imageMobile: "img/odeon-m.webp", image2: "img/odeon-2.webp",
  ecran: "img/odeon-ecran.webp", legende: "Le logo du serveur.",
  contexte: "Odéon est un serveur de jeu de rôle sur FiveM. Son logo résume tout : un O blanc et épais, dont la boucle se termine en tête d'aigle. Autour, du noir et des vagues magenta.",
  objectifs: [
    "Un logo lisible même en tout petit sur Discord",
    "Un noir profond, réveillé par une seule couleur",
    "Du mouvement, sans surcharger"
  ],
  etapes: [
    ["La lettre","Un O plein et rond. On lit le nom avant de voir l'oiseau."],
    ["L'aigle","Sa tête sort de la boucle. C'est le détail qu'on remarque au deuxième regard."],
    ["La matière","Une soie noire aux reflets magenta, qui met le fond en mouvement."]
  ],
  outils: ["FiveM","Discord","3D pour ce portfolio"],
  resultat: "Un logo qu'on lit d'abord comme une lettre, puis comme un aigle. La scène 3D reprend sa forme et la pose sur un sol noir brillant."
},

{
  id: "rivoli", nom: "Rivoli RP", categorie: "GTA RP", etat: "Bientôt",
  phrase: "Un serveur GTA RP figé au coucher du soleil.",
  annonce: "Le lancement approche. Quelque chose de nouveau se prépare, et vous le découvrirez très bientôt.",
  type: "Serveur GTA RP", role: "", lien: "https://discord.gg/rivolirp", lienTexte: "Rejoindre le Discord",
  fond: "#35125f", texte: "#ffe9d6", palette: ["#ff5f93","#7a35d8","#ffbf6b","#ffe9bd"],
  image: "img/rivoli-1.webp", imageMobile: "img/rivoli-m.webp", image2: "img/rivoli-2.webp",
  ecran: "img/rivoli-ecran.webp", legende: "La bannière du serveur Discord.",
  contexte: "Rivoli RP est un serveur de jeu de rôle sur GTA. On y joue sérieusement, l'immersion passe avant tout, et on vient quand même pour s'amuser. Son univers tient dans une lumière : un ciel violet et rose, des palmiers, des façades blanches Art déco.",
  objectifs: [
    "Faire sentir la chaleur et la ville dès la bannière",
    "Un logo qu'on reconnaît du premier coup dans une liste de serveurs",
    "Rester élégant, loin des serveurs tout en noir et néon"
  ],
  etapes: [
    ["Le signe","Un R couronné, couleur crème, pour se détacher du ciel."],
    ["Le décor","Des immeubles blancs aux angles ronds, des palmiers, une avenue au bord de l'eau."],
    ["La lumière","Du violet en haut, du rose au milieu, de l'or à l'horizon."]
  ],
  outils: ["Discord","GTA RP","3D pour ce portfolio"],
  resultat: "Une identité qu'on reconnaît à sa lumière. Le logo et la bannière sont ceux du serveur, et la scène 3D a été construite à partir d'eux."
},

{
  id: "planches", nom: "Les Planches", categorie: "Jeux et applis", etat: "En cours",
  phrase: "Une boîte de nuit parisienne recréée dans Roblox.",
  type: "Jeu Roblox", role: "Concept, ambiance, agencement", lien: "",
  fond: "#2b0518", texte: "#ffe3ee", palette: ["#7a0d30","#1a0310","#8a3bff","#ff9fc6"],
  image: "img/planches-1.webp", imageMobile: "img/planches-m.webp", image2: "img/planches-2.webp",
  ecran: "", legende: "",
  contexte: "Le projet recrée dans Roblox un club parisien réel, près des Champs-Élysées. Un lieu petit, avec un vrai caractère.",
  objectifs: [
    "Qu'on reconnaisse le lieu en entrant",
    "Garder une circulation claire entre les salles",
    "Soigner les détails qui font vrai"
  ],
  etapes: [
    ["Refaire le trajet","De la file dehors jusqu'à la fosse : entrée, vestiaire, escalier, bars."],
    ["Agrandir","Les salles passent à plus du double, pour qu'on y circule bien."],
    ["Signer le décor","Mur de baskets blanches, boules disco, lumière violette au coin DJ."]
  ],
  outils: ["Roblox Studio","Scripts générés avec Claude"],
  resultat: "La structure du club est construite par script. Le mobilier et les finitions sont en cours."
},

{
  id: "kaizen", nom: "Kaizen", categorie: "Jeux et applis", etat: "En cours",
  phrase: "Une appli pour tout suivre au même endroit.",
  type: "Application", role: "Concept, interface", lien: "",
  fond: "#0d0614", texte: "#f3ebff", palette: ["#0a84ff","#1b1b1b","#ff375f","#30d158","#ff9f0a","#bf5af2"],
  image: "img/kaizen-1.webp", imageMobile: "img/kaizen-m.webp", image2: "img/kaizen-2.webp",
  ecran: "", legende: "",
  /* l'écran découpé en cartes : elles arrivent éparpillées et se rassemblent quand on descend.
     taille = largeur et hauteur de l'écran. cartes = [x, y, largeur, hauteur] de chaque carte dans l'écran.
     petites = la même chose pour téléphone, dans l'ordre d'affichage. lueurs = les couleurs du fond. */
  puzzle: {
    image: "img/kaizen-jour.webp", taille: [1052, 998], lueurs: ["#4a2160", "#5a1424", "#3a2600"],
    texte: "La vraie appli, carte par carte.",
    dit: "Écran Aujourd'hui de Kaizen : l'heure, la prochaine étape de la journée, l'avancement des projets, la météo à Paris, trois anneaux de progression et un minuteur Focus de 25 minutes.",
    cartes: [[0,0,1052,365],[0,379,253,141],[267,379,252,141],[533,379,253,141],[800,379,252,141],[0,534,1052,196],[0,744,341,254],[355,744,342,254],[711,744,341,254]],
    petites: [[0,0,399,211],[0,379,253,141],[267,379,252,141],[0,744,341,254],[533,379,253,141],[800,379,252,141],[711,744,341,254]]
  },
  captures: [
    ["img/kaizen-habitudes.webp", "img/kaizen-habitudes-m.webp", "Les habitudes. Un rond par jour, bleu quand c'est tenu."],
    ["img/kaizen-cartes.webp", "img/kaizen-cartes-m.webp", "Les révisions. Une carte ratée revient demain, une carte réussie revient de plus en plus tard."]
  ],
  contexte: "Projets, tâches, météo, révisions : tout était éparpillé. Kaizen rassemble ça dans une seule appli, pensée d'abord pour mon propre quotidien.",
  objectifs: [
    "Voir l'essentiel en un coup d'œil",
    "Avancer sur une seule chose à la fois",
    "Rester agréable après des heures d'usage"
  ],
  etapes: [
    ["Trier","La journée tient en quelques étapes. Une seule est mise en avant : la prochaine."],
    ["Concentrer","Un minuteur Focus de 15, 25 ou 45 minutes, lancé d'un clic."],
    ["Adoucir","Fond noir, cartes de verre aux coins ronds, lueurs violettes et rouges."]
  ],
  outils: ["Claude Code","HTML et CSS"],
  resultat: "Kaizen tourne et me sert au quotidien. Ma journée, mes projets, la météo, mes habitudes et mes révisions tiennent dans la même appli."
},

{
  id: "smart", nom: "Smart Storage", categorie: "Jeux et applis", etat: "Concept",
  phrase: "Repenser l'écran de stockage de l'iPhone.",
  type: "Étude d'interface", role: "Concept, cahier des charges, interface", lien: "",
  fond: "#e3dbf6", texte: "#14101f", palette: ["#e3dbf6","#3b32ff","#ff4f9a","#ffb300"],
  image: "img/smart-1.webp", imageMobile: "img/smart-m.webp", image2: "img/smart-2.webp",
  ecran: "", legende: "",
  contexte: "On découvre souvent que son téléphone est plein au pire moment. Ce concept imagine un écran de stockage qu'on comprend tout de suite.",
  objectifs: [
    "Montrer ce qui prend de la place",
    "Aider à nettoyer sans risque",
    "Respecter les limites réelles d'iOS"
  ],
  etapes: [
    ["Cadrer","Un cahier des charges complet avant le premier écran."],
    ["Colorer","Neuf catégories, neuf couleurs, un cercle qu'on touche."],
    ["Rassurer","Rien ne s'efface sans une confirmation claire."]
  ],
  outils: ["Claude","Prototype interactif"],
  resultat: "Un prototype cliquable et un dossier de conception. Projet personnel, sans lien avec Apple."
}
];

/* =====================================================================
   TA BOUTIQUE
   prix et options en euros. Change un nombre, le site suit partout.
   fond = couleur de la page, mot = couleur du grand nom derrière l'objet.
   ===================================================================== */
const SERVICES = [
{
  id: "discord", nom: "Discord", titre: "Habillage Discord", prix: 45, delai: "3 jours",
  fond: "#ffb8d9", mot: "#2417ff", image: "img/b-discord.webp",
  phrase: "Un serveur qu'on reconnaît avant même d'y entrer.",
  inclus: ["Photo de profil et bannière","5 emojis assortis","Couleurs des rôles"],
  options: [["Bannière animée",20],["10 emojis de plus",15]]
},
{
  id: "logo", nom: "Logo", titre: "Logo", prix: 90, delai: "5 jours",
  fond: "#2417ff", mot: "#ffb8d9", image: "img/b-logo.webp",
  phrase: "Un signe simple, qui tient en tout petit comme en très grand.",
  inclus: ["2 pistes au choix","Fichiers PNG et SVG","Version claire et version sombre"],
  options: [["Une 3e piste",25],["Logo animé",35]]
},
{
  id: "identite", nom: "Identité", titre: "Identité complète", prix: 220, delai: "10 jours",
  fond: "#e6ebf1", mot: "#ff6fb3", image: "img/b-identite.webp",
  phrase: "Tout ton univers, rangé dans un document que tu gardes.",
  inclus: ["Logo complet","Palette et typographies","Guide en PDF","Visuels pour tes réseaux"],
  options: [["Carte de visite",35],["6 modèles de posts",45]]
},
{
  id: "page", nom: "Page", titre: "Site d'une page", prix: 290, delai: "10 jours",
  fond: "#e4ff4f", mot: "#0b0820", image: "img/b-page.webp",
  phrase: "Une seule page, qui dit tout et donne envie de cliquer.",
  inclus: ["Design sur mesure","Version téléphone soignée","Liens vers ton mail, ton Discord, ta boutique"],
  options: [["Textes rédigés",50],["Animations au défilement",80],["Aide à la mise en ligne",30]]
},
{
  id: "vitrine", nom: "Vitrine", titre: "Site vitrine", prix: 590, delai: "3 semaines",
  fond: "#0b0820", mot: "#7a6bff", image: "img/b-vitrine.webp",
  phrase: "Un vrai site, plusieurs pages, une seule ambiance.",
  inclus: ["Jusqu'à 5 pages","Design et animations","Adapté à tous les écrans","Bases pour Google"],
  options: [["Une page de plus",60],["Textes rédigés",90],["Aide à la mise en ligne",30]]
},
{
  id: "signature", nom: "Signature", titre: "Site signature", prix: 950, delai: "5 semaines",
  fond: "#b9adff", mot: "#2417ff", image: "img/b-signature.webp",
  phrase: "Un site en 3D comme celui-ci. On s'en souvient.",
  inclus: ["Direction artistique complète","Images 3D créées pour toi","Chargement, transitions, curseur","Jusqu'à 5 pages"],
  options: [["Boutique intégrée",180],["Suivi 3 mois",120]]
}
];

/* =====================================================================
   LE SUIVI DES COMMANDES
   Six étapes, toujours dans cet ordre. Tu peux changer les textes.
   nom  = le nom de l'étape
   dit  = ce que le client lit
   tour = qui doit agir : "toi" (le client), "moi" (Soum), ou "" quand c'est fini
   Pour faire avancer une commande, passe par ton atelier : icône du compte, puis « Mon atelier ».
   ===================================================================== */
const ETAPES = [
  { nom: "En attente",  tour: "moi", dit: "Dès que ton mail arrive, je lis ta commande et je te réponds." },
  { nom: "Confirmée",   tour: "toi", dit: "C'est bon, on part là-dessus. Il ne reste plus qu'à payer." },
  { nom: "Payée",       tour: "toi", dit: "Paiement reçu, merci. Envoie-moi tes textes, tes images et tes accès." },
  { nom: "En création", tour: "moi", dit: "Je dessine. Rien à faire de ton côté." },
  { nom: "À valider",   tour: "toi", dit: "Ta première version est dans tes mails. Dis-moi ce que tu veux changer." },
  { nom: "Livrée",      tour: "",    dit: "Tout est à toi. Merci de m'avoir fait confiance." }
];

/* =====================================================================
   LES AVIS VISIBLES PAR TOUT LE MONDE
   Les avis que tu valides dans l'atelier s'affichent tout de suite pour les visiteurs
   connectés à Claude. Cette liste sert aux autres. N'y mets que de vrais avis, sans changer un mot.

   MODÈLE
   { id: "a1", prenom: "Prénom", note: 5, service: "logo", texte: "...",
     date: "2027-01-12", exp: "2027-01", verifie: true, rep: "" },
   ===================================================================== */
const AVIS = [
];

/* =====================================================================
   LA VIE DE MAO
   Il n'a pas d'âge : il est éternel, comme le temps. N'écris donc jamais d'âge ni de date de naissance.
   journee  : heure de début, humeur, pose, ce qu'il dit, ce qu'il fait en deux mots
              humeurs : repos, content, dort, oups, pense, etoile, malin, baille     poses : assis, couche
   fiche    : sa carte d'identité
   murmures : ce qu'il souffle au bord de l'écran, une seule fois par partie
   ===================================================================== */
const MAO = {
  journee: [
    ["00h00", "repos",   "assis",  "Tout le monde dort. Moi, je garde les onglets que tu as oubliés.", "en ronde de nuit"],
    ["02h30", "dort",    "couche", "Je dors sur ta barre des tâches. Elle est tiède.", "en boule"],
    ["04h04", "pense",   "assis",  "L'heure des pages perdues. Je les ramène une par une.", "avec les pages perdues"],
    ["06h30", "baille",  "assis",  "Je m'étire. Une lame après l'autre.", "en plein étirement"],
    ["08h00", "content", "assis",  "Petit déjeuner. Deux cookies, avec ton accord.", "au petit déjeuner"],
    ["10h00", "malin",   "assis",  "Je chasse ton curseur. Un jour, je l'aurai.", "en chasse"],
    ["12h00", "content", "couche", "Je me couche sur le clavier de Soum. C'est ma façon de participer.", "sur un clavier"],
    ["14h00", "dort",    "couche", "Sieste. Parle moins fort, ou pose ta question.", "en pleine sieste"],
    ["16h00", "pense",   "assis",  "Je relis les textes. Une virgule, ça se chasse aussi.", "dans les virgules"],
    ["18h14", "etoile",  "assis",  "Ma minute préférée. La journée finit. Moi, je ne finis jamais.", "à son heure préférée"],
    ["18h45", "content", "assis",  "Soum allume son écran. Il fait chaud dessus, j'arrive.", "contre un écran"],
    ["21h30", "malin",   "assis",  "Les idées sortent la nuit. J'attrape les bonnes.", "à la chasse aux idées"]
  ],
  fiche: [
    ["Depuis", "Toujours. Il est comme le temps : il passe, et il reste."],
    ["Il habite", "Au bord droit de ton écran, entre deux lames de lumière."],
    ["Il mange", "Des cookies. Jamais sans demander."],
    ["Il aime", "Les écrans chauds, le rose, et tout ce qui bouge."],
    ["Il n'aime pas", "Attendre qu'une page s'ouvre."],
    ["Son humain", "Soum. Il croit que c'est lui le patron."],
    ["Son métier", "Répondre. Il connaît les prix, les délais et ta commande."],
    ["Son secret", "C'est une IA. Sa vie est une histoire, mais il te répond vraiment."]
  ],
  murmures: {
    accueil: "Touche le mur, il bouge.", "a-propos": "C'est lui, mon humain.", da: "Moi, c'est rose. Toujours.",
    projets: "J'ai dormi sur chacun d'eux.", competences: "Il sait tout, sauf la sieste.", boutique: "Tout se vend. Sauf moi.", coin: "Ne crois pas tout ce qu'il raconte.", contact: "Écris-lui, il ne griffe pas."
  },
  blagues: [
    "Pourquoi les chats adorent les sites web ? Pour la souris.",
    "Que fait un chat devant une page introuvable ? Il la ramène sur le paillasson.",
    "Soum m'a demandé de faire court. Miaou."
  ]
};
