// Gestion de la page suivi

document.addEventListener('DOMContentLoaded', function() {
    loadColisEnTransit();
    
    // Recherche par Enter
    document.getElementById('searchTracking').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            trackColis();
        }
    });
});

function trackColis() {
    const searchValue = document.getElementById('searchTracking').value.trim();
    
    if (!searchValue) {
        utils.showAlert('Veuillez entrer un numéro de colis', 'warning');
        return;
    }
    
    const allColis = colisManager.getAll();
    const colis = allColis.find(c => c.numero === searchValue || c.id === searchValue);
    
    if (!colis) {
        utils.showAlert('Colis introuvable', 'danger');
        document.getElementById('trackingResult').style.display = 'none';
        return;
    }
    
    displayTrackingResult(colis);
}

function displayTrackingResult(colis) {
    const client = clientsManager.getById(colis.clientId);
    const clientNom = client ? `${client.prenom} ${client.nom}` : 'N/A';
    
    document.getElementById('trackingNumero').textContent = colis.numero;
    document.getElementById('trackingClient').textContent = clientNom;
    document.getElementById('trackingDestination').textContent = `${colis.adresse}, ${colis.ville}, ${colis.pays}`;
    document.getElementById('trackingStatut').innerHTML = utils.getStatutBadge(colis.statut);
    document.getElementById('trackingDate').textContent = utils.formatDate(colis.dateCreation);
    
    // Historique
    const historiqueDiv = document.getElementById('trackingHistorique');
    if (colis.historique && colis.historique.length > 0) {
        historiqueDiv.innerHTML = '';
        colis.historique.reverse().forEach(event => {
            const eventDiv = document.createElement('div');
            eventDiv.className = 'mb-3';
            eventDiv.innerHTML = `
                <div class="d-flex align-items-start">
                    <i class="bi bi-circle-fill text-primary me-2 mt-1"></i>
                    <div>
                        <strong>${utils.formatDateTime(event.date)}</strong><br>
                        ${utils.getStatutBadge(event.statut)}
                        ${event.commentaire ? `<br><small class="text-muted">${event.commentaire}</small>` : ''}
                    </div>
                </div>
            `;
            historiqueDiv.appendChild(eventDiv);
        });
    } else {
        historiqueDiv.innerHTML = '<p class="text-muted">Aucun historique disponible</p>';
    }
    
    document.getElementById('trackingResult').style.display = 'block';
}

function loadColisEnTransit() {
    const allColis = colisManager.getAll();
    const colisEnTransit = allColis.filter(c => c.statut === 'transit');
    
    const tbody = document.getElementById('colisEnTransitBody');
    
    if (colisEnTransit.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Aucun colis en transit</td></tr>';
        return;
    }
    
    tbody.innerHTML = '';
    
    colisEnTransit.forEach(colis => {
        const client = clientsManager.getById(colis.clientId);
        const clientNom = client ? `${client.prenom} ${client.nom}` : 'N/A';
        
        // Calculer la progression (simplifié)
        const progression = 50; // Par défaut à 50% pour les colis en transit
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${colis.numero}</td>
            <td>${clientNom}</td>
            <td>${colis.ville}, ${colis.pays}</td>
            <td>En route</td>
            <td>
                <div class="progress">
                    <div class="progress-bar" role="progressbar" 
                         style="width: ${progression}%" 
                         aria-valuenow="${progression}" 
                         aria-valuemin="0" 
                         aria-valuemax="100">${progression}%</div>
                </div>
            </td>
            <td>
                <button class="btn btn-sm btn-outline-primary" 
                        onclick="document.getElementById('searchTracking').value='${colis.numero}'; trackColis();">
                    <i class="bi bi-eye"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}
