const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Définition du schéma
const productSchema = new Schema({
  name: {
    type: String,
    required: [true, 'Le nom du produit est obligatoire'],
    trim: true,
    minlength: [2, 'Le nom doit contenir au moins 2 caractères']
  },
  price: {
    type: Number,
    required: [true, 'Le prix est obligatoire'],
    min: [0, 'Le prix ne peut pas être négatif'],
    default: 0
  },
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'La description ne peut pas dépasser 1000 caractères']
  },
  category: {
    type: String,
    enum: {
      values: ['Électronique', 'Vêtements', 'Alimentation', 'Livres', 'Autres'],
      message: '{VALUE} n\'est pas une catégorie valide'
    },
    default: 'Autres'
  },
  inStock: {
    type: Boolean,
    default: true
  },
  quantity: {
    type: Number,
    min: 0,
    default: 0
  },
  tags: {
    type: [String],
    default: []
  },
  imageUrl: {
    type: String,
    default: 'default-product.jpg'
  }
}, {
  timestamps: true // Ajoute automatiquement createdAt et updatedAt
});

// Ajout d'index pour améliorer les performances des requêtes
productSchema.index({ name: 1 });
productSchema.index({ category: 1 });
productSchema.index({ tags: 1 });
productSchema.index({ price: 1 }); // Utile pour le tri et les filtres par prix

// Méthode virtuelle pour formater le prix (non stockée dans la base)
productSchema.virtual('formattedPrice').get(function() {
  return `${(this.price || 0).toFixed(2)} €`;
});

// Méthode d'instance personnalisée
productSchema.methods.isLowStock = function() {
  return this.quantity < 5 && this.inStock;
};

// Méthode statique personnalisée
productSchema.statics.findByCategory = function(category) {
  return this.find({ category: category });
};

// Middleware pre-save (exécuté avant chaque sauvegarde)
productSchema.pre('save', function () {
  if (this.quantity === 0) {
    this.inStock = false;
  }
});

// Middleware post-save (exécuté après chaque sauvegarde)
productSchema.post('save', function(doc) {
  console.log(`Produit sauvegardé: ${doc.name}`);
});

// Création et export du modèle
const Product = mongoose.model('Product', productSchema);

module.exports = Product;