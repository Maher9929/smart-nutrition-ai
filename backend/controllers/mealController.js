import Meal from '../models/Meal.js';

// 📋 Obtenir tous les repas de l'utilisateur
export const getAllMeals = async (req, res) => {
  try {
    const meals = await Meal.find().sort({ createdAt: -1 });
    
    res.json({
      message: "Repas récupérés avec succès",
      count: meals.length,
      meals: meals
    });
  } catch (error) {
    console.error('❌ Erreur récupération repas:', error);
    res.status(500).json({ 
      message: "Erreur lors de la récupération des repas", 
      error: error.message 
    });
  }
};

// ➕ Créer un nouveau repas (VERSION CORRIGÉE)
export const createMeal = async (req, res) => {
  console.log('🎯 CREATE MEAL REÇU!');
  console.log('📦 Body reçu:', req.body);
  
  try {
    // ✅ ACCEPTER les deux formats (ancien et nouveau)
    const { 
      titre, name,           // Titre peut venir sous deux noms
      description,           // Description
      calories, totalCalories, // Calories sous deux noms
      proteines, totalProteins, // Protéines sous deux noms
      glucides, totalCarbs,  // Glucides sous deux noms
      lipides, totalFats     // Lipides sous deux noms
    } = req.body;

    // Utiliser titre OU name (priorité à titre)
    const finalTitre = titre || name;
    const finalDescription = description || '';
    const finalCalories = calories || totalCalories;
    const finalProteins = proteines || totalProteins;
    const finalCarbs = glucides || totalCarbs;
    const finalFats = lipides || totalFats;

    console.log('🔍 Données finales:', {
      finalTitre,
      finalDescription,
      finalCalories,
      finalProteins,
      finalCarbs,
      finalFats
    });

    // Validation
    if (!finalTitre || finalTitre.trim() === '') {
      return res.status(400).json({ message: "Le titre est obligatoire." });
    }

    if ((!finalCalories && finalCalories !== 0) || isNaN(finalCalories)) {
      return res.status(400).json({ message: "Les calories sont obligatoires et doivent être un nombre." });
    }

    // Création du repas
    const newMeal = new Meal({
      name: finalTitre.trim(),
      description: finalDescription.trim(),
      totalCalories: Number(finalCalories),
      totalProteins: Number(finalProteins) || 0,
      totalCarbs: Number(finalCarbs) || 0,
      totalFats: Number(finalFats) || 0
    });

    console.log('💾 Sauvegarde du repas...');
    const savedMeal = await newMeal.save();
    
    console.log('✅ Repas créé avec succès:', savedMeal._id);
    
    res.status(201).json({
      message: "Repas créé avec succès",
      meal: savedMeal
    });

  } catch (error) {
    console.error('❌ Erreur création repas:', error);
    res.status(500).json({ 
      message: "Erreur lors de la création du repas", 
      error: error.message 
    });
  }
};

// 🖼️ Analyser une image de repas (IA)
export const analyzeMeal = async (req, res) => {
  try {
    // TODO: Intégrer avec Google Vision API ou autre service IA
    if (!req.file) {
      return res.status(400).json({ message: "Aucune image fournie" });
    }

    // Simulation d'analyse IA
    const analysisResult = {
      detectedFoods: [
        { name: "Poulet grillé", confidence: 0.95, calories: 165, proteins: 31, carbs: 0, fats: 3.6 },
        { name: "Riz blanc", confidence: 0.87, calories: 130, proteins: 2.7, carbs: 28, fats: 0.3 },
        { name: "Brocoli", confidence: 0.78, calories: 55, proteins: 3.7, carbs: 11, fats: 0.6 }
      ],
      totalCalories: 350,
      totalProteins: 37.4,
      totalCarbs: 39,
      totalFats: 4.5
    };

    res.json({
      message: "Analyse d'image réussie",
      analysis: analysisResult,
      imageUrl: `/uploads/${req.file.filename}`
    });
  } catch (error) {
    console.error('❌ Erreur analyse image:', error);
    res.status(500).json({ 
      message: "Erreur lors de l'analyse de l'image", 
      error: error.message 
    });
  }
};

// 🔍 Obtenir un repas par ID
export const getMealById = async (req, res) => {
  try {
    const { id } = req.params;
    const meal = await Meal.findById(id);
    
    if (!meal) {
      return res.status(404).json({ message: "Repas non trouvé" });
    }

    res.json({
      message: "Repas trouvé avec succès",
      meal: meal
    });
  } catch (error) {
    console.error('❌ Erreur récupération repas:', error);
    res.status(500).json({ 
      message: "Erreur lors de la récupération du repas", 
      error: error.message 
    });
  }
};