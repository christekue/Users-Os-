// Configuration - Remplacez ce numéro par votre numéro WhatsApp
// Format international sans le signe + (exemple: 33612345678 pour la France)
const WHATSAPP_NUMBER = '33612345678';

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Récupérer les valeurs du formulaire
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Construire le message WhatsApp
    let whatsappMessage = `*Nouveau message de contact*\n\n`;
    whatsappMessage += `*Nom:* ${name}\n`;
    
    if (phone) {
        whatsappMessage += `*Téléphone:* ${phone}\n`;
    }
    
    if (email) {
        whatsappMessage += `*Email:* ${email}\n`;
    }
    
    whatsappMessage += `\n*Message:*\n${message}`;
    
    // Encoder le message pour l'URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Créer l'URL WhatsApp
    // Utilise wa.me pour la compatibilité mobile et desktop
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    // Ouvrir WhatsApp dans un nouvel onglet
    window.open(whatsappURL, '_blank');
    
    // Optionnel : Réinitialiser le formulaire après l'envoi
    // this.reset();
    
    // Optionnel : Afficher un message de confirmation
    showNotification('Redirection vers WhatsApp...');
});

// Fonction pour afficher une notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #25D366;
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        font-weight: 600;
        animation: slideInRight 0.3s ease-out;
        z-index: 1000;
    `;
    
    document.body.appendChild(notification);
    
    // Supprimer la notification après 3 secondes
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Ajouter les animations pour la notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);