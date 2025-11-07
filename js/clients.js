// Gestion de la page liste des clients

document.addEventListener('DOMContentLoaded', function() {
    loadClients();
    
    document.getElementById('searchClients').addEventListener('input', filterClients);
});

function loadClients() {
    const allClients = clientsManager.getAll();
    displayClients(allClients);
}

function displayClients(clients) {
    const grid = document.getElementById('clientsGrid');
    
    if (clients.length === 0) {
        grid.innerHTML = '<div class="col-12 text-center text-muted"><p>Aucun client enregistré</p></div>';
        return;
    }
    
    grid.innerHTML = '';
    
    clients.forEach(client => {
        const colisClient = colisManager.getAll().filter(c => c.clientId === client.id);
        
        const col = document.createElement('div');
        col.className = 'col-md-4 mb-3';
        col.innerHTML = `
            <div class="card h-100">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <h5 class="card-title mb-0">${client.prenom} ${client.nom}</h5>
                        <span class="badge bg-${client.typeClient === 'professionnel' ? 'primary' : 'secondary'}">
                            ${client.typeClient}
                        </span>
                    </div>
                    ${client.entreprise ? `<p class="text-muted mb-2"><small>${client.entreprise}</small></p>` : ''}
                    <p class="card-text">
                        <i class="bi bi-envelope"></i> ${client.email}<br>
                        <i class="bi bi-telephone"></i> ${client.telephone}<br>
                        <i class="bi bi-geo-alt"></i> ${client.ville}, ${client.pays}
                    </p>
                    <hr>
                    <div class="d-flex justify-content-between align-items-center">
                        <small class="text-muted">${colisClient.length} colis</small>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteClient('${client.id}')">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(col);
    });
}

function filterClients() {
    const searchTerm = document.getElementById('searchClients').value.toLowerCase();
    
    let clients = clientsManager.getAll();
    
    if (searchTerm) {
        clients = clients.filter(c => 
            `${c.prenom} ${c.nom}`.toLowerCase().includes(searchTerm) ||
            c.email.toLowerCase().includes(searchTerm) ||
            c.ville.toLowerCase().includes(searchTerm) ||
            (c.entreprise && c.entreprise.toLowerCase().includes(searchTerm))
        );
    }
    
    displayClients(clients);
}

function resetSearch() {
    document.getElementById('searchClients').value = '';
    loadClients();
}

function deleteClient(id) {
    const colisClient = colisManager.getAll().filter(c => c.clientId === id);
    
    if (colisClient.length > 0) {
        utils.showAlert('Impossible de supprimer ce client car il a des colis associés', 'danger');
        return;
    }
    
    if (confirm('Êtes-vous sûr de vouloir supprimer ce client ?')) {
        clientsManager.delete(id);
        utils.showAlert('Client supprimé avec succès', 'success');
        loadClients();
    }
}
