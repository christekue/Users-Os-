# Projet test encore web

Site vitrine professionnel pour un service de détection de plagiat propulsé par l'intelligence artificielle.

## 🎯 Aperçu

Ce site web présente une solution complète de détection de plagiat destinée aux étudiants, professionnels et institutions. Il comprend 12 pages HTML avec un design moderne et responsive.

## 📄 Pages du site

### Pages principales
- **Accueil** - Présentation générale avec hero section et statistiques
- **Fonctionnalités** - Détail des fonctionnalités avancées (IA, base de données, rapports)
- **Comment ça marche** - Explication du processus en 4 étapes
- **Tarifs** - 4 forfaits avec comparatif détaillé
- **Démo** - Interface interactive pour tester le service

### Pages d'information
- **À propos** - Histoire, mission, valeurs et équipe
- **Contact** - Formulaire et coordonnées
- **FAQ** - Questions fréquentes organisées par thème
- **Témoignages** - Avis clients et études de cas
- **Blog** - Articles et actualités

### Pages légales
- **Politique de confidentialité** - Conforme RGPD
- **Conditions d'utilisation** - CGU complètes

## ✨ Caractéristiques

- ✅ **Design moderne** - Interface élégante avec gradients et animations
- ✅ **100% responsive** - Optimisé pour mobile, tablette et desktop
- ✅ **Interactif** - Démo fonctionnelle avec simulation d'analyse
- ✅ **Performance** - Code léger sans dépendances lourdes
- ✅ **Accessible** - Navigation claire et sémantique HTML5

## 🚀 Démarrage rapide

### Prérequis
- Un navigateur web moderne
- (Optionnel) Un serveur web local pour le développement

### Installation

1. Cloner le dépôt
```bash
git clone https://github.com/christekue/Users-Os-.git
cd Users-Os-
git checkout cursor/plagiarism-analysis-web-6051
```

2. Ouvrir le site
```bash
# Option 1 : Ouvrir directement index.html dans le navigateur
open index.html

# Option 2 : Utiliser un serveur local (recommandé)
python -m http.server 8000
# Puis ouvrir http://localhost:8000
```

## 📁 Structure du projet

```
.
├── index.html              # Page d'accueil
├── features.html           # Fonctionnalités
├── how-it-works.html       # Comment ça marche
├── pricing.html            # Tarifs
├── about.html              # À propos
├── contact.html            # Contact
├── faq.html               # FAQ
├── demo.html              # Démo interactive
├── testimonials.html      # Témoignages
├── blog.html              # Blog
├── privacy.html           # Politique de confidentialité
├── terms.html             # Conditions d'utilisation
├── css/
│   └── style.css          # Feuille de styles principale
└── js/
    └── main.js            # Scripts JavaScript
```

## 🎨 Technologies utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Design moderne avec variables et animations
- **JavaScript (Vanilla)** - Interactivité sans framework
- **CSS Grid & Flexbox** - Layout responsive
- **Intersection Observer API** - Animations au scroll

## 🌟 Fonctionnalités principales

### Navigation
- Menu responsive avec hamburger mobile
- Navigation sticky qui suit le scroll
- Liens actifs selon la page

### Démo interactive
- Zone de texte avec compteur de mots
- Upload de fichiers (drag & drop)
- Simulation d'analyse avec résultats
- Visualisation du score de similarité

### Formulaires
- Formulaire de contact fonctionnel
- Validation côté client
- Design accessible

### Animations
- Animations d'apparition au scroll
- Transitions fluides sur les interactions
- Effets hover sur les cartes

## 🎯 Pages clés

### Page d'accueil (`index.html`)
- Hero section avec appel à l'action
- Aperçu des fonctionnalités (4 cartes)
- Statistiques clés
- Section CTA

### Page de démonstration (`demo.html`)
- Interface de test interactive
- Deux modes : texte ou fichier
- Simulation de résultats
- Interprétation des scores

### Page tarifs (`pricing.html`)
- 4 forfaits (Gratuit, Étudiant, Pro, Entreprise)
- Tableau comparatif détaillé
- FAQ sur les tarifs
- Boutons d'action pour chaque plan

## 🔧 Personnalisation

### Couleurs
Les couleurs principales sont définies dans `css/style.css` via des variables CSS :

```css
:root {
    --primary-color: #4f46e5;      /* Indigo */
    --secondary-color: #06b6d4;     /* Cyan */
    --dark-color: #1e293b;          /* Bleu foncé */
    --light-color: #f8fafc;         /* Gris très clair */
    --gray-color: #64748b;          /* Gris moyen */
    --success-color: #10b981;       /* Vert */
    --danger-color: #ef4444;        /* Rouge */
}
```

### Logo et images
Les illustrations actuelles sont des placeholders SVG. Remplacez-les par vos propres images :
- Ajoutez vos images dans un dossier `images/`
- Mettez à jour les références dans les fichiers HTML

## 📱 Responsive Design

Le site est optimisé pour :
- 📱 Mobile (< 768px)
- 📱 Tablette (768px - 1024px)
- 💻 Desktop (> 1024px)

Les points de rupture principaux sont définis dans le CSS avec des media queries.

## 🚀 Déploiement

Le site peut être déployé sur n'importe quelle plateforme d'hébergement statique :

- **GitHub Pages**
- **Netlify**
- **Vercel**
- **Firebase Hosting**
- Tout serveur web (Apache, Nginx)

Aucune configuration serveur particulière n'est requise, car il s'agit d'un site statique.

## 📝 À faire (TODO)

- [ ] Ajouter un vrai backend pour les formulaires
- [ ] Implémenter l'authentification utilisateur
- [ ] Intégrer une vraie API de détection de plagiat
- [ ] Ajouter plus de contenu au blog
- [ ] Optimiser les images et ajouter du lazy loading
- [ ] Ajouter des tests automatisés
- [ ] Améliorer l'accessibilité (ARIA labels)
- [ ] Ajouter un système de gestion de contenu

## 📄 Licence

Ce projet est un exemple de démonstration créé pour "Projet test encore web".

## 👥 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📧 Contact

Pour toute question ou suggestion :
- Email : contact@projet-test-encore.com
- Site web : [Projet test encore web](https://github.com/christekue/Users-Os-)

---

Développé avec ❤️ pour démontrer les capacités d'un site vitrine moderne et professionnel.
