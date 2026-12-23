/* Parcours d'entrée du 23/12/2026. Retour immédiat à l'ancienne version : passer un drapeau à false, puis npm run check.
   Essai ponctuel sans toucher au fichier : PARCOURS_ENTREES=0 PARCOURS_MISSIONS=0 npm run build */
const drapeau = (nom, defaut) => (process.env[nom] === undefined ? defaut : process.env[nom] === "1");

export const ENTREES_PAR_BESOIN = drapeau("PARCOURS_ENTREES", true); // ES1 : trois besoins en bas du hero, à la place des cinq temps
export const MISSIONS_DOCUMENTEES = drapeau("PARCOURS_MISSIONS", true); // ES2 : une mission publiée sous chaque carte métier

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
    "regie-generale": ["unoc3-nice", "UNOC3, Nice", "Treize jours d'ouverture, jusqu'à 6 000 personnes en même temps, montage du 19 au 30 mai 2025.", "La régie générale : coordonner les prestataires et faire tenir le plan d'implantation sur le terrain."],
    "stage-management": ["asap-rocky-accor-arena", "A$AP Rocky, Accor Arena", "Un défilé dans un concert, avec une bascule que le public ne doit pas voir.", "Le stage management, avec la direction technique et la régie générale."],
    "expertise-securite": ["mylene-farmer-nevermore", "Mylène Farmer, Nevermore", "Grutage, levage, travail en hauteur et pyrotechnie, avec des dizaines d'équipes en coactivité.", "Le plan de prévention commun à toutes les équipes, tenu du montage au dernier soir."],
  },
  en: {
    "direction-technique": ["venue-du-pape-stade-de-france", "Papal visit, Stade de France", "An 80,000-seat stadium in an exceptional configuration, installed from 22 to 27 September 2026.", "Technical direction, from preparation starting in June through to strike."],
    "design-lumiere": ["asap-rocky-accor-arena", "A$AP Rocky, Accor Arena", "Runway lighting, then a concert show, on the same stage and the same night.", "Lighting design, created with our partner Beat Per Light."],
    "regie-generale": ["unoc3-nice", "UNOC3, Nice", "Thirteen days open, up to 6,000 people at once, load-in from 19 to 30 May 2025.", "Production management: coordinating suppliers and making the layout plan work on site."],
    "stage-management": ["asap-rocky-accor-arena", "A$AP Rocky, Accor Arena", "A fashion show inside a concert, with a changeover the audience must not see.", "Stage management, with technical direction and production management."],
    "expertise-securite": ["mylene-farmer-nevermore", "Mylène Farmer, Nevermore", "Cranes, lifting, work at height and pyrotechnics, with dozens of teams side by side.", "The joint prevention plan shared by every team, held from load-in to the last night."],
  },
};
export const LIBELLES = {
  fr: { mission: "Une mission", contrainte: "Contrainte", role: "Notre rôle", voir: "Voir la mission", devis: "Demander un devis" },
  en: { mission: "One mission", contrainte: "Constraint", role: "Our role", voir: "See the mission", devis: "Request a quote" },
};
