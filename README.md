# Comparateur de Prix - Grande Distribution

Application web permettant de comparer les prix des produits entre différents magasins de la grande distribution française.

## Fonctionnalités

- **Comparaison de prix** : Visualisez les prix d'un même produit dans 5 grandes enseignes (Carrefour, E.Leclerc, Auchan, Intermarché, Lidl)
- **Recherche** : Trouvez rapidement un produit par son nom
- **Filtrage par catégorie** : Épicerie, Produits frais, Boissons, Hygiène, Surgelés
- **Tri** : Par prix croissant, décroissant ou par nom
- **Panier de comparaison** : Ajoutez des produits pour comparer le total de vos courses par magasin
- **Meilleur choix** : L'application vous indique le magasin le moins cher pour votre panier

## Utilisation

1. Ouvrez le fichier `index.html` dans votre navigateur
2. Parcourez les produits ou utilisez la barre de recherche
3. Filtrez par catégorie si nécessaire
4. Ajoutez des produits à votre panier de comparaison
5. Consultez le récapitulatif pour voir quel magasin est le moins cher

## Structure du projet

```
├── index.html      # Page principale
├── styles.css      # Styles CSS
├── app.js          # Logique de l'application
├── data.js         # Base de données des produits
└── README.md       # Documentation
```

## Technologies utilisées

- HTML5
- CSS3 (Flexbox, Grid, Variables CSS)
- JavaScript (ES6+, Classes)

## Captures d'écran

L'application présente une interface moderne et responsive avec :
- Une barre de recherche et des filtres en haut
- Une grille de produits avec les prix comparés
- Un code couleur indiquant le meilleur prix (vert) et le plus cher (rouge)
- Un panier de comparaison avec le récapitulatif par magasin

## Personnalisation

### Ajouter des produits

Modifiez le fichier `data.js` et ajoutez vos produits dans le tableau `productsDatabase` :

```javascript
{
    id: 31,
    name: "Nom du produit",
    category: "epicerie", // epicerie, frais, boissons, hygiene, surgeles
    unit: "500g",
    prices: {
        carrefour: 2.99,
        leclerc: 2.85,
        auchan: 2.92,
        intermarche: 3.05,
        lidl: 2.69
    }
}
```

### Ajouter des magasins

Modifiez le tableau `stores` dans `data.js` et ajoutez les prix correspondants dans chaque produit.

## Avertissement

Les prix affichés sont donnés à titre indicatif et de démonstration. Ils peuvent varier selon les magasins, les régions et les périodes.

## Licence

Ce projet est libre d'utilisation.
