// Gestion centrale des données avec localStorage

// Initialisation des données
function initData() {
    if (!localStorage.getItem('colis')) {
        localStorage.setItem('colis', JSON.stringify([]));
    }
    if (!localStorage.getItem('clients')) {
        localStorage.setItem('clients', JSON.stringify([]));
    }
    if (!localStorage.getItem('expeditions')) {
        localStorage.setItem('expeditions', JSON.stringify([]));
    }
}

// Gestion des colis
const colisManager = {
    getAll: function() {
        return JSON.parse(localStorage.getItem('colis')) || [];
    },
    
    getById: function(id) {
        const colis = this.getAll();
        return colis.find(c => c.id === id);
    },
    
    add: function(colis) {
        const allColis = this.getAll();
        colis.id = 'COL-' + Date.now();
        colis.numero = colis.id;
        colis.dateCreation = new Date().toISOString();
        colis.statut = 'enregistre';
        colis.historique = [{
            date: new Date().toISOString(),
            statut: 'enregistre',
            commentaire: 'Colis enregistré'
        }];
        allColis.push(colis);
        localStorage.setItem('colis', JSON.stringify(allColis));
        return colis;
    },
    
    update: function(id, data) {
        const allColis = this.getAll();
        const index = allColis.findIndex(c => c.id === id);
        if (index !== -1) {
            allColis[index] = { ...allColis[index], ...data };
            localStorage.setItem('colis', JSON.stringify(allColis));
            return allColis[index];
        }
        return null;
    },
    
    updateStatut: function(id, statut, commentaire) {
        const colis = this.getById(id);
        if (colis) {
            colis.statut = statut;
            if (!colis.historique) {
                colis.historique = [];
            }
            colis.historique.push({
                date: new Date().toISOString(),
                statut: statut,
                commentaire: commentaire || ''
            });
            this.update(id, colis);
        }
    },
    
    delete: function(id) {
        const allColis = this.getAll();
        const filtered = allColis.filter(c => c.id !== id);
        localStorage.setItem('colis', JSON.stringify(filtered));
    }
};

// Gestion des clients
const clientsManager = {
    getAll: function() {
        return JSON.parse(localStorage.getItem('clients')) || [];
    },
    
    getById: function(id) {
        const clients = this.getAll();
        return clients.find(c => c.id === id);
    },
    
    add: function(client) {
        const allClients = this.getAll();
        client.id = 'CLI-' + Date.now();
        client.dateCreation = new Date().toISOString();
        allClients.push(client);
        localStorage.setItem('clients', JSON.stringify(allClients));
        return client;
    },
    
    update: function(id, data) {
        const allClients = this.getAll();
        const index = allClients.findIndex(c => c.id === id);
        if (index !== -1) {
            allClients[index] = { ...allClients[index], ...data };
            localStorage.setItem('clients', JSON.stringify(allClients));
            return allClients[index];
        }
        return null;
    },
    
    delete: function(id) {
        const allClients = this.getAll();
        const filtered = allClients.filter(c => c.id !== id);
        localStorage.setItem('clients', JSON.stringify(filtered));
    }
};

// Gestion des expéditions
const expeditionsManager = {
    getAll: function() {
        return JSON.parse(localStorage.getItem('expeditions')) || [];
    },
    
    getById: function(id) {
        const expeditions = this.getAll();
        return expeditions.find(e => e.id === id);
    },
    
    add: function(expedition) {
        const allExpeditions = this.getAll();
        expedition.id = 'EXP-' + Date.now();
        expedition.numero = expedition.id;
        expedition.dateCreation = new Date().toISOString();
        expedition.statut = 'planifiee';
        allExpeditions.push(expedition);
        localStorage.setItem('expeditions', JSON.stringify(allExpeditions));
        return expedition;
    },
    
    update: function(id, data) {
        const allExpeditions = this.getAll();
        const index = allExpeditions.findIndex(e => e.id === id);
        if (index !== -1) {
            allExpeditions[index] = { ...allExpeditions[index], ...data };
            localStorage.setItem('expeditions', JSON.stringify(allExpeditions));
            return allExpeditions[index];
        }
        return null;
    },
    
    delete: function(id) {
        const allExpeditions = this.getAll();
        const filtered = allExpeditions.filter(e => e.id !== id);
        localStorage.setItem('expeditions', JSON.stringify(filtered));
    }
};

// Utilitaires
const utils = {
    formatDate: function(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString('fr-FR');
    },
    
    formatDateTime: function(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleString('fr-FR');
    },
    
    getStatutBadge: function(statut) {
        const badges = {
            'enregistre': '<span class="badge bg-secondary">Enregistré</span>',
            'transit': '<span class="badge bg-warning">En transit</span>',
            'livre': '<span class="badge bg-success">Livré</span>',
            'retour': '<span class="badge bg-danger">Retour</span>',
            'planifiee': '<span class="badge bg-info">Planifiée</span>',
            'en_cours': '<span class="badge bg-primary">En cours</span>',
            'terminee': '<span class="badge bg-success">Terminée</span>'
        };
        return badges[statut] || '<span class="badge bg-secondary">' + statut + '</span>';
    },
    
    showAlert: function(message, type = 'success') {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3`;
        alertDiv.style.zIndex = '9999';
        alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        document.body.appendChild(alertDiv);
        setTimeout(() => {
            alertDiv.remove();
        }, 3000);
    }
};

// Initialiser les données au chargement
initData();
