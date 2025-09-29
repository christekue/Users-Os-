// Main JavaScript for Lajoie E-commerce

// Global variables
let cart = JSON.parse(localStorage.getItem('lajoie_cart')) || [];
let products = [
    {
        id: 1,
        name: 'Casque Audio Premium',
        price: 159,
        originalPrice: 199,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        category: 'electronics',
        rating: 4,
        description: 'Casque sans fil haute qualité avec réduction de bruit active.',
        stock: 15
    },
    {
        id: 2,
        name: 'Montre Connectée',
        price: 299,
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        category: 'electronics',
        rating: 5,
        description: 'Montre intelligente avec suivi fitness et notifications.',
        stock: 8
    },
    {
        id: 3,
        name: 'Sneakers Premium',
        price: 129,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        category: 'clothing',
        rating: 4.5,
        description: 'Chaussures de sport confortables et stylées pour tous les jours.',
        stock: 25
    },
    {
        id: 4,
        name: 'Sac à Dos Design',
        price: 89,
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        category: 'accessories',
        rating: 4,
        description: 'Sac à dos moderne et fonctionnel pour le travail et les voyages.',
        stock: 12
    },
    {
        id: 5,
        name: 'Smartphone Pro',
        price: 699,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        category: 'electronics',
        rating: 5,
        description: 'Smartphone dernière génération avec appareil photo professionnel.',
        stock: 10
    },
    {
        id: 6,
        name: 'Veste en Cuir',
        price: 249,
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        category: 'clothing',
        rating: 4.5,
        description: 'Veste en cuir véritable, style intemporel et qualité premium.',
        stock: 6
    },
    {
        id: 7,
        name: 'Tablette Graphique',
        price: 199,
        image: 'https://images.unsplash.com/photo-1585337154064-2ad5f2c2684d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        category: 'electronics',
        rating: 4,
        description: 'Tablette graphique professionnelle pour designers et artistes.',
        stock: 18
    },
    {
        id: 8,
        name: 'Lunettes de Soleil',
        price: 79,
        image: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        category: 'accessories',
        rating: 4,
        description: 'Lunettes de soleil polarisées avec protection UV optimale.',
        stock: 30
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    initializeEventListeners();
    
    // Add animation to elements when they come into view
    observeElements();
});

// Event Listeners
function initializeEventListeners() {
    // Newsletter form
    const newsletterForm = document.querySelector('form');
    if (newsletterForm && newsletterForm.querySelector('input[type="email"]')) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
    
    // Search functionality
    const searchForm = document.querySelector('.navbar form');
    if (searchForm) {
        searchForm.addEventListener('submit', handleSearch);
        
        const searchInput = searchForm.querySelector('input[type="search"]');
        if (searchInput) {
            searchInput.addEventListener('input', handleSearchInput);
        }
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Cart Management
function addToCart(productId, productName, productPrice, quantity = 1) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            quantity: quantity
        });
    }
    
    updateCartCount();
    saveCartToLocalStorage();
    showToast(`${productName} ajouté au panier !`, 'success');
    
    // Add visual feedback
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="loading"></span> Ajouté !';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
    }, 1500);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    saveCartToLocalStorage();
    showToast('Produit retiré du panier', 'info');
}

function updateCartQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            updateCartCount();
            saveCartToLocalStorage();
        }
    }
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        // Add animation
        cartCount.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartCount.style.transform = 'scale(1)';
        }, 200);
    }
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function clearCart() {
    cart = [];
    updateCartCount();
    saveCartToLocalStorage();
}

function saveCartToLocalStorage() {
    localStorage.setItem('lajoie_cart', JSON.stringify(cart));
}

// Search Functionality
function handleSearch(e) {
    e.preventDefault();
    const searchTerm = e.target.querySelector('input[type="search"]').value.trim();
    if (searchTerm) {
        // Redirect to products page with search parameter
        window.location.href = `products.html?search=${encodeURIComponent(searchTerm)}`;
    }
}

function handleSearchInput(e) {
    const searchTerm = e.target.value.trim().toLowerCase();
    
    if (searchTerm.length >= 2) {
        const results = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        ).slice(0, 5);
        
        showSearchResults(results, e.target);
    } else {
        hideSearchResults();
    }
}

function showSearchResults(results, inputElement) {
    hideSearchResults();
    
    if (results.length === 0) return;
    
    const resultsContainer = document.createElement('div');
    resultsContainer.className = 'search-results position-absolute';
    resultsContainer.style.display = 'block';
    
    results.forEach(product => {
        const resultItem = document.createElement('div');
        resultItem.className = 'search-item d-flex align-items-center';
        resultItem.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="me-3" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;">
            <div>
                <div class="fw-bold">${product.name}</div>
                <div class="text-muted small">${product.price}€</div>
            </div>
        `;
        
        resultItem.addEventListener('click', () => {
            window.location.href = `product.html?id=${product.id}`;
        });
        
        resultsContainer.appendChild(resultItem);
    });
    
    const searchContainer = inputElement.closest('.d-flex');
    searchContainer.style.position = 'relative';
    searchContainer.appendChild(resultsContainer);
    
    // Hide results when clicking outside
    document.addEventListener('click', function hideOnClickOutside(e) {
        if (!searchContainer.contains(e.target)) {
            hideSearchResults();
            document.removeEventListener('click', hideOnClickOutside);
        }
    });
}

function hideSearchResults() {
    const existingResults = document.querySelector('.search-results');
    if (existingResults) {
        existingResults.remove();
    }
}

// Newsletter
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const emailInput = e.target.querySelector('input[type="email"]');
    const email = emailInput.value.trim();
    
    if (email && isValidEmail(email)) {
        // Simulate API call
        const button = e.target.querySelector('button');
        const originalText = button.innerHTML;
        button.innerHTML = '<span class="loading"></span> Inscription...';
        button.disabled = true;
        
        setTimeout(() => {
            showToast('Merci pour votre inscription !', 'success');
            emailInput.value = '';
            button.innerHTML = originalText;
            button.disabled = false;
        }, 2000);
    } else {
        showToast('Veuillez entrer une adresse email valide', 'error');
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Toast Notifications
function showToast(message, type = 'info') {
    // Remove existing toast
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = `toast-notification position-fixed top-0 end-0 m-3 toast toast-${type}`;
    toast.style.zIndex = '9999';
    toast.innerHTML = `
        <div class="toast-body d-flex align-items-center">
            <i class="bi bi-${getToastIcon(type)} me-2"></i>
            ${message}
            <button type="button" class="btn-close ms-auto" onclick="this.parentElement.parentElement.remove()"></button>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => toast.classList.add('show'), 100);
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function getToastIcon(type) {
    switch (type) {
        case 'success': return 'check-circle-fill';
        case 'error': return 'exclamation-circle-fill';
        case 'warning': return 'exclamation-triangle-fill';
        default: return 'info-circle-fill';
    }
}

// Animations and Visual Effects
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe elements that should animate
    document.querySelectorAll('.feature-card, .product-card, .card').forEach(el => {
        observer.observe(el);
    });
}

// Utility Functions
function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
    }).format(price);
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let starsHTML = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="bi bi-star-fill"></i>';
    }
    
    if (hasHalfStar) {
        starsHTML += '<i class="bi bi-star-half"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="bi bi-star"></i>';
    }
    
    return starsHTML;
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Product Functions
function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}

function getProductsByCategory(category) {
    return products.filter(product => product.category === category);
}

function filterProducts(searchTerm, category, minPrice, maxPrice) {
    return products.filter(product => {
        const matchesSearch = !searchTerm || 
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesCategory = !category || product.category === category;
        const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
        
        return matchesSearch && matchesCategory && matchesPrice;
    });
}

// Local Storage Management
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

function getFromLocalStorage(key, defaultValue = null) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return defaultValue;
    }
}

// Export for use in other files
window.LajoieEcommerce = {
    addToCart,
    removeFromCart,
    updateCartQuantity,
    cart,
    products,
    getProductById,
    getProductsByCategory,
    filterProducts,
    formatPrice,
    generateStars
};