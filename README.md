# 🛍️ Chic-Tounsi

Une application e-commerce moderne développée avec React.js et Node.js, spécialisée dans les produits tunisiens de qualité.

## 📋 Table des matières

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Technologies utilisées](#technologies-utilisées)
- [Structure du projet](#structure-du-projet)
- [Installation](#installation)
- [Configuration](#configuration)
- [Utilisation](#utilisation)
- [API Endpoints](#api-endpoints)
- [Contribuer](#contribuer)
- [Licence](#licence)

## 🎯 Aperçu

Chic-Tounsi est une plateforme e-commerce qui met en valeur les produits artisanaux et traditionnels tunisiens. L'application offre une expérience utilisateur moderne avec un système complet de gestion des produits, des commandes et des utilisateurs.

## ✨ Fonctionnalités

### Frontend (React.js)

- 🏠 Interface utilisateur moderne et responsive
- 🛒 Système de panier d'achat
- 🔍 Recherche et filtrage des produits
- 👤 Authentification et gestion des profils utilisateurs
- 📱 Design mobile-first avec Bootstrap
- 🎨 Interface d'administration
- 💬 Système de chat intégré
- 📊 Tableaux de bord avec graphiques

### Backend (Node.js/Express)

- 🔐 Authentification JWT
- 📝 API RESTful
- 🗄️ Base de données MongoDB
- 📤 Upload de fichiers avec Multer
- 🔒 Middleware de sécurité
- 👨‍💼 Gestion des administrateurs
- 🚗 Gestion des véhicules/produits
- 📅 Système de réservations

## 🛠️ Technologies utilisées

### Frontend

- **React.js 18.3.1** - Framework JavaScript
- **Bootstrap 5.3.3** - Framework CSS
- **React Router** - Navigation
- **Chart.js** - Graphiques et visualisations
- **FontAwesome** - Icônes
- **Firebase** - Services cloud
- **Tailwind CSS** - Styles utilitaires

### Backend

- **Node.js** - Runtime JavaScript
- **Express.js 4.18.2** - Framework web
- **MongoDB** - Base de données NoSQL
- **Mongoose 7.2.0** - ODM pour MongoDB
- **JWT** - Authentification
- **bcrypt** - Hachage des mots de passe
- **Multer** - Upload de fichiers
- **CORS** - Gestion des requêtes cross-origin

## 📁 Structure du projet

```
chic-tounsi/
├── backend/                 # API Backend
│   ├── config/             # Configuration de la base de données
│   ├── controllers/        # Contrôleurs de l'API
│   ├── middleware/         # Middlewares personnalisés
│   ├── models/            # Modèles MongoDB
│   ├── routes/            # Routes de l'API
│   ├── uploads/           # Fichiers uploadés
│   └── server.js          # Point d'entrée du serveur
│
├── chic-tounsi/           # Frontend React
│   ├── public/            # Fichiers statiques
│   │   └── images/        # Images de l'application
│   ├── src/
│   │   ├── components/    # Composants React
│   │   ├── pages/         # Pages de l'application
│   │   ├── Data/          # Données statiques
│   │   └── App.js         # Composant principal
│   └── package.json
│
└── README.md
```

## 🚀 Installation

### Prérequis

- Node.js (version 14 ou supérieure)
- MongoDB
- Git

### 1. Cloner le repository

```bash
git clone https://github.com/samarjelassi58/Chic-Tounsi.git
cd Chic-Tounsi
```

### 2. Installation du Backend

```bash
cd backend
npm install
```

### 3. Installation du Frontend

```bash
cd ../chic-tounsi
npm install
```

## ⚙️ Configuration

### Backend

1. Créer un fichier `.env` dans le dossier `backend/` :

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/chic-tounsi
JWT_SECRET=votre_secret_jwt
```

2. Démarrer MongoDB sur votre système

### Frontend

1. Configurer Firebase dans le fichier de configuration approprié
2. Ajuster les URLs de l'API si nécessaire

## 🎮 Utilisation

### Démarrer le Backend

```bash
cd backend
npm start
# ou pour le développement avec nodemon
npx nodemon server.js
```

### Démarrer le Frontend

```bash
cd chic-tounsi
npm start
```

L'application sera accessible à l'adresse : `http://localhost:3000`

## 🔌 API Endpoints

### Authentification

- `POST /api/auth/login` - Connexion utilisateur
- `POST /api/auth/register` - Inscription utilisateur

### Produits

- `GET /api/products` - Récupérer tous les produits
- `POST /api/products` - Créer un nouveau produit
- `PUT /api/products/:id` - Mettre à jour un produit
- `DELETE /api/products/:id` - Supprimer un produit

### Utilisateurs

- `GET /api/users` - Récupérer tous les utilisateurs
- `GET /api/users/:id` - Récupérer un utilisateur spécifique

### Commandes

- `POST /api/orders` - Créer une nouvelle commande
- `GET /api/orders` - Récupérer les commandes

## 🤝 Contribuer

1. Fork le projet
2. Créer une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📝 Licence

Ce projet est sous licence ISC. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

**Samar Jelassi**

- GitHub: [@samarjelassi58](https://github.com/samarjelassi58)
- Email: samar.jelassi@episousse.com.tn

## 🙏 Remerciements

- Merci à tous les contributeurs du projet
- Inspiration tirée de la riche culture artisanale tunisienne
- Communauté open source pour les outils et libraries utilisés

---

⭐ N'hésitez pas à donner une étoile si ce projet vous a été utile !
