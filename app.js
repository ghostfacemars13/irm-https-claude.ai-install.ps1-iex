// Application de comparaison de prix
class PriceComparator {
    constructor() {
        this.products = productsDatabase;
        this.cart = [];
        this.filteredProducts = [...this.products];

        this.init();
    }

    init() {
        this.bindEvents();
        this.renderProducts();
        this.updateResultsCount();
    }

    bindEvents() {
        // Recherche
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.filterProducts();
        });

        document.getElementById('searchBtn').addEventListener('click', () => {
            this.filterProducts();
        });

        document.getElementById('searchInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.filterProducts();
            }
        });

        // Filtres
        document.getElementById('categoryFilter').addEventListener('change', () => {
            this.filterProducts();
        });

        document.getElementById('sortFilter').addEventListener('change', () => {
            this.filterProducts();
        });
    }

    filterProducts() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        const category = document.getElementById('categoryFilter').value;
        const sortBy = document.getElementById('sortFilter').value;

        // Filtrer par recherche et catégorie
        this.filteredProducts = this.products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchTerm);
            const matchesCategory = category === 'all' || product.category === category;
            return matchesSearch && matchesCategory;
        });

        // Trier
        this.filteredProducts.sort((a, b) => {
            const minPriceA = Math.min(...Object.values(a.prices));
            const minPriceB = Math.min(...Object.values(b.prices));

            switch (sortBy) {
                case 'price-asc':
                    return minPriceA - minPriceB;
                case 'price-desc':
                    return minPriceB - minPriceA;
                case 'name':
                    return a.name.localeCompare(b.name);
                default:
                    return 0;
            }
        });

        this.renderProducts();
        this.updateResultsCount();
    }

    updateResultsCount() {
        const countEl = document.getElementById('resultsCount');
        const count = this.filteredProducts.length;
        countEl.textContent = `${count} produit${count > 1 ? 's' : ''} trouvé${count > 1 ? 's' : ''}`;
    }

    renderProducts() {
        const grid = document.getElementById('productGrid');

        if (this.filteredProducts.length === 0) {
            grid.innerHTML = `
                <div class="no-results">
                    <h3>Aucun produit trouvé</h3>
                    <p>Essayez de modifier vos critères de recherche</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = this.filteredProducts.map(product => this.createProductCard(product)).join('');

        // Ajouter les événements aux boutons
        grid.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.productId);
                this.toggleCart(productId);
            });
        });
    }

    createProductCard(product) {
        const pricesArray = Object.entries(product.prices)
            .map(([store, price]) => ({ store, price }))
            .sort((a, b) => a.price - b.price);

        const minPrice = pricesArray[0].price;
        const maxPrice = pricesArray[pricesArray.length - 1].price;
        const savings = ((maxPrice - minPrice) / maxPrice * 100).toFixed(0);

        const isInCart = this.cart.some(item => item.id === product.id);

        return `
            <div class="product-card">
                <div class="product-header">
                    <span class="product-name">${product.name}</span>
                    <span class="product-category">${categories[product.category]}</span>
                </div>
                <div class="product-unit">${product.unit}</div>
                <div class="price-comparison">
                    ${pricesArray.map((item, index) => `
                        <div class="price-row ${index === 0 ? 'best-price' : ''} ${index === pricesArray.length - 1 ? 'worst-price' : ''}">
                            <span class="store-name">
                                <span class="store-indicator ${item.store}"></span>
                                ${stores.find(s => s.id === item.store).name}
                            </span>
                            <span class="price-value">
                                ${item.price.toFixed(2)} €
                                ${index === 0 ? `<span class="savings-badge">-${savings}%</span>` : ''}
                            </span>
                        </div>
                    `).join('')}
                </div>
                <button class="add-to-cart ${isInCart ? 'added' : ''}" data-product-id="${product.id}">
                    ${isInCart ? '✓ Dans le panier' : '+ Ajouter au panier'}
                </button>
            </div>
        `;
    }

    toggleCart(productId) {
        const index = this.cart.findIndex(item => item.id === productId);

        if (index > -1) {
            this.cart.splice(index, 1);
        } else {
            const product = this.products.find(p => p.id === productId);
            if (product) {
                this.cart.push(product);
            }
        }

        this.renderProducts();
        this.renderCart();
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.renderProducts();
        this.renderCart();
    }

    renderCart() {
        const cartItems = document.getElementById('cartItems');
        const cartSummary = document.getElementById('cartSummary');

        if (this.cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Votre panier est vide. Ajoutez des produits pour comparer.</p>';
            cartSummary.style.display = 'none';
            return;
        }

        cartItems.innerHTML = this.cart.map(product => `
            <div class="cart-item">
                <span class="cart-item-name">${product.name} (${product.unit})</span>
                <button class="cart-item-remove" data-product-id="${product.id}">Retirer</button>
            </div>
        `).join('');

        // Événements de suppression
        cartItems.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.productId);
                this.removeFromCart(productId);
            });
        });

        // Calculer les totaux par magasin
        this.renderCartSummary();
    }

    renderCartSummary() {
        const cartSummary = document.getElementById('cartSummary');
        const storeTotals = document.getElementById('storeTotals');
        const bestDeal = document.getElementById('bestDeal');

        if (this.cart.length === 0) {
            cartSummary.style.display = 'none';
            return;
        }

        cartSummary.style.display = 'block';

        // Calculer le total par magasin
        const totals = {};
        stores.forEach(store => {
            totals[store.id] = 0;
        });

        this.cart.forEach(product => {
            Object.entries(product.prices).forEach(([storeId, price]) => {
                totals[storeId] += price;
            });
        });

        // Trier par prix
        const sortedTotals = Object.entries(totals)
            .map(([storeId, total]) => ({
                store: stores.find(s => s.id === storeId),
                total
            }))
            .sort((a, b) => a.total - b.total);

        const minTotal = sortedTotals[0].total;
        const maxTotal = sortedTotals[sortedTotals.length - 1].total;
        const totalSavings = maxTotal - minTotal;

        storeTotals.innerHTML = sortedTotals.map((item, index) => `
            <div class="store-total-card ${index === 0 ? 'best' : ''}">
                <div class="store-name">
                    <span class="store-indicator ${item.store.id}"></span>
                    ${item.store.name}
                </div>
                <div class="total-price">${item.total.toFixed(2)} €</div>
            </div>
        `).join('');

        bestDeal.innerHTML = `
            <h4>🏆 Meilleur choix : ${sortedTotals[0].store.name}</h4>
            <p>En faisant vos courses chez ${sortedTotals[0].store.name}, vous économisez jusqu'à :</p>
            <div class="savings">${totalSavings.toFixed(2)} €</div>
            <p>par rapport au magasin le plus cher (${sortedTotals[sortedTotals.length - 1].store.name})</p>
        `;
    }
}

// Initialiser l'application au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    new PriceComparator();
});
