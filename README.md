# Node.js – CRUD avec MongoDB

## 📖 Description
Ce projet est une **application Node.js** utilisant **Express.js**, **MongoDB** (via **Mongoose**) et le moteur de templates **EJS** pour gérer un catalogue de produits.  
Il illustre la mise en place d’un CRUD complet avec validation des données, pagination, filtres, recherche, gestion des erreurs et messages flash.

---

## 📂 Structure du projet
```
crud-express-mongodb/
├── app.js
├── config/
├── controllers/
│   └── productController.js
├── db/
│   └── mongoose.js
├── models/
│   └── product.js
├── public/
│   └── css/
│       └── style.css
├── routes/
│   └── productRoutes.js
├── services/
│   └── productService.js
├── views/
│   ├── error.ejs
│   ├── layout.ejs
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   └── products/
│       ├── index.ejs
│       ├── details.ejs
│       ├── create.ejs
│       └── edit.ejs
├── package.json
└── package-lock.json
```


---

## ⚙️ Fonctionnalités

### Base de données MongoDB
- Connexion via **Mongoose** avec gestion des événements (connecté, erreur, déconnecté).  
- Schéma `Product` avec champs : `name`, `price`, `description`, `category`, `inStock`, `quantity`, `tags`, `imageUrl`.  
- Validations intégrées (longueur minimale, valeurs obligatoires, catégories valides).  
- Index pour améliorer les performances de recherche et tri.  
- Méthodes personnalisées (virtuelles, statiques, middleware pre/post-save).  

### Service Produits
- `createProduct` : création avec gestion des erreurs de validation.  
- `getAllProducts` : récupération avec pagination, tri et filtres (catégorie, stock, prix, recherche).  
- `getProductById` : récupération par ID avec gestion des erreurs (ID invalide, produit non trouvé).  
- `updateProduct` : mise à jour avec validations.  
- `deleteProduct` : suppression avec gestion des erreurs.  
- `createMultipleProducts` : exemple de transaction MongoDB.  

### Interface utilisateur
- Pages EJS avec layout global (header/footer).  
- Liste des produits avec pagination et filtres.  
- Formulaire d’ajout avec catégories prédéfinies.  
- Formulaire de modification avec pré-remplissage.  
- Page de détails avec informations complètes.  
- Messages flash (succès/erreur) via **express-session**.  

### Gestion des erreurs
- Page `error.ejs` pour afficher les erreurs serveur ou produit non trouvé.  
- Middleware Express pour gérer les routes inexistantes et exceptions.  
- Gestion propre de l’arrêt du serveur (SIGTERM).  

---

## 🖥️ Exemple d’exécution

https://github.com/user-attachments/assets/65b38a87-0b8e-463d-b0d5-79d690c09040

---

## 💡 Concepts pratiqués
- Connexion à MongoDB avec **Mongoose**.  
- Architecture MVC (config, modèles, services, contrôleurs, routes, vues).  
- Templates dynamiques avec **EJS** et layout global.  
- Gestion des formulaires et des routes avec Express.  
- Pagination, filtres et recherche dans MongoDB.  
- Stylisation responsive avec CSS.  
- Messages flash avec **express-session**.  
- Transactions MongoDB pour opérations multiples.  

---

## 🧑‍💻 Auteur
👤 **Agouram Hassan**  
⚙️ Développement Node.js – TP CRUD Produits avec MongoDB et Express  
🎓 Instructor : **Mr. LACHGAR**  
📅 18 Mai 2026
