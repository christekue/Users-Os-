// Gestion de la page nouveau colis

document.addEventListener('DOMContentLoaded', function() {
    loadClientsSelect();
    
    document.getElementById('formColis').addEventListener('submit', function(e) {
        e.preventDefault();
        saveColis();
    });
});

function loadClientsSelect() {
    const clients = clientsManager.getAll();
    const select = document.getElementById('clientId');
    
    select.innerHTML = '<option value="">Sélectionner un client</option>';
    
    clients.forEach(client => {
        const option = document.createElement('option');
        option.value = client.id;
        option.textContent = `${client.prenom} ${client.nom}`;
        select.appendChild(option);
    });
    
    if (clients.length === 0) {
        utils.showAlert('Aucun client disponible. Veuillez d\'abord créer un client.', 'warning');
    }
}

function saveColis() {
    const colis = {
        clientId: document.getElementById('clientId').value,
        typeColis: document.getElementById('typeColis').value,
        longueur: parseFloat(document.getElementById('longueur').value),
        largeur: parseFloat(document.getElementById('largeur').value),
        hauteur: parseFloat(document.getElementById('hauteur').value),
        poids: parseFloat(document.getElementById('poids').value),
        adresse: document.getElementById('adresse').value,
        codePostal: document.getElementById('codePostal').value,
        ville: document.getElementById('ville').value,
        pays: document.getElementById('pays').value,
        description: document.getElementById('description').value,
        valeur: parseFloat(document.getElementById('valeur').value) || 0
    };
    
    const savedColis = colisManager.add(colis);
    utils.showAlert('Colis créé avec succès !', 'success');
    
    setTimeout(() => {
        window.location.href = `detail-colis.html?id=${savedColis.id}`;
    }, 1000);
}
