// Gestion du formulaire de contact
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Récupération des valeurs du formulaire
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Validation basique
    if (name && email && subject && message) {
        // Affichage du message de succès
        const successMessage = document.getElementById('successMessage');
        successMessage.classList.remove('hidden');
        
        // Réinitialisation du formulaire
        this.reset();
        
        // Masquer le message après 5 secondes
        setTimeout(() => {
            successMessage.classList.add('hidden');
        }, 5000);
        
        // En production, vous enverriez les données à un serveur
        console.log('Formulaire soumis avec les données suivantes:');
        console.log({ name, email, phone, subject, message });
    }
});

// Animation au défilement
window.addEventListener('scroll', () => {
    const cards = document.querySelectorAll('.info-card');
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (cardTop < windowHeight - 50) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
});