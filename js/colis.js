// Gestion de la page liste des colis

document.addEventListener('DOMContentLoaded', function() {
    loadColis();
    
    // Événements de filtrage
    document.getElementById('searchColis').addEventListener('input', filterColis);
    document.getElementById('filterStatut').addEventListener('change', filterColis);
    document.getElementById('filterDate').addEventListener('change', filterColis);
});

function loadColis() {
    const allColis = colisManager.getAll();
    displayColis(allColis);
}

function displayColis(colis) {
    const tbody = document.getElementById('colisTableBody');
    
    if (colis.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted">Aucun colis trouvé</td></tr>';
        return;
    }
    
    tbody.innerHTML = '';
    
    colis.forEach(c => {
        const client = clientsManager.getById(c.clientId);
        const clientNom = client ? `${client.prenom} ${client.nom}` : 'N/A';
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${c.numero}</td>
            <td>${clientNom}</td>
            <td>${c.ville}, ${c.pays}</td>
            <td>${c.poids || 'N/A'}</td>
            <td>${utils.getStatutBadge(c.statut)}</td>
            <td>${utils.formatDate(c.dateCreation)}</td>
            <td>
                <a href="detail-colis.html?id=${c.id}" class="btn btn-sm btn-outline-primary">
                    <i class="bi bi-eye"></i>
                </a>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteColis('${c.id}')">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function filterColis() {
    const searchTerm = document.getElementById('searchColis').value.toLowerCase();
    const filterStatut = document.getElementById('filterStatut').value;
    const filterDate = document.getElementById('filterDate').value;
    
    let colis = colisManager.getAll();
    
    // Filtre de recherche
    if (searchTerm) {
        colis = colis.filter(c => {
            const client = clientsManager.getById(c.clientId);
            const clientNom = client ? `${client.prenom} ${client.nom}`.toLowerCase() : '';
            return c.numero.toLowerCase().includes(searchTerm) ||
                   clientNom.includes(searchTerm) ||
                   c.ville.toLowerCase().includes(searchTerm);
        });
    }
    
    // Filtre de statut
    if (filterStatut) {
        colis = colis.filter(c => c.statut === filterStatut);
    }
    
    // Filtre de date
    if (filterDate) {
        colis = colis.filter(c => {
            const colisDate = new Date(c.dateCreation).toISOString().split('T')[0];
            return colisDate === filterDate;
        });
    }
    
    displayColis(colis);
}

function resetFilters() {
    document.getElementById('searchColis').value = '';
    document.getElementById('filterStatut').value = '';
    document.getElementById('filterDate').value = '';
    loadColis();
}

function deleteColis(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce colis ?')) {
        colisManager.delete(id);
        utils.showAlert('Colis supprimé avec succès', 'success');
        loadColis();
    }
}
