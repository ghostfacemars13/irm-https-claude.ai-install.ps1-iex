// Base de données des produits avec prix par magasin
const productsDatabase = [
    // Épicerie
    {
        id: 1,
        name: "Pâtes Panzani Spaghetti",
        category: "epicerie",
        unit: "500g",
        prices: {
            carrefour: 1.45,
            leclerc: 1.39,
            auchan: 1.42,
            intermarche: 1.48,
            lidl: 1.29
        }
    },
    {
        id: 2,
        name: "Riz Basmati Uncle Ben's",
        category: "epicerie",
        unit: "1kg",
        prices: {
            carrefour: 3.89,
            leclerc: 3.75,
            auchan: 3.82,
            intermarche: 3.95,
            lidl: 3.49
        }
    },
    {
        id: 3,
        name: "Huile d'olive vierge extra",
        category: "epicerie",
        unit: "1L",
        prices: {
            carrefour: 6.99,
            leclerc: 6.75,
            auchan: 6.89,
            intermarche: 7.15,
            lidl: 5.99
        }
    },
    {
        id: 4,
        name: "Nutella",
        category: "epicerie",
        unit: "750g",
        prices: {
            carrefour: 5.49,
            leclerc: 5.29,
            auchan: 5.39,
            intermarche: 5.55,
            lidl: 4.99
        }
    },
    {
        id: 5,
        name: "Café moulu Grand'Mère",
        category: "epicerie",
        unit: "250g",
        prices: {
            carrefour: 3.29,
            leclerc: 3.15,
            auchan: 3.22,
            intermarche: 3.35,
            lidl: 2.99
        }
    },
    {
        id: 6,
        name: "Sucre en poudre Daddy",
        category: "epicerie",
        unit: "1kg",
        prices: {
            carrefour: 1.69,
            leclerc: 1.55,
            auchan: 1.62,
            intermarche: 1.72,
            lidl: 1.49
        }
    },
    {
        id: 7,
        name: "Farine T45 Francine",
        category: "epicerie",
        unit: "1kg",
        prices: {
            carrefour: 1.35,
            leclerc: 1.29,
            auchan: 1.32,
            intermarche: 1.39,
            lidl: 1.19
        }
    },
    {
        id: 8,
        name: "Céréales Chocapic Nestlé",
        category: "epicerie",
        unit: "430g",
        prices: {
            carrefour: 4.29,
            leclerc: 4.15,
            auchan: 4.22,
            intermarche: 4.35,
            lidl: 3.89
        }
    },

    // Produits frais
    {
        id: 9,
        name: "Lait demi-écrémé Lactel",
        category: "frais",
        unit: "1L",
        prices: {
            carrefour: 1.15,
            leclerc: 1.09,
            auchan: 1.12,
            intermarche: 1.18,
            lidl: 0.99
        }
    },
    {
        id: 10,
        name: "Beurre doux Président",
        category: "frais",
        unit: "250g",
        prices: {
            carrefour: 2.89,
            leclerc: 2.75,
            auchan: 2.82,
            intermarche: 2.95,
            lidl: 2.59
        }
    },
    {
        id: 11,
        name: "Yaourt nature Danone",
        category: "frais",
        unit: "x12",
        prices: {
            carrefour: 3.49,
            leclerc: 3.35,
            auchan: 3.42,
            intermarche: 3.55,
            lidl: 3.19
        }
    },
    {
        id: 12,
        name: "Oeufs plein air",
        category: "frais",
        unit: "x10",
        prices: {
            carrefour: 3.29,
            leclerc: 3.15,
            auchan: 3.22,
            intermarche: 3.35,
            lidl: 2.99
        }
    },
    {
        id: 13,
        name: "Emmental râpé",
        category: "frais",
        unit: "200g",
        prices: {
            carrefour: 2.49,
            leclerc: 2.35,
            auchan: 2.42,
            intermarche: 2.55,
            lidl: 2.19
        }
    },
    {
        id: 14,
        name: "Jambon blanc Fleury Michon",
        category: "frais",
        unit: "4 tranches",
        prices: {
            carrefour: 3.99,
            leclerc: 3.85,
            auchan: 3.92,
            intermarche: 4.05,
            lidl: 3.69
        }
    },
    {
        id: 15,
        name: "Crème fraîche épaisse",
        category: "frais",
        unit: "20cl",
        prices: {
            carrefour: 1.49,
            leclerc: 1.39,
            auchan: 1.45,
            intermarche: 1.52,
            lidl: 1.29
        }
    },

    // Boissons
    {
        id: 16,
        name: "Coca-Cola",
        category: "boissons",
        unit: "1.5L",
        prices: {
            carrefour: 2.15,
            leclerc: 2.05,
            auchan: 2.10,
            intermarche: 2.20,
            lidl: 1.89
        }
    },
    {
        id: 17,
        name: "Eau minérale Evian",
        category: "boissons",
        unit: "6x1.5L",
        prices: {
            carrefour: 4.99,
            leclerc: 4.79,
            auchan: 4.89,
            intermarche: 5.10,
            lidl: 4.49
        }
    },
    {
        id: 18,
        name: "Jus d'orange Tropicana",
        category: "boissons",
        unit: "1L",
        prices: {
            carrefour: 3.49,
            leclerc: 3.35,
            auchan: 3.42,
            intermarche: 3.55,
            lidl: 3.19
        }
    },
    {
        id: 19,
        name: "Bière Heineken",
        category: "boissons",
        unit: "6x25cl",
        prices: {
            carrefour: 5.99,
            leclerc: 5.79,
            auchan: 5.89,
            intermarche: 6.10,
            lidl: 5.49
        }
    },
    {
        id: 20,
        name: "Thé Lipton Yellow",
        category: "boissons",
        unit: "50 sachets",
        prices: {
            carrefour: 3.79,
            leclerc: 3.65,
            auchan: 3.72,
            intermarche: 3.85,
            lidl: 3.49
        }
    },

    // Hygiène
    {
        id: 21,
        name: "Dentifrice Colgate Total",
        category: "hygiene",
        unit: "75ml",
        prices: {
            carrefour: 2.99,
            leclerc: 2.85,
            auchan: 2.92,
            intermarche: 3.05,
            lidl: 2.69
        }
    },
    {
        id: 22,
        name: "Shampoing Head & Shoulders",
        category: "hygiene",
        unit: "280ml",
        prices: {
            carrefour: 4.99,
            leclerc: 4.79,
            auchan: 4.89,
            intermarche: 5.10,
            lidl: 4.49
        }
    },
    {
        id: 23,
        name: "Gel douche Nivea",
        category: "hygiene",
        unit: "250ml",
        prices: {
            carrefour: 2.79,
            leclerc: 2.65,
            auchan: 2.72,
            intermarche: 2.85,
            lidl: 2.49
        }
    },
    {
        id: 24,
        name: "Papier toilette Lotus",
        category: "hygiene",
        unit: "6 rouleaux",
        prices: {
            carrefour: 4.49,
            leclerc: 4.29,
            auchan: 4.39,
            intermarche: 4.55,
            lidl: 3.99
        }
    },
    {
        id: 25,
        name: "Lessive Ariel Pods",
        category: "hygiene",
        unit: "27 doses",
        prices: {
            carrefour: 12.99,
            leclerc: 12.49,
            auchan: 12.79,
            intermarche: 13.20,
            lidl: 11.99
        }
    },

    // Surgelés
    {
        id: 26,
        name: "Pizza 4 Fromages Marie",
        category: "surgeles",
        unit: "390g",
        prices: {
            carrefour: 3.49,
            leclerc: 3.35,
            auchan: 3.42,
            intermarche: 3.55,
            lidl: 3.19
        }
    },
    {
        id: 27,
        name: "Poisson pané Findus",
        category: "surgeles",
        unit: "400g",
        prices: {
            carrefour: 4.99,
            leclerc: 4.79,
            auchan: 4.89,
            intermarche: 5.10,
            lidl: 4.49
        }
    },
    {
        id: 28,
        name: "Glace Häagen-Dazs Vanille",
        category: "surgeles",
        unit: "460ml",
        prices: {
            carrefour: 6.49,
            leclerc: 6.29,
            auchan: 6.39,
            intermarche: 6.60,
            lidl: 5.99
        }
    },
    {
        id: 29,
        name: "Légumes pour Poêlée",
        category: "surgeles",
        unit: "750g",
        prices: {
            carrefour: 2.99,
            leclerc: 2.85,
            auchan: 2.92,
            intermarche: 3.05,
            lidl: 2.69
        }
    },
    {
        id: 30,
        name: "Frites McCain",
        category: "surgeles",
        unit: "1kg",
        prices: {
            carrefour: 3.29,
            leclerc: 3.15,
            auchan: 3.22,
            intermarche: 3.35,
            lidl: 2.99
        }
    }
];

// Liste des magasins
const stores = [
    { id: 'carrefour', name: 'Carrefour', color: '#004e9a' },
    { id: 'leclerc', name: 'E.Leclerc', color: '#e30613' },
    { id: 'auchan', name: 'Auchan', color: '#d32f2f' },
    { id: 'intermarche', name: 'Intermarché', color: '#ffcb05' },
    { id: 'lidl', name: 'Lidl', color: '#0050aa' }
];

// Catégories
const categories = {
    epicerie: 'Épicerie',
    frais: 'Produits frais',
    boissons: 'Boissons',
    hygiene: 'Hygiène',
    surgeles: 'Surgelés'
};
