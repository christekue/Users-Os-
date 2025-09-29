// Contact page specific JavaScript

// Initialize contact page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('contact.html')) {
        initializeContactPage();
    }
});

function initializeContactPage() {
    setupContactForm();
    setupFormValidation();
    setupConditionalFields();
}

function setupContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', handleContactFormSubmit);
}

function setupFormValidation() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    // Real-time validation
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearValidationErrors);
    });

    // Message character count
    const messageField = document.getElementById('message');
    if (messageField) {
        messageField.addEventListener('input', updateCharacterCount);
    }

    // File upload validation
    const fileInput = document.getElementById('attachment');
    if (fileInput) {
        fileInput.addEventListener('change', validateFileUpload);
    }
}

function setupConditionalFields() {
    const subjectSelect = document.getElementById('subject');
    const orderNumberField = document.getElementById('order-number-field');

    if (subjectSelect && orderNumberField) {
        subjectSelect.addEventListener('change', function() {
            if (this.value === 'order' || this.value === 'return') {
                orderNumberField.style.display = 'block';
                orderNumberField.querySelector('input').setAttribute('required', '');
            } else {
                orderNumberField.style.display = 'none';
                orderNumberField.querySelector('input').removeAttribute('required');
            }
        });
    }
}

function handleContactFormSubmit(event) {
    event.preventDefault();
    
    if (!validateForm()) {
        showToast('Veuillez corriger les erreurs dans le formulaire', 'error');
        return;
    }

    const submitBtn = document.getElementById('submit-btn');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<span class="loading"></span> Envoi en cours...';
    submitBtn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
        // Reset form
        document.getElementById('contact-form').reset();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showToast('Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.', 'success');
        
        // Reset character count
        updateCharacterCount();
        
        // Hide conditional fields
        document.getElementById('order-number-field').style.display = 'none';
        
    }, 2000);
}

function validateForm() {
    const form = document.getElementById('contact-form');
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    // Clear previous errors
    clearAllValidationErrors();

    requiredFields.forEach(field => {
        if (!validateField({ target: field })) {
            isValid = false;
        }
    });

    // Validate message length
    const message = document.getElementById('message');
    if (message && message.value.trim().length < 10) {
        showFieldError(message, 'Le message doit contenir au minimum 10 caractères');
        isValid = false;
    }

    // Validate email format
    const email = document.getElementById('email');
    if (email && email.value && !isValidEmail(email.value)) {
        showFieldError(email, 'Veuillez entrer une adresse email valide');
        isValid = false;
    }

    return isValid;
}

function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    
    // Clear previous error
    clearFieldError(field);

    // Check if required field is empty
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'Ce champ est obligatoire');
        return false;
    }

    // Specific field validations
    switch (field.type) {
        case 'email':
            if (value && !isValidEmail(value)) {
                showFieldError(field, 'Veuillez entrer une adresse email valide');
                return false;
            }
            break;
        case 'tel':
            if (value && !isValidPhone(value)) {
                showFieldError(field, 'Veuillez entrer un numéro de téléphone valide');
                return false;
            }
            break;
    }

    // Message length validation
    if (field.id === 'message' && value && value.length < 10) {
        showFieldError(field, 'Le message doit contenir au minimum 10 caractères');
        return false;
    }

    return true;
}

function validateFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const maxSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

    if (file.size > maxSize) {
        showFieldError(event.target, 'Le fichier ne doit pas dépasser 5MB');
        event.target.value = '';
        return false;
    }

    if (!allowedTypes.includes(file.type)) {
        showFieldError(event.target, 'Format de fichier non autorisé');
        event.target.value = '';
        return false;
    }

    clearFieldError(event.target);
    showToast(`Fichier "${file.name}" sélectionné`, 'info');
    return true;
}

function updateCharacterCount() {
    const messageField = document.getElementById('message');
    if (!messageField) return;

    const count = messageField.value.length;
    const maxLength = 1000;
    
    // Find or create character count display
    let countDisplay = messageField.parentNode.querySelector('.char-count');
    if (!countDisplay) {
        countDisplay = document.createElement('div');
        countDisplay.className = 'char-count form-text text-end';
        messageField.parentNode.appendChild(countDisplay);
    }

    countDisplay.textContent = `${count}/${maxLength} caractères`;
    
    if (count > maxLength * 0.9) {
        countDisplay.className = 'char-count form-text text-end text-warning';
    } else if (count >= maxLength) {
        countDisplay.className = 'char-count form-text text-end text-danger';
    } else {
        countDisplay.className = 'char-count form-text text-end text-muted';
    }
}

function showFieldError(field, message) {
    // Add error class to field
    field.classList.add('is-invalid');
    
    // Find or create error message element
    let errorElement = field.parentNode.querySelector('.invalid-feedback');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'invalid-feedback';
        field.parentNode.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
}

function clearFieldError(field) {
    field.classList.remove('is-invalid');
    const errorElement = field.parentNode.querySelector('.invalid-feedback');
    if (errorElement) {
        errorElement.remove();
    }
}

function clearValidationErrors(event) {
    clearFieldError(event.target);
}

function clearAllValidationErrors() {
    const form = document.getElementById('contact-form');
    const invalidFields = form.querySelectorAll('.is-invalid');
    const errorMessages = form.querySelectorAll('.invalid-feedback');
    
    invalidFields.forEach(field => field.classList.remove('is-invalid'));
    errorMessages.forEach(error => error.remove());
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    // Basic phone validation - adjust regex as needed
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{8,}$/;
    return phoneRegex.test(phone);
}

// Auto-save form data to localStorage
function setupAutoSave() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const inputs = form.querySelectorAll('input, select, textarea');
    
    // Load saved data
    inputs.forEach(input => {
        const savedValue = localStorage.getItem(`contact_form_${input.id}`);
        if (savedValue && input.type !== 'file' && input.type !== 'checkbox') {
            input.value = savedValue;
        } else if (input.type === 'checkbox' && savedValue === 'true') {
            input.checked = true;
        }
    });

    // Save data on change
    inputs.forEach(input => {
        input.addEventListener('change', function() {
            if (this.type === 'checkbox') {
                localStorage.setItem(`contact_form_${this.id}`, this.checked);
            } else if (this.type !== 'file') {
                localStorage.setItem(`contact_form_${this.id}`, this.value);
            }
        });
    });

    // Clear saved data on successful submission
    form.addEventListener('submit', function() {
        inputs.forEach(input => {
            localStorage.removeItem(`contact_form_${input.id}`);
        });
    });
}

// Initialize auto-save
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('contact.html')) {
        setupAutoSave();
    }
});