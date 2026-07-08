const deliveryTime = "5 à 10 jours max" as const;

export const site = {
  name: "KB Agency",
  tagline: "Agence web & identité numérique",
  phone: "06 65 72 22 91",
  phoneHref: "tel:+33665722291",
  email: "kb.agency@outlook.com",
  emailHref: "mailto:kb.agency@outlook.com",
  launchPrice: 250,
  depositPercent: 50,
  deliveryTime,
  revisionPeriod: "1 mois",
  // Web3Forms — https://web3forms.com (gratuit). Remplace par ta clé pour recevoir les demandes par email.
  web3formsKey: "b25629fc-cce0-4199-9120-a1dd292f2ab9",
} as const;

export const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "Offre", href: "#offre" },
  { label: "Réalisations", href: "#realisations" },
  { label: "Déroulement", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const heroTrust = [
  `Livré en ${deliveryTime}`,
  "100% votre propriété",
  "Aucun frais caché",
] as const;

export const heroPackItems = [
  "Site web professionnel sur-mesure",
  "Carte de visite haute résolution",
  "Flyer publicitaire A5",
  "Email professionnel configuré",
  "Révisions illimitées pendant 1 mois",
] as const;

export const problems = [
  {
    title: "Vous manquez de temps",
    description:
      "Entre les chantiers, les clients et la gestion, impossible de vous pencher sur un site. On prend tout en charge.",
  },
  {
    title: "Vous ne savez pas par où commencer",
    description:
      "Nom de domaine, hébergement, design... trop de termes techniques. On vous guide et on configure tout à votre place.",
  },
  {
    title: "Les agences sont hors budget",
    description:
      "Un site classique coûte souvent plus de 1000€. Notre offre de lancement rend le professionnel enfin accessible.",
  },
] as const;

export const services = [
  {
    num: "01",
    title: "Site web professionnel",
    description:
      "Design sur-mesure adapté à votre secteur. Rapide, sécurisé HTTPS, visible sur Google et parfaitement optimisé pour mobile. 5 à 6 sections : accueil, à propos, services, réalisations, contact.",
  },
  {
    num: "02",
    title: "Carte de visite",
    description:
      "Design professionnel avec votre logo, vos services et vos coordonnées. Fichier haute résolution prêt à imprimer (PDF / PNG), au format standard 85 × 55 mm.",
  },
  {
    num: "03",
    title: "Flyer publicitaire",
    description:
      "Feuille de présentation de votre entreprise au format A5. Parfaite pour la distribution en boîtes aux lettres ou en main propre. Fichier haute résolution prêt à imprimer.",
  },
  {
    num: "04",
    title: "Email professionnel",
    description:
      "Une adresse personnalisée à votre image, du type contact@votreentreprise.com. On la configure entièrement pour vous. Accessible depuis téléphone, tablette et ordinateur.",
  },
] as const;

export const offerIncluded = [
  "Site web professionnel (5-6 sections)",
  "Carte de visite haute résolution",
  "Flyer publicitaire A5",
  "Configuration email professionnel",
  "Révisions illimitées pendant 1 mois",
  "Mise en ligne et remise des accès",
] as const;

export const offerExcluded = [
  "Création de logo si besoin (~30-50€)",
  "Nom de domaine (~8-15€/an, payé à OVH)",
  "Hébergement : gratuit via Cloudflare",
  "Abonnement email (selon fournisseur)",
  "Modif après 1 mois : 15€ / intervention",
] as const;

export const annualCosts = [
  {
    service: "Nom de domaine (.fr / .com)",
    provider: "OVH",
    price: "8 – 15 €",
    note: "Votre adresse web — indispensable",
  },
  {
    service: "Hébergement",
    provider: "Cloudflare Pages",
    price: "Gratuit",
    note: "CDN mondial, HTTPS auto, anti-DDoS",
  },
  {
    service: "Email professionnel",
    provider: "Au choix",
    price: "Variable",
    note: "Google Workspace ~82 €/an ou alternative moins chère",
  },
] as const;

export const portfolio = [
  {
    tag: "Bâtiment / BTP",
    title: "Site vitrine artisan",
    description:
      "Design moderne mettant en avant les chantiers, les services et un formulaire de devis simple.",
    gradient: "from-[#2C5364] via-[#203A43] to-[#0F2027]",
  },
  {
    tag: "Commerce local",
    title: "Présence pour commerçant",
    description:
      "Une vitrine élégante avec galerie, horaires et localisation pour attirer les clients du quartier.",
    gradient: "from-[#654B2E] via-[#8B6534] to-[#C79A3C]",
  },
  {
    tag: "Services",
    title: "Site pour indépendant",
    description:
      "Une image professionnelle et rassurante, avec présentation claire des prestations et contact direct.",
    gradient: "from-kb-navy via-[#2C5364] to-kb-navy-dark",
  },
] as const;

export const processSteps = [
  { step: "1", title: "Brief", description: "Vous nous transmettez vos informations, vos photos et vos services." },
  { step: "2", title: "Design", description: "On conçoit les maquettes de votre site et de vos supports." },
  { step: "3", title: "Développement", description: "On construit votre site et on prépare les fichiers finaux." },
  { step: "4", title: "Validation", description: "Vous vérifiez le rendu, on ajuste jusqu'à votre satisfaction." },
  { step: "5", title: "Livraison", description: "Mise en ligne et remise de tous vos accès. C'est prêt !" },
] as const;

export const guarantees = [
  { title: "Propriété 100%", description: "Le site, le code et tous les fichiers vous appartiennent entièrement." },
  { title: "Tous les accès remis", description: "Domaine, hébergement, fichiers sources : tout vous est transmis." },
  { title: "Site sécurisé", description: "HTTPS, protection anti-DDoS et sauvegardes incluses via Cloudflare." },
  { title: "Aucun frais caché", description: "Le prix annoncé est le prix final. Pas de surprise, pas de piège." },
] as const;

export const faqItems = [
  {
    question: "Est-ce que je reste propriétaire de mon site ?",
    answer:
      "Oui, à 100%. Le nom de domaine et l'hébergement sont créés à votre nom, sur vos propres comptes. Vous recevez tous les accès et le code source. Vous n'êtes jamais dépendant de nous : si un jour vous voulez partir, vous emportez tout.",
  },
  {
    question: "Combien ça coûte par an après la création ?",
    answer:
      "Très peu. L'hébergement est gratuit (via Cloudflare Pages). Il ne reste que le nom de domaine, environ 8 à 15€ par an, payé directement à OVH. L'email professionnel est optionnel et facturé par le fournisseur que vous choisissez. KB Agency ne prend aucune commission sur ces frais.",
  },
  {
    question: "Combien de temps prend la réalisation ?",
    answer:
      `En général ${deliveryTime} à partir du moment où vous nous avez transmis vos éléments (logo, photos, textes, services). Plus vous nous fournissez rapidement vos informations, plus vite votre site est en ligne.`,
  },
  {
    question: "Je n'ai pas de logo, c'est un problème ?",
    answer:
      "Pas du tout. On peut vous créer un logo simple et professionnel en option, pour environ 30 à 50€. Il sera ensuite utilisé sur votre site, votre carte de visite et votre flyer pour une identité cohérente.",
  },
  {
    question: "Comment se passe le paiement ?",
    answer:
      "C'est simple : 50% à la commande pour lancer le projet, et les 50% restants à la livraison, une fois que vous êtes satisfait. Le paiement se fait par virement ou Lydia.",
  },
  {
    question: "Et si je veux modifier mon site plus tard ?",
    answer:
      "Pendant le premier mois, les révisions sur le contenu (textes, couleurs, photos) sont illimitées et gratuites. Après cette période, une modification simple comme un changement de texte ou de photo coûte 15€. Pas d'abonnement mensuel, vous ne payez que quand vous avez besoin.",
  },
] as const;

export const clientRequirements = [
  "Logo (PNG/SVG, fond transparent si possible)",
  "Photos de votre activité, bonne qualité",
  "Coordonnées complètes (adresse, téléphone, email)",
  "Liste des services ou produits à mettre en avant",
  "Nom de domaine souhaité (.com ou .fr)",
  "Couleurs ou charte graphique si existante",
] as const;
