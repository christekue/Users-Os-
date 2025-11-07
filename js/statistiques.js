// Gestion de la page statistiques

let chartStatuts, chartEvolution;

document.addEventListener('DOMContentLoaded', function() {
    initDateFilters();
    loadStatistics();
    createCharts();
});

function initDateFilters() {
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    
    document.getElementById('dateDebut').value = firstDay.toISOString().split('T')[0];
    document.getElementById('dateFin').value = today.toISOString().split('T')[0];
}

function updateStats() {
    loadStatistics();
    updateCharts();
}

function loadStatistics() {
    const allColis = colisManager.getAll();
    const allClients = clientsManager.getAll();
    
    // Statistiques de base
    const totalColis = allColis.length;
    const colisLivres = allColis.filter(c => c.statut === 'livre').length;
    const tauxLivraison = totalColis > 0 ? ((colisLivres / totalColis) * 100).toFixed(1) : 0;
    
    const clientsAvecColis = new Set(allColis.map(c => c.clientId)).size;
    
    const poidsTotal = allColis.reduce((sum, c) => sum + (parseFloat(c.poids) || 0), 0);
    
    // Mise à jour des cartes
    document.getElementById('statTotalColis').textContent = totalColis;
    document.getElementById('statTauxLivraison').textContent = tauxLivraison + '%';
    document.getElementById('statClientsActifs').textContent = clientsAvecColis;
    document.getElementById('statPoidsTotal').textContent = poidsTotal.toFixed(2) + ' kg';
    
    // Top clients
    loadTopClients();
    
    // Top destinations
    loadTopDestinations();
}

function loadTopClients() {
    const allColis = colisManager.getAll();
    const clientCount = {};
    
    allColis.forEach(colis => {
        clientCount[colis.clientId] = (clientCount[colis.clientId] || 0) + 1;
    });
    
    const sorted = Object.entries(clientCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    
    const tbody = document.getElementById('topClientsBody');
    
    if (sorted.length === 0) {
        tbody.innerHTML = '<tr><td colspan="2" class="text-center text-muted">Aucune donnée</td></tr>';
        return;
    }
    
    tbody.innerHTML = '';
    sorted.forEach(([clientId, count]) => {
        const client = clientsManager.getById(clientId);
        const clientNom = client ? `${client.prenom} ${client.nom}` : 'N/A';
        
        tbody.innerHTML += `
            <tr>
                <td>${clientNom}</td>
                <td><span class="badge bg-primary">${count}</span></td>
            </tr>
        `;
    });
}

function loadTopDestinations() {
    const allColis = colisManager.getAll();
    const villeCount = {};
    
    allColis.forEach(colis => {
        villeCount[colis.ville] = (villeCount[colis.ville] || 0) + 1;
    });
    
    const sorted = Object.entries(villeCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    
    const tbody = document.getElementById('topDestinationsBody');
    
    if (sorted.length === 0) {
        tbody.innerHTML = '<tr><td colspan="2" class="text-center text-muted">Aucune donnée</td></tr>';
        return;
    }
    
    tbody.innerHTML = '';
    sorted.forEach(([ville, count]) => {
        tbody.innerHTML += `
            <tr>
                <td>${ville}</td>
                <td><span class="badge bg-info">${count}</span></td>
            </tr>
        `;
    });
}

function createCharts() {
    // Graphique des statuts
    const ctxStatuts = document.getElementById('chartStatuts').getContext('2d');
    const allColis = colisManager.getAll();
    
    const statutsCount = {
        enregistre: allColis.filter(c => c.statut === 'enregistre').length,
        transit: allColis.filter(c => c.statut === 'transit').length,
        livre: allColis.filter(c => c.statut === 'livre').length,
        retour: allColis.filter(c => c.statut === 'retour').length
    };
    
    chartStatuts = new Chart(ctxStatuts, {
        type: 'doughnut',
        data: {
            labels: ['Enregistré', 'En transit', 'Livré', 'Retour'],
            datasets: [{
                data: [statutsCount.enregistre, statutsCount.transit, statutsCount.livre, statutsCount.retour],
                backgroundColor: ['#6c757d', '#ffc107', '#198754', '#dc3545']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
    
    // Graphique d'évolution
    const ctxEvolution = document.getElementById('chartEvolution').getContext('2d');
    
    // Générer les données mensuelles
    const monthlyData = generateMonthlyData(allColis);
    
    chartEvolution = new Chart(ctxEvolution, {
        type: 'line',
        data: {
            labels: monthlyData.labels,
            datasets: [{
                label: 'Nombre de colis',
                data: monthlyData.values,
                borderColor: '#0d6efd',
                backgroundColor: 'rgba(13, 110, 253, 0.1)',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}

function generateMonthlyData(colis) {
    const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
    const currentDate = new Date();
    const labels = [];
    const values = [];
    
    for (let i = 5; i >= 0; i--) {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
        labels.push(months[date.getMonth()]);
        
        const count = colis.filter(c => {
            const colisDate = new Date(c.dateCreation);
            return colisDate.getMonth() === date.getMonth() && 
                   colisDate.getFullYear() === date.getFullYear();
        }).length;
        
        values.push(count);
    }
    
    return { labels, values };
}

function updateCharts() {
    const allColis = colisManager.getAll();
    
    // Mettre à jour le graphique des statuts
    const statutsCount = {
        enregistre: allColis.filter(c => c.statut === 'enregistre').length,
        transit: allColis.filter(c => c.statut === 'transit').length,
        livre: allColis.filter(c => c.statut === 'livre').length,
        retour: allColis.filter(c => c.statut === 'retour').length
    };
    
    chartStatuts.data.datasets[0].data = [
        statutsCount.enregistre, 
        statutsCount.transit, 
        statutsCount.livre, 
        statutsCount.retour
    ];
    chartStatuts.update();
    
    // Mettre à jour le graphique d'évolution
    const monthlyData = generateMonthlyData(allColis);
    chartEvolution.data.labels = monthlyData.labels;
    chartEvolution.data.datasets[0].data = monthlyData.values;
    chartEvolution.update();
}
