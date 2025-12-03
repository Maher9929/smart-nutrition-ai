// controllers/authController.js
import User from "../models/User.js";
import jwt from "jsonwebtoken";

// 🔐 Fonction pour créer un token JWT
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET || "votre_secret_jwt_par_defaut", {
    expiresIn: "7d",
  });
};

// 🧾 Inscription d'un nouvel utilisateur
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    console.log('📝 Tentative d\'inscription:', { name, email });

    // Vérifier si tous les champs sont fournis
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Tous les champs sont requis." });
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Cet email est déjà utilisé." });
    }

    // Créer un nouvel utilisateur
    const user = await User.create({ name, email, password });

    console.log('✅ Utilisateur créé:', user._id);

    // Retourner la réponse
    res.status(201).json({
      message: "Utilisateur créé avec succès ✅",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('❌ Erreur inscription:', error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// 🔑 Connexion d'un utilisateur existant
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log('🔑 Tentative de connexion:', { email });

    // Vérifier si tous les champs sont fournis
    if (!email || !password) {
      return res.status(400).json({ message: "Email et mot de passe requis." });
    }

    // Vérifier si l'utilisateur existe
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect." });
    }

    // Vérifier le mot de passe
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect." });
    }

    console.log('✅ Connexion réussie pour:', user.email);

    // Retourner la réponse avec token
    res.status(200).json({
      message: "Connexion réussie ✅",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('❌ Erreur connexion:', error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};