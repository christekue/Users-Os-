// Product detail page JavaScript

let currentProduct = null;
let selectedQuantity = 1;

// Initialize product page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('product.html')) {
        initializeProductPage();
    }
});

function initializeProductPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (productId) {
        loadProduct(parseInt(productId));
    } else {
        showProductNotFound();
    }
}

function loadProduct(productId) {
    currentProduct = getProductById(productId);
    
    if (currentProduct) {
        renderProductDetails();
        loadRelatedProducts();
    } else {
        showProductNotFound();
    }
}

function renderProductDetails() {
    const container = document.getElementById('product-details');
    const breadcrumb = document.getElementById('breadcrumb-product');
    
    if (!container || !currentProduct) return;
    
    // Update breadcrumb
    if (breadcrumb) {
        breadcrumb.textContent = currentProduct.name;
    }
    
    // Update page title
    document.title = `${currentProduct.name} - Lajoie E-commerce`;
    
    const isOnSale = currentProduct.originalPrice && currentProduct.originalPrice > currentProduct.price;
    const discount = isOnSale ? Math.round(((currentProduct.originalPrice - currentProduct.price) / currentProduct.originalPrice) * 100) : 0;
    
    container.innerHTML = `
        <!-- Product Images -->
        <div class="col-lg-6 mb-4">
            <div class="product-image-container">
                <div class="main-image position-relative">
                    <img src="${currentProduct.image}" 
                         alt="${currentProduct.name}" 
                         class="img-fluid rounded shadow-sm w-100 main-product-image" 
                         style="height: 500px; object-fit: cover; cursor: pointer;"
                         onclick="openImageModal('${currentProduct.image}', '${currentProduct.name}')">
                    
                    ${isOnSale ? `
                        <div class="position-absolute top-0 end-0 m-3">
                            <span class="badge bg-danger fs-6 px-3 py-2">-${discount}%</span>
                        </div>
                    ` : ''}
                    
                    ${currentProduct.stock <= 5 && currentProduct.stock > 0 ? `
                        <div class="position-absolute top-0 start-0 m-3">
                            <span class="badge bg-warning fs-6 px-3 py-2">Stock limité</span>
                        </div>
                    ` : ''}
                    
                    ${currentProduct.stock === 0 ? `
                        <div class="position-absolute top-0 start-0 m-3">
                            <span class="badge bg-secondary fs-6 px-3 py-2">Rupture de stock</span>
                        </div>
                    ` : ''}
                </div>
                
                <!-- Thumbnail images (simulated) -->
                <div class="row mt-3 g-2">
                    <div class="col-3">
                        <img src="${currentProduct.image}" alt="Vue 1" class="img-fluid rounded border thumbnail-image" 
                             style="height: 80px; object-fit: cover; cursor: pointer;" 
                             onclick="changeMainImage('${currentProduct.image}')">
                    </div>
                    <div class="col-3">
                        <img src="${currentProduct.image}" alt="Vue 2" class="img-fluid rounded border thumbnail-image opacity-50" 
                             style="height: 80px; object-fit: cover; cursor: pointer;"
                             onclick="changeMainImage('${currentProduct.image}')">
                    </div>
                    <div class="col-3">
                        <img src="${currentProduct.image}" alt="Vue 3" class="img-fluid rounded border thumbnail-image opacity-50" 
                             style="height: 80px; object-fit: cover; cursor: pointer;"
                             onclick="changeMainImage('${currentProduct.image}')">
                    </div>
                    <div class="col-3">
                        <img src="${currentProduct.image}" alt="Vue 4" class="img-fluid rounded border thumbnail-image opacity-50" 
                             style="height: 80px; object-fit: cover; cursor: pointer;"
                             onclick="changeMainImage('${currentProduct.image}')">
                    </div>
                </div>
            </div>
        </div>

        <!-- Product Information -->
        <div class="col-lg-6">
            <div class="product-info">
                <!-- Product Title -->
                <h1 class="display-5 fw-bold text-primary mb-3">${currentProduct.name}</h1>
                
                <!-- Rating -->
                <div class="d-flex align-items-center mb-3">
                    <div class="text-warning me-2">
                        ${generateStars(currentProduct.rating)}
                    </div>
                    <span class="text-muted">(${currentProduct.rating}/5 - 128 avis)</span>
                </div>
                
                <!-- Price -->
                <div class="price-section mb-4">
                    ${isOnSale ? `
                        <div class="d-flex align-items-center mb-2">
                            <span class="text-decoration-line-through text-muted h4 me-3">${currentProduct.originalPrice}€</span>
                            <span class="badge bg-danger">Économisez ${currentProduct.originalPrice - currentProduct.price}€</span>
                        </div>
                    ` : ''}
                    <div class="h2 text-primary fw-bold">${currentProduct.price}€</div>
                    <small class="text-muted">Prix TTC, livraison non incluse</small>
                </div>
                
                <!-- Description -->
                <div class="mb-4">
                    <h5 class="fw-bold">Description</h5>
                    <p class="text-muted">${currentProduct.description}</p>
                    <p class="text-muted">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                    </p>
                </div>
                
                <!-- Stock Info -->
                <div class="mb-4">
                    <div class="d-flex align-items-center">
                        <i class="bi bi-box-seam text-muted me-2"></i>
                        <span class="text-muted">Stock disponible: </span>
                        <span class="fw-bold ms-1 ${currentProduct.stock <= 5 ? 'text-warning' : 'text-success'}">
                            ${currentProduct.stock > 0 ? `${currentProduct.stock} unités` : 'Rupture de stock'}
                        </span>
                    </div>
                </div>
                
                <!-- Quantity and Add to Cart -->
                <div class="mb-4">
                    <div class="row g-3 align-items-end">
                        <div class="col-md-4">
                            <label for="quantity" class="form-label fw-bold">Quantité</label>
                            <div class="input-group">
                                <button class="btn btn-outline-secondary" type="button" onclick="changeQuantity(-1)">
                                    <i class="bi bi-dash"></i>
                                </button>
                                <input type="number" class="form-control text-center" id="quantity" 
                                       value="1" min="1" max="${currentProduct.stock}" 
                                       onchange="updateQuantity(this.value)" ${currentProduct.stock === 0 ? 'disabled' : ''}>
                                <button class="btn btn-outline-secondary" type="button" onclick="changeQuantity(1)">
                                    <i class="bi bi-plus"></i>
                                </button>
                            </div>
                        </div>
                        <div class="col-md-8">
                            <button class="btn btn-primary btn-lg w-100" id="add-to-cart-btn"
                                    onclick="addProductToCart()" ${currentProduct.stock === 0 ? 'disabled' : ''}>
                                <i class="bi bi-cart-plus"></i> 
                                ${currentProduct.stock === 0 ? 'Rupture de stock' : 'Ajouter au panier'}
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- Actions -->
                <div class="mb-4">
                    <div class="row g-2">
                        <div class="col-6">
                            <button class="btn btn-outline-primary w-100">
                                <i class="bi bi-heart"></i> Ajouter aux favoris
                            </button>
                        </div>
                        <div class="col-6">
                            <button class="btn btn-outline-secondary w-100">
                                <i class="bi bi-share"></i> Partager
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- Product Features -->
                <div class="mb-4">
                    <h5 class="fw-bold mb-3">Caractéristiques</h5>
                    <ul class="list-unstyled">
                        <li class="mb-2">
                            <i class="bi bi-check-circle text-success me-2"></i>
                            Garantie 2 ans constructeur
                        </li>
                        <li class="mb-2">
                            <i class="bi bi-check-circle text-success me-2"></i>
                            Livraison gratuite dès 50€
                        </li>
                        <li class="mb-2">
                            <i class="bi bi-check-circle text-success me-2"></i>
                            Retour gratuit sous 30 jours
                        </li>
                        <li class="mb-2">
                            <i class="bi bi-check-circle text-success me-2"></i>
                            Support technique disponible
                        </li>
                    </ul>
                </div>
                
                <!-- Delivery Info -->
                <div class="bg-light p-3 rounded">
                    <h6 class="fw-bold mb-2">
                        <i class="bi bi-truck text-primary me-2"></i>
                        Informations de livraison
                    </h6>
                    <div class="row g-3 text-sm">
                        <div class="col-6">
                            <div class="d-flex align-items-center">
                                <i class="bi bi-clock text-muted me-2"></i>
                                <div>
                                    <div class="fw-bold">Livraison standard</div>
                                    <small class="text-muted">3-5 jours ouvrés</small>
                                </div>
                            </div>
                        </div>
                        <div class="col-6">
                            <div class="d-flex align-items-center">
                                <i class="bi bi-lightning text-warning me-2"></i>
                                <div>
                                    <div class="fw-bold">Livraison express</div>
                                    <small class="text-muted">24-48h (+9.90€)</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Show the product details
    container.style.display = 'block';
}

function changeQuantity(change) {
    const quantityInput = document.getElementById('quantity');
    if (!quantityInput || !currentProduct) return;
    
    const currentQuantity = parseInt(quantityInput.value);
    const newQuantity = Math.max(1, Math.min(currentProduct.stock, currentQuantity + change));
    
    quantityInput.value = newQuantity;
    selectedQuantity = newQuantity;
}

function updateQuantity(value) {
    const quantity = Math.max(1, Math.min(currentProduct.stock, parseInt(value) || 1));
    document.getElementById('quantity').value = quantity;
    selectedQuantity = quantity;
}

function addProductToCart() {
    if (!currentProduct || currentProduct.stock === 0) return;
    
    const quantity = selectedQuantity;
    addToCart(currentProduct.id, currentProduct.name, currentProduct.price, quantity);
    
    // Update button temporarily
    const button = document.getElementById('add-to-cart-btn');
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="loading"></span> Ajouté au panier !';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
    }, 2000);
}

function changeMainImage(src) {
    const mainImage = document.querySelector('.main-product-image');
    if (mainImage) {
        mainImage.src = src;
    }
    
    // Update thumbnail selection
    document.querySelectorAll('.thumbnail-image').forEach(thumb => {
        thumb.classList.add('opacity-50');
    });
    event.target.classList.remove('opacity-50');
}

function openImageModal(src, alt) {
    const modal = new bootstrap.Modal(document.getElementById('imageModal'));
    const modalImage = document.getElementById('modal-image');
    
    modalImage.src = src;
    modalImage.alt = alt;
    modal.show();
}

function loadRelatedProducts() {
    if (!currentProduct) return;
    
    // Get products from same category, excluding current product
    const relatedProducts = products
        .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
        .slice(0, 4);
    
    if (relatedProducts.length === 0) return;
    
    const container = document.getElementById('related-products');
    const section = document.getElementById('related-products-section');
    
    if (!container || !section) return;
    
    container.innerHTML = '';
    
    relatedProducts.forEach(product => {
        const productCard = createRelatedProductCard(product);
        container.appendChild(productCard);
    });
    
    section.style.display = 'block';
}

function createRelatedProductCard(product) {
    const col = document.createElement('div');
    col.className = 'col-lg-3 col-md-6';
    
    const isOnSale = product.originalPrice && product.originalPrice > product.price;
    
    col.innerHTML = `
        <div class="card h-100 shadow-sm product-card">
            <div class="position-relative">
                <img src="${product.image}" class="card-img-top" alt="${product.name}" 
                     style="height: 200px; object-fit: cover;">
                ${isOnSale ? '<span class="badge bg-danger position-absolute top-0 end-0 m-2">Promo</span>' : ''}
            </div>
            <div class="card-body d-flex flex-column">
                <h6 class="card-title">
                    <a href="product.html?id=${product.id}" class="text-decoration-none text-dark">
                        ${product.name}
                    </a>
                </h6>
                <p class="card-text text-muted small flex-grow-1">${product.description.substring(0, 80)}...</p>
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <span class="fw-bold text-primary">${product.price}€</span>
                    <div class="text-warning small">
                        ${generateStars(product.rating)}
                    </div>
                </div>
                <button class="btn btn-outline-primary btn-sm" 
                        onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
                    <i class="bi bi-cart-plus"></i> Ajouter
                </button>
            </div>
        </div>
    `;
    
    return col;
}

function showProductNotFound() {
    document.getElementById('product-details').style.display = 'none';
    document.getElementById('product-not-found').classList.remove('d-none');
}

// Global functions for HTML onclick events
window.changeQuantity = changeQuantity;
window.updateQuantity = updateQuantity;
window.addProductToCart = addProductToCart;
window.changeMainImage = changeMainImage;
window.openImageModal = openImageModal;