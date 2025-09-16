# Banque Agricole Mobile

Une application mobile React Native dédiée aux services bancaires agricoles, offrant une interface moderne et des fonctionnalités spécialisées pour les agriculteurs, entreprises agricoles et coopératives.

## 🌾 Fonctionnalités principales

### Authentification
- Connexion sécurisée avec email/mot de passe
- Inscription avec différents types de comptes (agriculteur, entreprise agricole, coopérative)
- Gestion de session persistante

### Tableau de bord
- Vue d'ensemble des comptes et soldes
- Transactions récentes
- Actions rapides (virement, réception, historique)
- Raccourcis vers les services agricoles

### Gestion des transactions
- Historique complet des transactions
- Virements bancaires avec interface intuitive
- Filtrage par période
- Catégorisation automatique des opérations

### Outils agricoles
- **Météo** : Prévisions locales avec conseils agricoles
- **Prix des marchés** : Cours en temps réel des produits agricoles
- Alertes de prix personnalisables
- Données spécialisées pour l'agriculture

### Services bancaires
- Catalogue des prêts agricoles (équipement, installation, foncier, campagne)
- Demandes de prêts en ligne
- Subventions disponibles avec statuts
- Services spécialisés (assurance récolte, épargne rurale, conseil fiscal)

### Profil et paramètres
- Gestion des informations personnelles
- Paramètres de notifications
- Sécurité et authentification
- Accès aux documents bancaires

## 🛠 Technologies utilisées

- **React Native** 0.72.6 - Framework mobile cross-platform
- **React Navigation** - Navigation entre écrans
- **TypeScript** - Typage statique
- **React Native Vector Icons** - Icônes
- **Linear Gradient** - Dégradés visuels
- **Async Storage** - Stockage local
- **Context API** - Gestion d'état global

## 📱 Structure du projet

```
src/
├── components/
│   └── common/          # Composants réutilisables
│       ├── Card.tsx
│       └── Button.tsx
├── context/
│   └── AuthContext.tsx  # Contexte d'authentification
├── navigation/
│   └── MainTabNavigator.tsx
├── screens/
│   ├── auth/           # Écrans d'authentification
│   │   ├── LoginScreen.tsx
│   │   └── RegisterScreen.tsx
│   └── main/           # Écrans principaux
│       ├── HomeScreen.tsx
│       ├── TransactionsScreen.tsx
│       ├── AgricultureScreen.tsx
│       ├── ServicesScreen.tsx
│       └── ProfileScreen.tsx
```

## 🚀 Installation et lancement

### Prérequis
- Node.js (version 16 ou supérieure)
- React Native CLI
- Android Studio (pour Android) ou Xcode (pour iOS)

### Installation des dépendances
```bash
npm install
```

### Configuration des icônes (Android)
```bash
npx react-native link react-native-vector-icons
```

### Lancement de l'application

#### Android
```bash
npm run android
```

#### iOS
```bash
npm run ios
```

#### Mode développement
```bash
npm start
```

## 🎨 Design et UX

L'application utilise une palette de couleurs verte rappelant le secteur agricole :
- **Vert principal** : #2E7D32
- **Vert secondaire** : #4CAF50
- **Arrière-plan** : #f5f5f5

### Principes de design
- Interface épurée et moderne
- Navigation intuitive avec onglets
- Cartes pour organiser l'information
- Icônes explicites pour chaque action
- Feedback visuel pour les interactions

## 🔐 Sécurité

- Authentification sécurisée avec tokens
- Stockage chiffré des données sensibles
- Validation des formulaires
- Protection contre les injections

## 📊 Données de démonstration

L'application inclut des données fictives pour la démonstration :
- Comptes bancaires avec soldes
- Historique de transactions agricoles
- Données météorologiques
- Prix des marchés agricoles
- Catalogue de prêts et subventions

## 🔄 État de développement

Version actuelle : **1.0.0**

### Fonctionnalités implémentées ✅
- Authentification complète
- Navigation principale
- Tableau de bord interactif
- Gestion des transactions
- Outils agricoles (météo, prix)
- Services bancaires
- Profil utilisateur

### Fonctionnalités à venir 🚧
- Intégration API réelle
- Authentification biométrique
- Notifications push
- Mode hors ligne
- Chat support client
- Géolocalisation des services

## 📄 Licence

Ce projet est développé à des fins de démonstration et d'apprentissage.

## 👥 Contribution

Pour contribuer au projet :
1. Fork le repository
2. Créez une branche feature
3. Committez vos changements
4. Poussez vers la branche
5. Ouvrez une Pull Request

---

**Banque Agricole Mobile** - Votre partenaire financier agricole 🌾