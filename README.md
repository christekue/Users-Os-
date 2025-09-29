# Lajoie E-commerce

Un site e-commerce moderne et responsive développé avec HTML, Bootstrap et JavaScript vanilla.

## 🚀 Fonctionnalités

### Pages principales
- **Accueil** - Hero section, produits en vedette, newsletter
- **Catalogue produits** - Filtrage, tri, pagination, vues grille/liste
- **Détail produit** - Images, descriptions, ajout au panier
- **Panier** - Gestion des quantités, codes promo, calcul des frais
- **À propos** - Histoire de l'entreprise, équipe, valeurs
- **Contact** - Formulaire de contact, FAQ, informations pratiques

### Fonctionnalités e-commerce
- ✅ Catalogue de produits avec filtres avancés
- ✅ Système de panier complet avec localStorage
- ✅ Codes promotionnels (WELCOME10, SAVE20, FREESHIP)
- ✅ Calcul automatique des frais de livraison
- ✅ Recherche en temps réel
- ✅ Évaluations et avis produits
- ✅ Gestion du stock
- ✅ Produits recommandés/similaires

### Interface utilisateur
- ✅ Design responsive (mobile-first)
- ✅ Animations et transitions fluides
- ✅ Notifications toast
- ✅ Loading states
- ✅ Modales et accordéons
- ✅ Navigation sticky
- ✅ Breadcrumbs

## 🛠️ Technologies utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Styles personnalisés et responsive design
- **Bootstrap 5.3** - Framework CSS
- **JavaScript Vanilla** - Interactions et logique métier
- **Bootstrap Icons** - Iconographie
- **LocalStorage** - Persistance des données côté client

## 📁 Structure du projet

```
/workspace/
├── index.html              # Page d'accueil
├── products.html           # Catalogue produits
├── product.html            # Détail produit
├── cart.html              # Panier d'achat
├── about.html             # À propos
├── contact.html           # Contact
├── README.md              # Documentation
└── assets/
    ├── css/
    │   └── style.css      # Styles personnalisés
    ├── js/
    │   ├── main.js        # Fonctions principales
    │   ├── products.js    # Page catalogue
    │   ├── product.js     # Page produit
    │   ├── cart.js        # Page panier
    │   ├── about.js       # Page à propos
    │   └── contact.js     # Page contact
    └── images/            # Images (utilise Unsplash CDN)
```

## 🚦 Installation et utilisation

### Prérequis
- Navigateur web moderne
- Serveur web local (optionnel pour le développement)

### Lancement rapide
1. Clonez ou téléchargez le projet
2. Ouvrez `index.html` dans votre navigateur
3. Ou utilisez un serveur local :
   ```bash
   # Avec Python
   python -m http.server 8000
   
   # Avec Node.js
   npx serve .
   
   # Avec PHP
   php -S localhost:8000
   ```

## 📱 Responsive Design

Le site est optimisé pour tous les appareils :

- **Desktop** : > 1200px
- **Tablette** : 768px - 1199px  
- **Mobile** : < 768px
- **Petit mobile** : < 576px

### Breakpoints personnalisés
- Support du mode paysage mobile
- Styles d'impression optimisés
- Support du mode contraste élevé
- Respect des préférences de mouvement réduit

## 🛒 Fonctionnalités du panier

- Ajout/suppression de produits
- Modification des quantités
- Calcul automatique des totaux
- Livraison gratuite dès 50€
- Codes promotionnels :
  - `WELCOME10` : 10% de réduction
  - `SAVE20` : 20€ de réduction
  - `FREESHIP` : Livraison gratuite
- Persistance avec localStorage
- Simulation de paiement

## 🔍 Système de recherche

- Recherche en temps réel
- Suggestions automatiques
- Filtrage par catégorie
- Tri par prix, nom, popularité
- Filtrage par prix et notation

## 🎨 Personnalisation

### Variables CSS principales
```css
:root {
    --primary-color: #0066cc;
    --secondary-color: #28a745;
    --accent-color: #ffc107;
    --text-dark: #212529;
    --text-muted: #6c757d;
    --border-light: #e9ecef;
}
```

### Modification des produits
Les produits sont définis dans `assets/js/main.js` :
```javascript
let products = [
    {
        id: 1,
        name: 'Nom du produit',
        price: 99.99,
        category: 'electronics',
        image: 'url-image',
        rating: 4.5,
        stock: 10
    }
    // ...
];
```

## 🌟 Fonctionnalités avancées

### Animations
- Intersection Observer pour les animations d'apparition
- Transitions CSS fluides
- Loading states visuels
- Hover effects

### Accessibilité
- Navigation au clavier
- Attributs ARIA appropriés
- Contrastes respectés
- Textes alternatifs sur les images

### Performance
- Images optimisées via Unsplash
- Code JavaScript modulaire
- CSS optimisé pour les performances
- Lazy loading des éléments

## 🔧 Développement

### Ajout d'une nouvelle page
1. Créer le fichier HTML avec la structure de base
2. Ajouter le fichier JavaScript spécifique si nécessaire
3. Mettre à jour la navigation dans toutes les pages
4. Ajouter les styles spécifiques dans `style.css`

### Ajout de nouveaux produits
1. Modifier le tableau `products` dans `main.js`
2. Ajouter les images correspondantes
3. Mettre à jour les catégories si nécessaire

## 📝 Notes techniques

### LocalStorage
- Panier : `lajoie_cart`
- Formulaires : `contact_form_*`

### Événements JavaScript
- Gestion modulaire des événements
- Debouncing pour les recherches
- Validation en temps réel des formulaires

### Bootstrap Components utilisés
- Navbar responsive
- Cards pour les produits
- Modales pour les actions
- Accordéons pour les FAQ
- Toast notifications
- Breadcrumbs

## 🐛 Dépannage

### Problèmes courants
1. **Images non affichées** : Vérifiez votre connexion internet (images Unsplash)
2. **JavaScript non fonctionnel** : Vérifiez la console pour les erreurs
3. **Styles non appliqués** : Vérifiez les chemins vers les fichiers CSS

### Support navigateurs
- Chrome/Edge : ✅ Moderne
- Firefox : ✅ Moderne  
- Safari : ✅ Moderne
- IE11 : ❌ Non supporté

## 📄 Licence

Ce projet est sous licence MIT. Libre d'utilisation pour des projets personnels et commerciaux.

## 👨‍💻 Auteur

Projet développé comme démonstration d'un site e-commerce moderne avec les technologies web standards.

---

*Dernière mise à jour : Septembre 2023*