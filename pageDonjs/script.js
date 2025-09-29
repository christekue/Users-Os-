let selectedAmount = 0;

// Gestion des boutons de montant prédéfini
const amountButtons = document.querySelectorAll('.amount-btn');
const customInput = document.getElementById('custom');
const displayAmount = document.getElementById('displayAmount');
const donationForm = document.getElementById('donationForm');
const donationCard = document.querySelector('.donation-card');
const successMessage = document.getElementById('successMessage');
const finalAmount = document.getElementById('finalAmount');

// Fonction pour mettre à jour le montant affiché
function updateDisplayAmount(amount) {
    selectedAmount = amount;
    displayAmount.textContent = amount + ' €';
}

// Gestion des clics sur les boutons de montant
amountButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Retirer la classe active de tous les boutons
        amountButtons.forEach(btn => btn.classList.remove('active'));
        
        // Ajouter la classe active au bouton cliqué
        button.classList.add('active');
        
        // Réinitialiser le champ personnalisé
        customInput.value = '';
        
        // Mettre à jour le montant
        const amount = parseInt(button.dataset.amount);
        updateDisplayAmount(amount);
    });
});

// Gestion du montant personnalisé
customInput.addEventListener('input', (e) => {
    // Retirer la classe active de tous les boutons
    amountButtons.forEach(btn => btn.classList.remove('active'));
    
    // Mettre à jour le montant
    const amount = parseInt(e.target.value) || 0;
    updateDisplayAmount(amount);
});

// Gestion de la soumission du formulaire
donationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validation du montant
    if (selectedAmount <= 0) {
        alert('Veuillez sélectionner un montant de don.');
        return;
    }
    
    // Récupération des données du formulaire
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Simulation d'un traitement de don
    console.log('Don effectué:', {
        montant: selectedAmount,
        nom: name,
        email: email,
        message: message,
        date: new Date().toLocaleString('fr-FR')
    });
    
    // Affichage du message de succès
    finalAmount.textContent = selectedAmount + ' €';
    donationCard.classList.add('hidden');
    successMessage.classList.remove('hidden');
});

// Fonction pour réinitialiser le formulaire
function resetForm() {
    // Réinitialiser les valeurs
    selectedAmount = 0;
    donationForm.reset();
    customInput.value = '';
    amountButtons.forEach(btn => btn.classList.remove('active'));
    updateDisplayAmount(0);
    
    // Afficher de nouveau le formulaire
    successMessage.classList.add('hidden');
    donationCard.classList.remove('hidden');
}