// Gestion de la page détail colis

let currentColisId = null;

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    currentColisId = urlParams.get('id');
    
    if (currentColisId) {
        loadColisDetails(currentColisId);
    } else {
        window.location.href = 'colis.html';
    }
});

function loadColisDetails(id) {
    const colis = colisManager.getById(id);
    
    if (!colis) {
        utils.showAlert('Colis introuvable', 'danger');
        setTimeout(() => window.location.href = 'colis.html', 2000);
        return;
    }
    
    // Numéro du colis
    document.getElementById('colisNumero').textContent = colis.numero;
    
    // Informations principales
    const client = clientsManager.getById(colis.clientId);
    const clientNom = client ? `${client.prenom} ${client.nom}` : 'N/A';
    
    const infoDiv = document.getElementById('colisInfo');
    infoDiv.innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <p><strong>Client:</strong> ${clientNom}</p>
                <p><strong>Type:</strong> ${colis.typeColis}</p>
                <p><strong>Date de création:</strong> ${utils.formatDate(colis.dateCreation)}</p>
                <p><strong>Statut:</strong> ${utils.getStatutBadge(colis.statut)}</p>
            </div>
            <div class="col-md-6">
                <p><strong>Dimensions:</strong> ${colis.longueur} x ${colis.largeur} x ${colis.hauteur} cm</p>
                <p><strong>Poids:</strong> ${colis.poids} kg</p>
                <p><strong>Valeur déclarée:</strong> ${colis.valeur} €</p>
            </div>
        </div>
        <hr>
        <h6>Adresse de destination</h6>
        <p>${colis.adresse}<br>
        ${colis.codePostal} ${colis.ville}<br>
        ${colis.pays}</p>
        ${colis.description ? `<hr><h6>Description</h6><p>${colis.description}</p>` : ''}
    `;
    
    // Statut actuel
    document.getElementById('statutBadge').innerHTML = `
        <div class="py-3">
            ${utils.getStatutBadge(colis.statut)}
        </div>
    `;
    
    // Historique de suivi
    displayHistorique(colis.historique || []);
}

function displayHistorique(historique) {
    const timelineDiv = document.getElementById('historiqueTimeline');
    
    if (historique.length === 0) {
        timelineDiv.innerHTML = '<p class="text-muted">Aucun historique disponible</p>';
        return;
    }
    
    timelineDiv.innerHTML = '';
    
    historique.reverse().forEach((event, index) => {
        const eventDiv = document.createElement('div');
        eventDiv.className = 'timeline-event mb-3';
        eventDiv.innerHTML = `
            <div class="d-flex">
                <div class="me-3">
                    <i class="bi bi-circle-fill text-primary"></i>
                </div>
                <div>
                    <strong>${utils.formatDateTime(event.date)}</strong>
                    <p class="mb-0">${utils.getStatutBadge(event.statut)}</p>
                    ${event.commentaire ? `<p class="text-muted mb-0"><small>${event.commentaire}</small></p>` : ''}
                </div>
            </div>
            ${index < historique.length - 1 ? '<hr>' : ''}
        `;
        timelineDiv.appendChild(eventDiv);
    });
}

function updateStatut() {
    const modal = new bootstrap.Modal(document.getElementById('modalStatut'));
    modal.show();
}

function saveStatut() {
    const nouveauStatut = document.getElementById('nouveauStatut').value;
    const commentaire = document.getElementById('commentaire').value;
    
    colisManager.updateStatut(currentColisId, nouveauStatut, commentaire);
    
    utils.showAlert('Statut mis à jour avec succès', 'success');
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('modalStatut'));
    modal.hide();
    
    // Recharger les détails
    loadColisDetails(currentColisId);
}

function printLabel() {
    utils.showAlert('Fonction d\'impression en développement', 'info');
}

function deleteColis() {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce colis ?')) {
        colisManager.delete(currentColisId);
        utils.showAlert('Colis supprimé avec succès', 'success');
        setTimeout(() => window.location.href = 'colis.html', 1000);
    }
}
