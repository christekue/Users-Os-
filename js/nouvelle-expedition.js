// Gestion de la page nouvelle expédition

let selectedColis = [];

document.addEventListener('DOMContentLoaded', function() {
    // Date par défaut = aujourd'hui
    document.getElementById('dateExpedition').value = new Date().toISOString().split('T')[0];
    
    loadColisDisponibles();
    
    document.getElementById('formExpedition').addEventListener('submit', function(e) {
        e.preventDefault();
        saveExpedition();
    });
});

function loadColisDisponibles() {
    const allColis = colisManager.getAll();
    const colisDisponibles = allColis.filter(c => c.statut === 'enregistre');
    
    const container = document.getElementById('colisDisponibles');
    
    if (colisDisponibles.length === 0) {
        container.innerHTML = '<p class="text-muted">Aucun colis disponible pour expédition</p>';
        return;
    }
    
    container.innerHTML = '';
    
    colisDisponibles.forEach(colis => {
        const client = clientsManager.getById(colis.clientId);
        const clientNom = client ? `${client.prenom} ${client.nom}` : 'N/A';
        
        const div = document.createElement('div');
        div.className = 'form-check mb-2';
        div.innerHTML = `
            <input class="form-check-input" type="checkbox" value="${colis.id}" 
                   id="colis-${colis.id}" onchange="updateSelection()">
            <label class="form-check-label" for="colis-${colis.id}">
                <strong>${colis.numero}</strong> - ${clientNom} - ${colis.ville} (${colis.poids} kg)
            </label>
        `;
        container.appendChild(div);
    });
}

function updateSelection() {
    selectedColis = [];
    let poidsTotal = 0;
    
    const checkboxes = document.querySelectorAll('#colisDisponibles input[type="checkbox"]:checked');
    checkboxes.forEach(checkbox => {
        const colisId = checkbox.value;
        selectedColis.push(colisId);
        
        const colis = colisManager.getById(colisId);
        if (colis) {
            poidsTotal += parseFloat(colis.poids) || 0;
        }
    });
    
    document.getElementById('nbColisSelectionnes').textContent = selectedColis.length;
    document.getElementById('poidsTotal').textContent = poidsTotal.toFixed(2);
}

function saveExpedition() {
    if (selectedColis.length === 0) {
        utils.showAlert('Veuillez sélectionner au moins un colis', 'warning');
        return;
    }
    
    const expedition = {
        dateExpedition: document.getElementById('dateExpedition').value,
        transporteur: document.getElementById('transporteur').value,
        colisIds: selectedColis,
        remarques: document.getElementById('remarques').value
    };
    
    const savedExpedition = expeditionsManager.add(expedition);
    
    // Mettre à jour le statut des colis
    selectedColis.forEach(colisId => {
        colisManager.updateStatut(colisId, 'transit', `Expédition ${savedExpedition.numero} créée`);
    });
    
    utils.showAlert('Expédition créée avec succès !', 'success');
    
    setTimeout(() => {
        window.location.href = 'expeditions.html';
    }, 1000);
}
