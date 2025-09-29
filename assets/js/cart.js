// Cart page specific JavaScript

let shippingCost = 0;
let discountAmount = 0;
let promoCode = '';

// Initialize cart page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('cart.html')) {
        initializeCartPage();
    }
});

function initializeCartPage() {
    setupCartEventListeners();
    renderCartItems();
    updateCartSummary();
    loadRecommendedProducts();
}

function setupCartEventListeners() {
    // Shipping options
    document.querySelectorAll('input[name="shipping"]').forEach(radio => {
        radio.addEventListener('change', function() {
            shippingCost = parseFloat(this.value);
            updateCartSummary();
        });
    });
    
    // Promo code input
    const promoInput = document.getElementById('promo-code');
    if (promoInput) {
        promoInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                applyPromoCode();
            }
        });
    }
}

function renderCartItems() {
    const container = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    const continueShopping = document.getElementById('continue-shopping');
    const summaryContainer = document.getElementById('cart-summary-container');
    
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = '';
        emptyCart?.classList.remove('d-none');
        continueShopping?.classList.add('d-none');
        summaryContainer.style.display = 'none';
        return;
    }
    
    emptyCart?.classList.add('d-none');
    continueShopping?.classList.remove('d-none');
    summaryContainer.style.display = 'block';
    
    container.innerHTML = '';
    
    cart.forEach((item, index) => {
        const product = getProductById(item.id);
        const cartItem = createCartItemElement(item, product, index);
        container.appendChild(cartItem);
    });
}

function createCartItemElement(item, product, index) {
    const div = document.createElement('div');
    div.className = 'card mb-3 cart-item';
    div.setAttribute('data-item-id', item.id);
    
    const itemTotal = item.price * item.quantity;
    const maxStock = product ? product.stock : 99;
    
    div.innerHTML = `
        <div class="card-body">
            <div class="row align-items-center">
                <!-- Product Image -->
                <div class="col-md-2 col-sm-3">
                    <img src="${product ? product.image : 'https://via.placeholder.com/150'}" 
                         alt="${item.name}" 
                         class="img-fluid rounded"
                         style="height: 80px; object-fit: cover;">
                </div>
                
                <!-- Product Info -->
                <div class="col-md-3 col-sm-4">
                    <h6 class="mb-1">
                        <a href="product.html?id=${item.id}" class="text-decoration-none text-dark">
                            ${item.name}
                        </a>
                    </h6>
                    <small class="text-muted">
                        ${product ? product.description.substring(0, 50) + '...' : 'Description du produit'}
                    </small>
                    <div class="mt-1">
                        <small class="text-muted">Prix unitaire: ${formatPrice(item.price)}</small>
                    </div>
                </div>
                
                <!-- Quantity Controls -->
                <div class="col-md-3 col-sm-3">
                    <label class="form-label small text-muted">Quantité</label>
                    <div class="input-group input-group-sm">
                        <button class="btn btn-outline-secondary" type="button" 
                                onclick="updateItemQuantity(${item.id}, ${item.quantity - 1})"
                                ${item.quantity <= 1 ? 'disabled' : ''}>
                            <i class="bi bi-dash"></i>
                        </button>
                        <input type="number" class="form-control text-center" 
                               value="${item.quantity}" 
                               min="1" 
                               max="${maxStock}"
                               onchange="updateItemQuantity(${item.id}, this.value)"
                               style="max-width: 70px;">
                        <button class="btn btn-outline-secondary" type="button" 
                                onclick="updateItemQuantity(${item.id}, ${item.quantity + 1})"
                                ${item.quantity >= maxStock ? 'disabled' : ''}>
                            <i class="bi bi-plus"></i>
                        </button>
                    </div>
                    ${maxStock <= 5 ? `<small class="text-warning">Stock limité: ${maxStock}</small>` : ''}
                </div>
                
                <!-- Price -->
                <div class="col-md-2 col-sm-2 text-center">
                    <div class="fw-bold text-primary">${formatPrice(itemTotal)}</div>
                    ${item.quantity > 1 ? `<small class="text-muted">${item.quantity} × ${formatPrice(item.price)}</small>` : ''}
                </div>
                
                <!-- Remove Button -->
                <div class="col-md-2 col-sm-12 text-center">
                    <button class="btn btn-outline-danger btn-sm" 
                            onclick="removeCartItem(${item.id})"
                            title="Supprimer du panier">
                        <i class="bi bi-trash"></i>
                        <span class="d-sm-none ms-1">Supprimer</span>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return div;
}

function updateItemQuantity(productId, newQuantity) {
    const quantity = Math.max(1, parseInt(newQuantity) || 1);
    updateCartQuantity(productId, quantity);
    renderCartItems();
    updateCartSummary();
}

function removeCartItem(productId) {
    // Add animation before removing
    const itemElement = document.querySelector(`[data-item-id="${productId}"]`);
    if (itemElement) {
        itemElement.style.transform = 'translateX(-100%)';
        itemElement.style.opacity = '0';
        itemElement.style.transition = 'all 0.3s ease';
        
        setTimeout(() => {
            removeFromCart(productId);
            renderCartItems();
            updateCartSummary();
        }, 300);
    } else {
        removeFromCart(productId);
        renderCartItems();
        updateCartSummary();
    }
}

function updateCartSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    // Update shipping cost display
    updateShippingDisplay(subtotal);
    
    // Calculate final total
    const total = subtotal + shippingCost - discountAmount;
    
    // Update DOM elements
    document.getElementById('items-count').textContent = totalItems;
    document.getElementById('subtotal').textContent = formatPrice(subtotal);
    document.getElementById('total').textContent = formatPrice(total);
    
    // Update free shipping progress
    updateFreeShippingProgress(subtotal);
    
    // Update modal values
    document.getElementById('modal-total').textContent = formatPrice(total);
    document.getElementById('modal-items').textContent = totalItems;
    
    // Update checkout button state
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }
}

function updateShippingDisplay(subtotal) {
    const shippingElement = document.getElementById('shipping-cost');
    
    if (subtotal >= 50) {
        shippingElement.textContent = 'Gratuite';
        shippingElement.className = 'text-success';
        // If express shipping is selected, still show the cost
        if (shippingCost > 0) {
            shippingElement.textContent = formatPrice(shippingCost);
            shippingElement.className = '';
        }
    } else {
        if (shippingCost === 0) {
            shippingElement.textContent = 'Gratuite';
            shippingElement.className = 'text-success';
        } else {
            shippingElement.textContent = formatPrice(shippingCost);
            shippingElement.className = '';
        }
    }
}

function updateFreeShippingProgress(subtotal) {
    const progressContainer = document.getElementById('free-shipping-progress');
    const progressBar = document.getElementById('progress-bar');
    const remainingAmount = document.getElementById('remaining-amount');
    
    if (!progressContainer || !progressBar || !remainingAmount) return;
    
    const freeShippingThreshold = 50;
    
    if (subtotal >= freeShippingThreshold) {
        progressContainer.innerHTML = `
            <div class="alert alert-success alert-sm py-2 mb-0">
                <i class="bi bi-check-circle me-1"></i>
                <small>Félicitations ! Vous bénéficiez de la livraison gratuite !</small>
            </div>
        `;
    } else {
        const remaining = freeShippingThreshold - subtotal;
        const progress = (subtotal / freeShippingThreshold) * 100;
        
        remainingAmount.textContent = formatPrice(remaining);
        progressBar.style.width = `${Math.min(progress, 100)}%`;
    }
}

function applyPromoCode() {
    const input = document.getElementById('promo-code');
    const code = input.value.trim().toUpperCase();
    
    if (!code) {
        showToast('Veuillez entrer un code promo', 'warning');
        return;
    }
    
    // Simulate promo code validation
    const validCodes = {
        'WELCOME10': { type: 'percentage', value: 10, description: '10% de réduction' },
        'SAVE20': { type: 'fixed', value: 20, description: '20€ de réduction' },
        'FREESHIP': { type: 'shipping', value: 0, description: 'Livraison gratuite' }
    };
    
    if (validCodes[code]) {
        const promo = validCodes[code];
        const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        
        promoCode = code;
        
        switch (promo.type) {
            case 'percentage':
                discountAmount = (subtotal * promo.value) / 100;
                break;
            case 'fixed':
                discountAmount = Math.min(promo.value, subtotal);
                break;
            case 'shipping':
                shippingCost = 0;
                document.getElementById('standard').checked = true;
                break;
        }
        
        // Show discount row
        const discountRow = document.getElementById('discount-row');
        const discountAmountElement = document.getElementById('discount-amount');
        
        if (promo.type !== 'shipping') {
            discountRow.style.display = 'flex !important';
            discountRow.classList.remove('d-none');
            discountAmountElement.textContent = `-${formatPrice(discountAmount)}`;
        }
        
        updateCartSummary();
        showToast(`Code promo appliqué : ${promo.description}`, 'success');
        input.value = '';
        
        // Disable the input and button
        input.disabled = true;
        input.placeholder = `Code appliqué: ${code}`;
        
    } else {
        showToast('Code promo invalide', 'error');
        input.value = '';
    }
}

function loadRecommendedProducts() {
    if (cart.length === 0) return;
    
    // Get categories from cart items
    const cartCategories = cart.map(item => {
        const product = getProductById(item.id);
        return product ? product.category : null;
    }).filter(cat => cat !== null);
    
    // Get recommended products from same categories, excluding cart items
    const cartIds = cart.map(item => item.id);
    const recommended = products
        .filter(p => cartCategories.includes(p.category) && !cartIds.includes(p.id))
        .slice(0, 4);
    
    if (recommended.length === 0) return;
    
    const container = document.getElementById('recommended-products');
    const section = document.getElementById('recommended-section');
    
    if (!container || !section) return;
    
    container.innerHTML = '';
    
    recommended.forEach(product => {
        const productCard = createRecommendedProductCard(product);
        container.appendChild(productCard);
    });
    
    section.style.display = 'block';
}

function createRecommendedProductCard(product) {
    const col = document.createElement('div');
    col.className = 'col-lg-3 col-md-6';
    
    col.innerHTML = `
        <div class="card h-100 shadow-sm product-card">
            <img src="${product.image}" class="card-img-top" alt="${product.name}" 
                 style="height: 200px; object-fit: cover;">
            <div class="card-body d-flex flex-column">
                <h6 class="card-title">
                    <a href="product.html?id=${product.id}" class="text-decoration-none text-dark">
                        ${product.name}
                    </a>
                </h6>
                <p class="card-text text-muted small flex-grow-1">${product.description.substring(0, 80)}...</p>
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <span class="fw-bold text-primary">${formatPrice(product.price)}</span>
                    <div class="text-warning small">
                        ${generateStars(product.rating)}
                    </div>
                </div>
                <button class="btn btn-outline-primary btn-sm" 
                        onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
                    <i class="bi bi-cart-plus"></i> Ajouter au panier
                </button>
            </div>
        </div>
    `;
    
    return col;
}

function proceedToCheckout() {
    if (cart.length === 0) {
        showToast('Votre panier est vide', 'warning');
        return;
    }
    
    const modal = new bootstrap.Modal(document.getElementById('checkoutModal'));
    modal.show();
}

function simulatePayment() {
    const modal = bootstrap.Modal.getInstance(document.getElementById('checkoutModal'));
    const total = cart.reduce((total, item) => total + (item.price * item.quantity), 0) + shippingCost - discountAmount;
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    
    // Close modal
    modal.hide();
    
    // Show loading
    showToast('Traitement du paiement...', 'info');
    
    setTimeout(() => {
        // Simulate successful payment
        showToast(`Paiement réussi ! Commande de ${formatPrice(total)} confirmée.`, 'success');
        
        // Clear cart
        clearCart();
        renderCartItems();
        updateCartSummary();
        
        // Hide recommended section
        document.getElementById('recommended-section').style.display = 'none';
        
        // Show success message
        setTimeout(() => {
            showToast('Un email de confirmation vous a été envoyé.', 'info');
        }, 2000);
        
    }, 3000);
}

// Global functions for HTML onclick events
window.updateItemQuantity = updateItemQuantity;
window.removeCartItem = removeCartItem;
window.applyPromoCode = applyPromoCode;
window.proceedToCheckout = proceedToCheckout;
window.simulatePayment = simulatePayment;