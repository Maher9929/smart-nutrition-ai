import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProducts
} from "../controllers/productController.js";

const router = express.Router();

// ➕ Ajouter un produit
router.post("/", createProduct);

// 📋 Liste de tous les produits
router.get("/", getProducts);

// 🔍 Rechercher des produits
router.get("/search", searchProducts);

// 🔍 Obtenir un produit par ID
router.get("/:id", getProductById);

// ✏️ Modifier un produit
router.put("/:id", updateProduct);

// ❌ Supprimer un produit
router.delete("/:id", deleteProduct);

export default router;