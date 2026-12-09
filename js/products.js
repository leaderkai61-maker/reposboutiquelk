// TES PRODUITS : copie un bloc pour en ajouter un autre
window.PRODUITS = [
  {
    slug: "exemple-produit",
    titre: "Titre de ton produit",
    accroche: "La promesse du produit en une phrase claire.",
    description: "Explique ici ce que le client reçoit et comment ça l'aide.",
    benefices: ["Bénéfice numéro 1", "Bénéfice numéro 2", "Bénéfice numéro 3"],
    prix: 5500,
    prixBarre: 15000,          // laisse 0 si pas de prix barré
    image: "",                 // ex : "img/produit1.jpg"
    lienPaiement: "",          // lien de paiement créé dans ton compte SasPay
    faq: [
      { q: "Comment je reçois mon produit ?", r: "Après ton paiement, tu écris sur WhatsApp et tu reçois ton accès." }
    ]
  }
];
