/* Parcours d'entrée du 23/12/2026. Retour immédiat à l'ancienne version : passer un drapeau à false, puis npm run check.
   Essai ponctuel sans toucher au fichier : PARCOURS_ENTREES=0 PARCOURS_MISSIONS=0 PARCOURS_METIERS=0 npm run build */
const drapeau = (nom, defaut) => (process.env[nom] === undefined ? defaut : process.env[nom] === "1");

export const ENTREES_PAR_BESOIN = drapeau("PARCOURS_ENTREES", true); // ES1 : trois besoins en bas du hero, à la place des cinq temps
export const MISSIONS_DOCUMENTEES = drapeau("PARCOURS_MISSIONS", true); // ES2 : une mission publiée sous chaque carte métier
export const ENTREES_PAR_METIER = drapeau("PARCOURS_METIERS", true); // six entrées par métier sous le premier écran, un même plan lu par chaque métier

export const ENTREES = {
  fr: {
    question: "Une équipe pour votre production, un renfort ou une étude ?",
    choix: [["Une équipe", "Production complète", "format=production&type=direction-technique,regie-generale"], ["Un renfort", "Quelques jours", "format=renfort"], ["Une étude", "Plan, note, dossier de sécurité", "format=mission"]],
    annee: "Un accompagnement à l'année",
  },
  en: {
    question: "A team for your production, extra support or a study?",
    choix: [["A team", "Full production", "format=production&type=direction-technique,regie-generale"], ["Support", "A few days", "format=renfort"], ["A study", "Drawing, calculation, safety file", "format=mission"]],
    annee: "Year-round support",
  },
};

/* Uniquement des faits déjà publiés dans FICHES (v3.js). Un métier sans fiche publiée n'a pas d'entrée ici :
   bureau d'études attend une mission documentée. */
export const MISSIONS = {
  fr: {
    "direction-technique": ["venue-du-pape-stade-de-france", "Venue du Pape, Stade de France", "Un stade de 80 000 places en configuration exceptionnelle, installé du 22 au 27 septembre 2026.", "La direction technique, de la préparation lancée en juin jusqu'au démontage."],
    "design-lumiere": ["asap-rocky-accor-arena", "A$AP Rocky, Accor Arena", "Une lumière de défilé puis un show de concert, sur la même scène et le même soir.", "Le design lumière, conçu avec notre partenaire Beat Per Light."],
    "regie-generale": ["unoc3-nice", "UNOC3, Nice", "Treize jours d'exploitation, jusqu'à 6 000 personnes en même temps, montage du 19 au 30 mai 2025.", "La régie générale : coordonner les prestataires et faire tenir le plan d'implantation sur le terrain."],
    "stage-management": ["asap-rocky-accor-arena", "A$AP Rocky, Accor Arena", "Un défilé dans un concert, avec une bascule que le public ne doit pas voir.", "Le stage management, avec la direction technique et la régie générale."],
    "expertise-securite": ["mylene-farmer-nevermore", "Mylène Farmer, Nevermore", "Grutage, levage, travail en hauteur et pyrotechnie, avec des dizaines d'équipes en coactivité.", "Le plan de prévention commun à toutes les équipes, tenu du montage au dernier soir."],
  },
  en: {
    "direction-technique": ["venue-du-pape-stade-de-france", "Papal visit, Stade de France", "An 80,000-seat stadium in an exceptional configuration, installed from 22 to 27 September 2026.", "Technical direction, from preparation starting in June through to strike."],
    "design-lumiere": ["asap-rocky-accor-arena", "A$AP Rocky, Accor Arena", "Runway lighting, then a concert show, on the same stage and the same night.", "Lighting design, created with our partner Beat Per Light."],
    "regie-generale": ["unoc3-nice", "UNOC3, Nice", "Thirteen days of operation, up to 6,000 people at once, load-in from 19 to 30 May 2025.", "Production management: coordinating suppliers and making the layout plan work on site."],
    "stage-management": ["asap-rocky-accor-arena", "A$AP Rocky, Accor Arena", "A fashion show inside a concert, with a changeover the audience must not see.", "Stage management, with technical direction and production management."],
    "expertise-securite": ["mylene-farmer-nevermore", "Mylène Farmer, Nevermore", "Cranes, lifting, work at height and pyrotechnics, with dozens of teams side by side.", "The joint prevention plan shared by every team, held from load-in to the last night."],
  },
};
export const LIBELLES = {
  fr: { mission: "Une mission", contrainte: "Contrainte", role: "Notre rôle", voir: "Voir la mission", devis: "Demander un devis" },
  en: { mission: "One mission", contrainte: "Constraint", role: "Our role", voir: "See the mission", devis: "Request a quote" },
};

/* Six entrées par métier (storyboard ESE, mode « choice »). Noms, descriptions et livrables viennent de v3.js ;
   ici, seulement l'étape du storyboard et la légende de ce qui s'allume sur le plan. Le plan est un schéma, sans aucune donnée réelle. */
export const PAR_METIER = {
  fr: {
    kick: "Entrer par métier", titre: "Un même plan.<br>Six métiers", choisir: "Choisissez un métier",
    intro: "Une production, c'est un seul plan que chacun lit à sa façon. Choisissez un métier : ce qu'il prépare s'allume en bleu.",
    mention: "Schéma illustratif, aucun événement réel", plan: "Plan de site schématique vu de dessus : scène en haut, régie face à la scène, camions et énergie à gauche, production, loges et secours à droite, accès des secours en haut, sorties sur les côtés, entrées en bas.",
    voir: "Voir le métier", besoin: "Décrire mon besoin", bleu: "En bleu", recevez: "Ce que vous recevez",
    lieux: { scene: "Scène", regie: "Régie", camions: "Camions", energie: "Énergie", production: "Production", loges: "Loges", secours: "Secours", sortie: "Sortie", entrees: "Entrées", ecarte: "Écartée", retenu: "Retenue", sort: "Sort", entre: "Entre" },
    etapes: {
      "direction-technique": ["Brief et arbitrage documenté", "deux positions étudiées pour la régie, une seule retenue. Le choix est écrit, avec sa raison."],
      "bureau-etudes": ["Plan annoté", "l'axe de la scène, les cotes à tenir et les quatre appuis à justifier."],
      "design-lumiere": ["Réglage puis restitution", "les ponts, les projecteurs et la direction de chaque faisceau."],
      "regie-generale": ["Coordination radio et planning", "un seul point de coordination, relié à la scène, aux camions, à la production, aux secours et aux entrées."],
      "stage-management": ["Passage de plateau", "un plateau sort à cour pendant que le suivant entre à jardin."],
      "expertise-securite": ["Relecture et trace de la décision", "les chemins du public vers les sorties et l'accès des secours, gardés libres."],
    },
  },
  en: {
    kick: "Start from a service", titre: "One plan.<br>Six services", choisir: "Choose a service",
    intro: "A production is a single plan that everyone reads their own way. Choose a service: what it prepares lights up in blue.",
    mention: "Illustrative diagram, not a real event", plan: "Schematic site plan seen from above: stage at the top, control position facing it, trucks and power on the left, production, dressing rooms and first aid on the right, emergency access at the top, exits on the sides, entrances at the bottom.",
    voir: "See the service", besoin: "Describe my need", bleu: "In blue", recevez: "What you receive",
    lieux: { scene: "Stage", regie: "Control", camions: "Trucks", energie: "Power", production: "Production", loges: "Dressing", secours: "First aid", sortie: "Exit", entrees: "Entrances", ecarte: "Rejected", retenu: "Selected", sort: "Out", entre: "In" },
    etapes: {
      "direction-technique": ["Brief and documented decision", "two positions studied for the control area, only one selected. The choice is written down, with its reason."],
      "bureau-etudes": ["Annotated drawing", "the stage centreline, the dimensions to hold and the four supports to justify."],
      "design-lumiere": ["Focus, then delivery", "the trusses, the fixtures and the direction of each beam."],
      "regie-generale": ["Radio coordination and schedule", "a single coordination point, linked to the stage, trucks, production, first aid and entrances."],
      "stage-management": ["Changeover", "one set leaves stage left while the next one enters stage right."],
      "expertise-securite": ["Review and record of the decision", "the audience's paths to the exits and the emergency access, kept clear."],
    },
  },
};
