// Gestion du tableau de bord

document.addEventListener('DOMContentLoaded', function() {
    loadDashboardStats();
    loadRecentColis();
});

function loadDashboardStats() {
    const allColis = colisManager.getAll();
    const allClients = clientsManager.getAll();
    
    // Compter les colis par statut
    const totalColis = allColis.length;
    const colisLivres = allColis.filter(c => c.statut === 'livre').length;
    const colisTransit = allColis.filter(c => c.statut === 'transit').length;
    const totalClients = allClients.length;
    
    // Mettre à jour les cartes
    document.getElementById('totalColis').textContent = totalColis;
    document.getElementById('colisLivres').textContent = colisLivres;
    document.getElementById('colisTransit').textContent = colisTransit;
    document.getElementById('totalClients').textContent = totalClients;
}

function loadRecentColis() {
    const allColis = colisManager.getAll();
    const tbody = document.querySelector('#derniersColis tbody');
    
    if (allColis.length === 0) {
        return;
    }
    
    // Trier par date de création (plus récent en premier)
    const recentColis = allColis.sort((a, b) => 
        new Date(b.dateCreation) - new Date(a.dateCreation)
    ).slice(0, 5);
    
    tbody.innerHTML = '';
    
    recentColis.forEach(colis => {
        const client = clientsManager.getById(colis.clientId);
        const clientNom = client ? `${client.prenom} ${client.nom}` : 'N/A';
        
        const tr = document.createElement('tr');
        tr.style.cursor = 'pointer';
        tr.onclick = () => window.location.href = `detail-colis.html?id=${colis.id}`;
        
        tr.innerHTML = `
            <td>${colis.numero}</td>
            <td>${clientNom}</td>
            <td>${colis.ville}, ${colis.pays}</td>
            <td>${utils.getStatutBadge(colis.statut)}</td>
            <td>${utils.formatDate(colis.dateCreation)}</td>
        `;
        
        tbody.appendChild(tr);
    });
}
