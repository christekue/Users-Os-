// Gestion de la page nouveau client

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('formClient').addEventListener('submit', function(e) {
        e.preventDefault();
        saveClient();
    });
    
    document.getElementById('typeClient').addEventListener('change', function() {
        const entrepriseField = document.getElementById('entrepriseField');
        if (this.value === 'professionnel') {
            entrepriseField.style.display = 'block';
        } else {
            entrepriseField.style.display = 'none';
        }
    });
});

function saveClient() {
    const client = {
        nom: document.getElementById('nom').value,
        prenom: document.getElementById('prenom').value,
        email: document.getElementById('email').value,
        telephone: document.getElementById('telephone').value,
        adresse: document.getElementById('adresse').value,
        codePostal: document.getElementById('codePostal').value,
        ville: document.getElementById('ville').value,
        pays: document.getElementById('pays').value,
        typeClient: document.getElementById('typeClient').value,
        entreprise: document.getElementById('entreprise').value
    };
    
    clientsManager.add(client);
    utils.showAlert('Client créé avec succès !', 'success');
    
    setTimeout(() => {
        window.location.href = 'clients.html';
    }, 1000);
}
