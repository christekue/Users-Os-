# Page de Login PHP avec Bootstrap

Une page de connexion moderne et sécurisée développée en PHP avec Bootstrap 5.

## 🚀 Fonctionnalités

- **Interface moderne** : Design responsive avec Bootstrap 5
- **Sécurité renforcée** : Protection CSRF, sessions sécurisées, validation des entrées
- **Base de données** : Support MySQL/MariaDB avec PDO
- **Gestion des erreurs** : Messages d'erreur et de succès
- **Animation CSS** : Effets visuels modernes
- **Responsive** : Compatible mobile et desktop

## 📁 Structure des fichiers

```
/workspace/
├── login.php          # Page de connexion principale
├── config.php         # Configuration et fonctions de sécurité
├── dashboard.php      # Page d'accueil après connexion
├── logout.php         # Script de déconnexion
├── database.sql       # Script de création de la base de données
└── README.md          # Documentation
```

## 🛠️ Installation

### 1. Configuration de la base de données

1. Créez une base de données MySQL/MariaDB
2. Exécutez le script `database.sql` pour créer les tables
3. Modifiez les paramètres de connexion dans `config.php` :

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'your_database');
define('DB_USER', 'your_username');
define('DB_PASS', 'your_password');
```

### 2. Configuration du serveur web

1. Placez tous les fichiers dans votre répertoire web
2. Assurez-vous que PHP 7.4+ est installé
3. Activez les extensions PHP : `pdo`, `pdo_mysql`

### 3. Comptes de test

Le script `database.sql` crée automatiquement deux comptes de test :

- **Admin** : `admin@test.com` / `password123`
- **User** : `user@test.com` / `password123`

## 🔐 Sécurité

### Fonctionnalités de sécurité implémentées :

- **Protection CSRF** : Token de sécurité pour chaque formulaire
- **Sessions sécurisées** : Configuration avancée des cookies de session
- **Hachage des mots de passe** : Utilisation de `password_hash()`
- **Validation des entrées** : Sanitisation et validation des données
- **Protection contre la fixation de session** : Régénération des ID de session
- **Expiration de session** : Timeout automatique après inactivité

### Configuration de sécurité :

```php
// Dans config.php
ini_set('session.cookie_httponly', 1);
ini_set('session.cookie_secure', isset($_SERVER['HTTPS']));
ini_set('session.use_strict_mode', 1);
ini_set('session.cookie_samesite', 'Strict');
```

## 🎨 Design et Interface

### Caractéristiques du design :

- **Bootstrap 5** : Framework CSS moderne
- **Font Awesome** : Icônes vectorielles
- **Dégradés CSS** : Arrière-plans colorés
- **Animations** : Transitions fluides
- **Cards flottantes** : Effet glassmorphism
- **Responsive design** : Adaptation mobile

### Couleurs principales :

- Primaire : `#667eea` → `#764ba2`
- Succès : `#28a745`
- Erreur : `#dc3545`
- Background : `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`

## 📱 Responsive Design

La page s'adapte automatiquement à toutes les tailles d'écran :

- **Desktop** : Layout complet avec toutes les fonctionnalités
- **Tablet** : Adaptation des espacements et tailles
- **Mobile** : Interface optimisée pour le tactile

## 🔧 Personnalisation

### Modifier les couleurs :

```css
/* Dans le style CSS de login.php */
body {
    background: linear-gradient(135deg, #VOTRE_COULEUR1 0%, #VOTRE_COULEUR2 100%);
}
```

### Ajouter des champs :

1. Modifiez le formulaire HTML
2. Ajoutez la validation PHP
3. Mettez à jour la base de données si nécessaire

### Changer le logo :

```html
<h2><i class="fas fa-VOTRE_ICONE"></i> Votre Titre</h2>
```

## 🚨 Production

### Avant la mise en production :

1. **Changez les identifiants de base de données**
2. **Modifiez les mots de passe par défaut**
3. **Configurez HTTPS** (obligatoire pour les cookies sécurisés)
4. **Activez les logs d'erreur** PHP
5. **Testez toutes les fonctionnalités**

### Configuration HTTPS :

```php
// Forcer HTTPS en production
if (!isset($_SERVER['HTTPS']) || $_SERVER['HTTPS'] !== 'on') {
    header('Location: https://' . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI']);
    exit();
}
```

## 📊 Base de données

### Tables créées :

- **users** : Informations des utilisateurs
- **user_sessions** : Gestion avancée des sessions (optionnel)
- **login_attempts** : Historique des tentatives de connexion

### Champs principaux de la table `users` :

- `id` : Identifiant unique
- `nom`, `prenom` : Informations personnelles
- `email` : Adresse email (unique)
- `password` : Mot de passe haché
- `role` : Rôle utilisateur (user/admin)
- `email_verified` : Statut de vérification email
- `created_at`, `updated_at` : Timestamps

## 🐛 Dépannage

### Erreurs courantes :

1. **Erreur de connexion BDD** : Vérifiez les paramètres dans `config.php`
2. **Session non fonctionnelle** : Vérifiez les permissions du dossier de session
3. **CSS non chargé** : Vérifiez la connexion internet (CDN Bootstrap)
4. **Erreur CSRF** : Videz le cache du navigateur

### Logs d'erreur :

Les erreurs sont enregistrées dans les logs PHP. Consultez :
- `/var/log/apache2/error.log` (Apache)
- `/var/log/nginx/error.log` (Nginx)

## 🎯 Fonctionnalités avancées

### À implémenter :

- [ ] Double authentification (2FA)
- [ ] Récupération de mot de passe par email
- [ ] Limitation des tentatives de connexion
- [ ] Connexion via réseaux sociaux
- [ ] Historique des connexions
- [ ] Notifications en temps réel

## 📞 Support

Pour toute question ou problème :

1. Vérifiez ce README
2. Consultez les logs d'erreur
3. Testez avec les comptes par défaut
4. Vérifiez la configuration de la base de données

---

**Développé avec ❤️ en PHP et Bootstrap**