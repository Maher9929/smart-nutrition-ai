// models/Product.js
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Le nom du produit est obligatoire"],
    },
    category: {
      type: String,
      required: [true, "La catégorie du produit est obligatoire"],
    },
    description: {
      type: String,
      required: [true, "La description du produit est obligatoire"],
    },
    price: {
      type: Number,
      required: [true, "Le prix du produit est obligatoire"],
    },
    imageUrl: {
      type: String,
      default: "https://via.placeholder.com/150",
    },
    stock: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true, // ajoute createdAt et updatedAt
  }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
