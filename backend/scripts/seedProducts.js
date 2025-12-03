// scripts/seedProducts.js
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import dotenv from 'dotenv';

dotenv.config();

const sampleProducts = [
  {
    name: 'Pomme',
    description: 'Fruit frais et croquant',
    category: 'Fruits',
    brand: 'Nature',
    calories: 52,
    protein: 0.3,
    carbs: 14,
    fat: 0.2,
    servingSize: '100g'
  },
  {
    name: 'Banane',
    description: 'Fruit énergétique riche en potassium',
    category: 'Fruits',
    brand: 'Nature',
    calories: 89,
    protein: 1.1,
    carbs: 23,
    fat: 0.3,
    servingSize: '100g'
  },
  {
    name: 'Poulet grillé',
    description: 'Viande blanche riche en protéines',
    category: 'Viandes',
    brand: 'Ferme',
    calories: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6,
    servingSize: '100g'
  },
  {
    name: 'Riz blanc',
    description: 'Céréale base de l alimentation',
    category: 'Céréales',
    brand: 'Basmati',
    calories: 130,
    protein: 2.7,
    carbs: 28,
    fat: 0.3,
    servingSize: '100g'
  },
  {
    name: 'Yaourt nature',
    description: 'Produit laitier riche en calcium',
    category: 'Laitages',
    brand: 'Danone',
    calories: 61,
    protein: 3.5,
    carbs: 4.7,
    fat: 3.3,
    servingSize: '125g'
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connecté à MongoDB');

    // Vider la collection existante
    await Product.deleteMany({});
    console.log('🗑️ Anciens produits supprimés');

    // Ajouter les nouveaux produits
    await Product.insertMany(sampleProducts);
    console.log('✅ Produits de test ajoutés:', sampleProducts.length);

    console.log('📦 Produits dans la base:');
    const products = await Product.find();
    products.forEach(p => console.log('-', p.name));

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error);
    process.exit(1);
  }
};

seedDatabase();
