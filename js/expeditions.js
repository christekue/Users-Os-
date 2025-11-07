// Gestion de la page liste des expéditions

document.addEventListener('DOMContentLoaded', function() {
    loadExpeditions();
    
    document.getElementById('filterStatut').addEventListener('change', filterExpeditions);
    document.getElementById('filterDate').addEventListener('change', filterExpeditions);
});

function loadExpeditions() {
    const allExpeditions = expeditionsManager.getAll();
    displayExpeditions(allExpeditions);
}

function displayExpeditions(expeditions) {
    const tbody = document.getElementById('expeditionsTableBody');
    
    if (expeditions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Aucune expédition enregistrée</td></tr>';
        return;
    }
    
    tbody.innerHTML = '';
    
    expeditions.forEach(exp => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${exp.numero}</td>
            <td>${utils.formatDate(exp.dateExpedition)}</td>
            <td>${exp.transporteur}</td>
            <td>${exp.colisIds ? exp.colisIds.length : 0}</td>
            <td>${utils.getStatutBadge(exp.statut)}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary" onclick="viewExpedition('${exp.id}')">
                    <i class="bi bi-eye"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteExpedition('${exp.id}')">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function filterExpeditions() {
    const filterStatut = document.getElementById('filterStatut').value;
    const filterDate = document.getElementById('filterDate').value;
    
    let expeditions = expeditionsManager.getAll();
    
    if (filterStatut) {
        expeditions = expeditions.filter(e => e.statut === filterStatut);
    }
    
    if (filterDate) {
        expeditions = expeditions.filter(e => {
            const expDate = new Date(e.dateExpedition).toISOString().split('T')[0];
            return expDate === filterDate;
        });
    }
    
    displayExpeditions(expeditions);
}

function resetFilters() {
    document.getElementById('filterStatut').value = '';
    document.getElementById('filterDate').value = '';
    loadExpeditions();
}

function viewExpedition(id) {
    const expedition = expeditionsManager.getById(id);
    if (expedition) {
        alert(`Expédition ${expedition.numero}\nTransporteur: ${expedition.transporteur}\nStatut: ${expedition.statut}`);
    }
}

function deleteExpedition(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette expédition ?')) {
        expeditionsManager.delete(id);
        utils.showAlert('Expédition supprimée avec succès', 'success');
        loadExpeditions();
    }
}
