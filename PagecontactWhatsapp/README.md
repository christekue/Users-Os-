# Page Contact WhatsApp

Une page HTML simple et élégante pour permettre aux visiteurs de vous contacter directement via WhatsApp.

## 📋 Description

Cette page de contact permet aux utilisateurs de remplir un formulaire qui, une fois soumis, les redirige vers WhatsApp avec un message pré-rempli contenant toutes les informations du formulaire.

## 🚀 Installation

1. Téléchargez tous les fichiers dans un même dossier
2. Ouvrez le fichier `script.js`
3. Modifiez la constante `WHATSAPP_NUMBER` avec votre numéro WhatsApp au format international (sans le signe +)

```javascript
const WHATSAPP_NUMBER = '33612345678'; // Remplacez par votre numéro
```

**Format du numéro :**
- France : 33 + numéro sans le 0 (exemple: 33612345678)
- Belgique : 32 + numéro sans le 0 (exemple: 32470123456)
- Suisse : 41 + numéro sans le 0 (exemple: 41791234567)
- Canada : 1 + numéro (exemple: 15141234567)

## 📁 Structure du projet

```
PagecontactWhatsapp/
├── index.html      # Page principale
├── style.css       # Styles CSS
├── script.js       # Logique JavaScript
└── README.md       # Documentation
```

## ✨ Fonctionnalités

- ✅ Design moderne et responsive
- ✅ Formulaire avec validation HTML5
- ✅ Animation fluide
- ✅ Compatible mobile et desktop
- ✅ Redirection automatique vers WhatsApp
- ✅ Message formaté et structuré
- ✅ Notification de confirmation

## 🎨 Personnalisation

### Modifier les couleurs

Dans le fichier `style.css`, vous pouvez modifier les couleurs principales :

```css
background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
```

### Modifier les champs du formulaire

Vous pouvez ajouter ou supprimer des champs dans `index.html` et ajuster le script dans `script.js` en conséquence.

## 🌐 Utilisation

1. Ouvrez `index.html` dans votre navigateur
2. Remplissez le formulaire
3. Cliquez sur "Envoyer sur WhatsApp"
4. Vous serez redirigé vers WhatsApp avec le message pré-rempli

## 📱 Compatibilité

- ✅ Chrome, Firefox, Safari, Edge (dernières versions)
- ✅ iOS Safari
- ✅ Android Chrome
- ✅ WhatsApp Web et application mobile

## 🔧 Hébergement

Vous pouvez héberger cette page sur :
- GitHub Pages
- Netlify
- Vercel
- Votre propre serveur web

Aucune configuration serveur n'est nécessaire, c'est une page HTML statique.

## 📝 Licence

Libre d'utilisation pour vos projets personnels et commerciaux.

## 💡 Support

Pour toute question ou problème, n'hésitez pas à ouvrir une issue ou à me contacter.

---

Créé avec ❤️ pour faciliter la communication via WhatsApp