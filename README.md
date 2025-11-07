# Gestion Expédition

Application web de gestion d'expédition de colis développée avec Bootstrap 5.

## 🚀 Fonctionnalités

- **Tableau de bord** : Vue d'ensemble avec statistiques en temps réel
- **Gestion des colis** : Créer, modifier, suivre et gérer les colis
- **Gestion des clients** : Base de données clients (particuliers et professionnels)
- **Gestion des expéditions** : Créer des expéditions groupées avec différents transporteurs
- **Suivi en temps réel** : Suivre l'état et la progression des colis
- **Statistiques** : Graphiques et analyses détaillées des expéditions

## 📋 Pages de l'application

1. **index.html** - Tableau de bord principal
2. **colis.html** - Liste des colis
3. **nouveau-colis.html** - Création d'un nouveau colis
4. **detail-colis.html** - Détails et historique d'un colis
5. **clients.html** - Liste des clients
6. **nouveau-client.html** - Création d'un nouveau client
7. **expeditions.html** - Liste des expéditions
8. **nouvelle-expedition.html** - Création d'une nouvelle expédition
9. **suivi.html** - Suivi des colis en temps réel
10. **statistiques.html** - Statistiques et graphiques

## 🛠️ Technologies utilisées

- **HTML5** - Structure des pages
- **CSS3** - Styles personnalisés
- **Bootstrap 5.3.2** - Framework CSS responsive
- **Bootstrap Icons** - Icônes
- **JavaScript (Vanilla)** - Logique applicative
- **Chart.js** - Graphiques statistiques
- **LocalStorage** - Stockage des données côté client

## 📦 Structure du projet

```
/
├── index.html
├── colis.html
├── nouveau-colis.html
├── detail-colis.html
├── clients.html
├── nouveau-client.html
├── expeditions.html
├── nouvelle-expedition.html
├── suivi.html
├── statistiques.html
├── css/
│   └── style.css
├── js/
│   ├── app.js                  (Gestion centrale des données)
│   ├── dashboard.js
│   ├── colis.js
│   ├── nouveau-colis.js
│   ├── detail-colis.js
│   ├── clients.js
│   ├── nouveau-client.js
│   ├── expeditions.js
│   ├── nouvelle-expedition.js
│   ├── suivi.js
│   └── statistiques.js
├── assets/
│   └── img/
└── README.md
```

## 🚀 Installation et utilisation

1. Clonez ou téléchargez le projet
2. Ouvrez le fichier `index.html` dans votre navigateur web
3. Aucune installation de dépendances requise - tout fonctionne côté client

## 💾 Stockage des données

L'application utilise **LocalStorage** pour stocker toutes les données :
- Colis
- Clients  
- Expéditions

Les données sont persistées dans le navigateur et ne sont pas perdues lors de la fermeture de l'application.

⚠️ **Note** : Vider le cache du navigateur supprimera toutes les données.

## 📊 Types de statuts

### Colis
- **Enregistré** : Colis créé, en attente d'expédition
- **En transit** : Colis expédié, en cours de livraison
- **Livré** : Colis livré avec succès
- **Retour** : Colis en retour

### Expéditions
- **Planifiée** : Expédition créée, non démarrée
- **En cours** : Expédition en cours
- **Terminée** : Expédition terminée

## 🎨 Design

L'application utilise Bootstrap 5 avec une palette de couleurs moderne :
- Primaire : Bleu (#0d6efd)
- Succès : Vert (#198754)
- Attention : Jaune (#ffc107)
- Info : Cyan (#0dcaf0)
- Danger : Rouge (#dc3545)

## 📱 Responsive

L'application est entièrement responsive et s'adapte à tous les types d'écrans :
- Desktop
- Tablette
- Mobile

## 🔒 Sécurité

Cette application est conçue pour un usage local ou en environnement protégé. Pour un usage en production :
- Implémenter une authentification
- Utiliser une base de données backend
- Ajouter des contrôles de sécurité supplémentaires

## 📄 Licence

Projet à usage libre.

## 👨‍💻 Développement

Application développée avec HTML, CSS, JavaScript et Bootstrap.

---

**Gestion Expédition** - Solution simple et efficace pour gérer vos expéditions de colis.
