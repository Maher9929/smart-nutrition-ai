import Product from '../models/Product.js';

// 🔍 Rechercher des produits
export const searchProducts = async (req, res) => {
  console.log('🔍 Recherche reçue:', req.query);
  console.log('Paramètre q:', req.query.q);
  
  try {
    const { q } = req.query;
    
    if (!q) {
      console.log('❌ Paramètre q manquant');
      return res.status(400).json({ message: "Paramètre de recherche 'q' requis" });
    }

    console.log('🔎 Recherche dans MongoDB pour:', q);
    
    const products = await Product.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } }
      ]
    });

    console.log('📦 Produits trouvés:', products.length);
    console.log('Produits:', products);

    res.json({
      message: "Recherche effectuée avec succès",
      query: q,
      count: products.length,
      products: products
    });
  } catch (error) {
    console.error('❌ Erreur recherche:', error);
    res.status(500).json({ message: "Erreur lors de la recherche des produits", error });
  }
};

// ➕ Créer un nouveau produit
export const createProduct = async (req, res) => {
  try {
    const { name, description, category, calories, proteins, carbs, fats } = req.body;
    
    if (!name || !category || !calories) {
      return res.status(400).json({ 
        message: "Les champs name, category et calories sont requis" 
      });
    }

    const newProduct = new Product({
      name,
      description: description || '',
      category,
      calories: Number(calories),
      proteins: Number(proteins) || 0,
      carbs: Number(carbs) || 0,
      fats: Number(fats) || 0
    });

    const savedProduct = await newProduct.save();
    
    res.status(201).json({
      message: "Produit créé avec succès",
      product: savedProduct
    });
  } catch (error) {
    console.error('❌ Erreur création produit:', error);
    res.status(500).json({ 
      message: "Erreur lors de la création du produit", 
      error: error.message 
    });
  }
};

// 📋 Obtenir tous les produits
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({
      message: "Produits récupérés avec succès",
      count: products.length,
      products: products
    });
  } catch (error) {
    console.error('❌ Erreur récupération produits:', error);
    res.status(500).json({ 
      message: "Erreur lors de la récupération des produits", 
      error: error.message 
    });
  }
};

// 🔍 Obtenir un produit par ID
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    
    if (!product) {
      return res.status(404).json({ message: "Produit non trouvé" });
    }

    res.json({
      message: "Produit trouvé avec succès",
      product: product
    });
  } catch (error) {
    console.error('❌ Erreur récupération produit:', error);
    res.status(500).json({ 
      message: "Erreur lors de la récupération du produit", 
      error: error.message 
    });
  }
};

// ✏️ Modifier un produit
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedProduct = await Product.findByIdAndUpdate(
      id, 
      req.body, 
      { new: true, runValidators: true }
    );
    
    if (!updatedProduct) {
      return res.status(404).json({ message: "Produit non trouvé" });
    }

    res.json({
      message: "Produit modifié avec succès",
      product: updatedProduct
    });
  } catch (error) {
    console.error('❌ Erreur modification produit:', error);
    res.status(500).json({ 
      message: "Erreur lors de la modification du produit", 
      error: error.message 
    });
  }
};

// 🗑️ Supprimer un produit
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await Product.findByIdAndDelete(id);
    
    if (!deletedProduct) {
      return res.status(404).json({ message: "Produit non trouvé" });
    }

    res.json({
      message: "Produit supprimé avec succès",
      product: deletedProduct
    });
  } catch (error) {
    console.error('❌ Erreur suppression produit:', error);
    res.status(500).json({ 
      message: "Erreur lors de la suppression du produit", 
      error: error.message 
    });
  }
};