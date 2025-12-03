// 📦 Importations
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js"; 
import mealRoutes from "./routes/mealRoutes.js";
import statsRoutes from './routes/statsRoutes.js';
// ⚙️ Configuration des variables d'environnement
dotenv.config();

// 🔗 Connexion à MongoDB
connectDB();

// 🚀 Initialisation de l'application
const app = express();

// 🧰 Middlewares
app.use(cors());
app.use(express.json());

// 🛣️ Routes
app.get("/", (req, res) => {
  res.send("🍎 Bienvenue sur Smart Nutrition AI API !");
});
app.use('/api/stats', statsRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/meals", mealRoutes);

// 🚀 Lancer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur en marche sur le port ${PORT}`);
});
