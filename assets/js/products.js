// Products page specific JavaScript

let currentPage = 1;
const itemsPerPage = 6;
let filteredProducts = [];
let currentView = 'grid';

// Initialize products page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('products.html')) {
        initializeProductsPage();
    }
});

function initializeProductsPage() {
    filteredProducts = [...products];
    
    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const searchTerm = urlParams.get('search');
    const category = urlParams.get('category');
    
    if (searchTerm) {
        document.getElementById('search-input').value = searchTerm;
        applyFilters();
    }
    
    if (category) {
        document.querySelector(`input[value="${category}"]`).checked = true;
        applyFilters();
    }
    
    setupEventListeners();
    renderProducts();
    updateResultsCount();
}

function setupEventListeners() {
    // Search input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(applyFilters, 300));
    }
    
    // Category filters
    document.querySelectorAll('input[name="category"]').forEach(radio => {
        radio.addEventListener('change', applyFilters);
    });
    
    // Price filters
    const priceMin = document.getElementById('price-min');
    const priceMax = document.getElementById('price-max');
    const priceRange = document.getElementById('price-range');
    
    if (priceMin && priceMax && priceRange) {
        priceMin.addEventListener('input', debounce(applyFilters, 300));
        priceMax.addEventListener('input', debounce(applyFilters, 300));
        priceRange.addEventListener('input', function() {
            priceMax.value = this.value;
            applyFilters();
        });
    }
    
    // Rating filter
    document.querySelectorAll('input[name="rating"]').forEach(radio => {
        radio.addEventListener('change', applyFilters);
    });
    
    // Sort select
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortProducts(this.value);
            renderProducts();
        });
    }
    
    // View toggles
    const viewGrid = document.getElementById('view-grid');
    const viewList = document.getElementById('view-list');
    
    if (viewGrid && viewList) {
        viewGrid.addEventListener('click', () => switchView('grid'));
        viewList.addEventListener('click', () => switchView('list'));
    }
    
    // Clear filters
    const clearFilters = document.getElementById('clear-filters');
    if (clearFilters) {
        clearFilters.addEventListener('click', resetFilters);
    }
    
    // Reset search
    const resetSearch = document.getElementById('reset-search');
    if (resetSearch) {
        resetSearch.addEventListener('click', resetFilters);
    }
    
    // Category dropdown filters
    document.querySelectorAll('.category-filter').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.dataset.category;
            document.querySelector(`input[value="${category}"]`).checked = true;
            applyFilters();
        });
    });
}

function applyFilters() {
    const searchTerm = document.getElementById('search-input')?.value.toLowerCase() || '';
    const selectedCategory = document.querySelector('input[name="category"]:checked')?.value || '';
    const minPrice = parseInt(document.getElementById('price-min')?.value) || 0;
    const maxPrice = parseInt(document.getElementById('price-max')?.value) || 1000;
    const minRating = parseFloat(document.querySelector('input[name="rating"]:checked')?.value) || 0;
    
    filteredProducts = products.filter(product => {
        const matchesSearch = !searchTerm || 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);
        
        const matchesCategory = !selectedCategory || product.category === selectedCategory;
        const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
        const matchesRating = product.rating >= minRating;
        
        return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    });
    
    currentPage = 1;
    updateResultsCount();
    renderProducts();
    updateCategoryCounts();
}

function sortProducts(sortBy) {
    switch (sortBy) {
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'price':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating-desc':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => b.id - a.id);
            break;
        default:
            break;
    }
}

function renderProducts() {
    const container = document.getElementById('products-container');
    const loading = document.getElementById('loading');
    const noResults = document.getElementById('no-results');
    
    if (!container) return;
    
    // Show loading
    loading?.classList.remove('d-none');
    container.innerHTML = '';
    noResults?.classList.add('d-none');
    
    setTimeout(() => {
        loading?.classList.add('d-none');
        
        if (filteredProducts.length === 0) {
            noResults?.classList.remove('d-none');
            return;
        }
        
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const pageProducts = filteredProducts.slice(startIndex, endIndex);
        
        pageProducts.forEach(product => {
            const productCard = createProductCard(product);
            container.appendChild(productCard);
        });
        
        renderPagination();
        
        // Add animations
        container.querySelectorAll('.product-card').forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('fade-in-up');
            }, index * 100);
        });
    }, 500);
}

function createProductCard(product) {
    const col = document.createElement('div');
    col.className = currentView === 'grid' ? 'col-lg-4 col-md-6' : 'col-12';
    
    const isOnSale = product.originalPrice && product.originalPrice > product.price;
    const discount = isOnSale ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
    
    col.innerHTML = `
        <div class="card h-100 shadow-sm product-card ${currentView === 'list' ? 'product-card-list' : ''}">
            ${currentView === 'grid' ? `
                <div class="position-relative">
                    <img src="${product.image}" class="card-img-top" alt="${product.name}" style="height: 250px; object-fit: cover;">
                    ${isOnSale ? `<span class="badge bg-danger position-absolute top-0 end-0 m-2">-${discount}%</span>` : ''}
                    ${product.stock <= 5 ? '<span class="badge bg-warning position-absolute top-0 start-0 m-2">Stock limité</span>' : ''}
                </div>
            ` : ''}
            
            <div class="card-body d-flex ${currentView === 'list' ? 'flex-row' : 'flex-column'}">
                ${currentView === 'list' ? `
                    <div class="me-4" style="min-width: 200px;">
                        <img src="${product.image}" alt="${product.name}" class="img-fluid rounded" style="width: 200px; height: 150px; object-fit: cover;">
                    </div>
                ` : ''}
                
                <div class="flex-grow-1">
                    <h5 class="card-title">
                        <a href="product.html?id=${product.id}" class="text-decoration-none text-dark">
                            ${product.name}
                        </a>
                    </h5>
                    <p class="card-text text-muted ${currentView === 'grid' ? 'flex-grow-1' : ''}">${product.description}</p>
                    
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <div>
                            ${isOnSale ? `<span class="text-decoration-line-through text-muted me-2">${product.originalPrice}€</span>` : ''}
                            <span class="h5 text-primary fw-bold">${product.price}€</span>
                        </div>
                        <div class="text-warning">
                            ${generateStars(product.rating)}
                        </div>
                    </div>
                    
                    <div class="d-flex justify-content-between align-items-center">
                        <small class="text-muted">Stock: ${product.stock}</small>
                        <button class="btn btn-primary" onclick="addToCart(${product.id}, '${product.name}', ${product.price})" 
                                ${product.stock === 0 ? 'disabled' : ''}>
                            <i class="bi bi-cart-plus"></i> 
                            ${product.stock === 0 ? 'Rupture' : 'Ajouter'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    return col;
}

function switchView(view) {
    currentView = view;
    
    // Update buttons
    document.getElementById('view-grid').classList.toggle('active', view === 'grid');
    document.getElementById('view-list').classList.toggle('active', view === 'list');
    
    renderProducts();
}

function renderPagination() {
    const pagination = document.getElementById('pagination');
    if (!pagination) return;
    
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `
        <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
            <button class="page-link" onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
                <i class="bi bi-chevron-left"></i>
            </button>
        </li>
    `;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            paginationHTML += `
                <li class="page-item ${i === currentPage ? 'active' : ''}">
                    <button class="page-link" onclick="changePage(${i})">${i}</button>
                </li>
            `;
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            paginationHTML += '<li class="page-item disabled"><span class="page-link">...</span></li>';
        }
    }
    
    // Next button
    paginationHTML += `
        <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
            <button class="page-link" onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>
                <i class="bi bi-chevron-right"></i>
            </button>
        </li>
    `;
    
    pagination.innerHTML = paginationHTML;
}

function changePage(page) {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    renderProducts();
    
    // Scroll to top of products
    document.querySelector('.col-lg-9').scrollIntoView({ behavior: 'smooth' });
}

function updateResultsCount() {
    const resultsCount = document.getElementById('results-count');
    if (resultsCount) {
        const count = filteredProducts.length;
        const text = count === 1 ? 'produit trouvé' : 'produits trouvés';
        resultsCount.textContent = `${count} ${text}`;
    }
}

function updateCategoryCounts() {
    const categories = ['all', 'electronics', 'clothing', 'accessories'];
    
    categories.forEach(category => {
        const countElement = document.getElementById(`count-${category}`);
        if (countElement) {
            let count;
            if (category === 'all') {
                count = products.length;
            } else {
                count = products.filter(p => p.category === category).length;
            }
            countElement.textContent = count;
        }
    });
}

function resetFilters() {
    // Reset all form inputs
    document.getElementById('search-input').value = '';
    document.querySelector('input[name="category"][value=""]').checked = true;
    document.getElementById('price-min').value = '0';
    document.getElementById('price-max').value = '1000';
    document.getElementById('price-range').value = '1000';
    document.querySelector('input[name="rating"][value="0"]').checked = true;
    document.getElementById('sort-select').value = 'name';
    
    // Reset URL
    window.history.replaceState({}, document.title, window.location.pathname);
    
    // Apply filters
    applyFilters();
}

// Global functions for HTML onclick events
window.changePage = changePage;
window.addToCart = addToCart;