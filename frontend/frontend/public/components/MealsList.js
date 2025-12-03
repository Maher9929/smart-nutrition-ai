import React, { useEffect, useState } from "react";
import api from "../services/api";

function MealsList() {
  const [meals, setMeals] = useState([]);
  const [filteredMeals, setFilteredMeals] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingMeal, setEditingMeal] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    calories: "",
    protein: "",
    carbs: "",
    fat: "",
  });

  // Charger la liste des repas
  const fetchMeals = async () => {
    try {
      const res = await api.get("/meals");
      setMeals(res.data);
      setFilteredMeals(res.data);
    } catch (error) {
      console.error("Erreur lors du chargement des repas :", error);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  // 🔍 Recherche + Filtrage dynamique
  useEffect(() => {
    let results = meals;

    if (search.trim() !== "") {
      results = results.filter((meal) =>
        meal.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (filter === "low-cal") {
      results = results.filter((meal) => meal.calories < 300);
    } else if (filter === "high-protein") {
      results = results.filter((meal) => meal.protein >= 20);
    }

    setFilteredMeals(results);
  }, [search, filter, meals]);

  // Gérer les champs du formulaire
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Ajouter ou modifier un repas
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingMeal) {
        await api.put(`/meals/${editingMeal._id}`, formData);
        alert("✅ Repas modifié avec succès !");
      } else {
        await api.post("/meals", formData);
        alert("✅ Repas ajouté avec succès !");
      }
      setFormData({
        title: "",
        description: "",
        calories: "",
        protein: "",
        carbs: "",
        fat: "",
      });
      setEditingMeal(null);
      fetchMeals();
    } catch (error) {
      console.error("Erreur lors de la soumission :", error);
      alert("❌ Une erreur s'est produite.");
    }
  };

  // Supprimer un repas
  const handleDelete = async (id) => {
    if (window.confirm("Es-tu sûr de vouloir supprimer ce repas ?")) {
      try {
        await api.delete(`/meals/${id}`);
        alert("🗑️ Repas supprimé avec succès !");
        fetchMeals();
      } catch (error) {
        console.error("Erreur lors de la suppression :", error);
        alert("❌ Erreur lors de la suppression du repas.");
      }
    }
  };

  // Remplir le formulaire pour modification
  const handleEdit = (meal) => {
    setEditingMeal(meal);
    setFormData({
      title: meal.title,
      description: meal.description,
      calories: meal.calories,
      protein: meal.protein,
      carbs: meal.carbs,
      fat: meal.fat,
    });
  };

  return (
    <div
      style={{
        maxWidth: "850px",
        margin: "40px auto",
        padding: "20px",
        backgroundColor: "#f8f9fa",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#333" }}>🍽️ Smart Nutrition AI</h2>

      {/* Barre de recherche et filtres */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "20px",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          placeholder="🔍 Rechercher un repas..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            marginRight: "15px",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        >
          <option value="all">Tous les repas 🍱</option>
          <option value="low-cal">Faible en calories 🥗</option>
          <option value="high-protein">Riche en protéines 💪</option>
        </select>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
        <h3>{editingMeal ? "✏️ Modifier un repas" : "➕ Ajouter un repas"}</h3>

        {["title", "description", "calories", "protein", "carbs", "fat"].map(
          (field) => (
            <div key={field} style={{ marginBottom: "10px" }}>
              <label style={{ textTransform: "capitalize" }}>{field} :</label>
              <input
                type={
                  field === "description" ? "text" : field === "title" ? "text" : "number"
                }
                name={field}
                value={formData[field]}
                onChange={handleChange}
                required={field !== "description"}
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                }}
              />
            </div>
          )
        )}

        <button
          type="submit"
          style={{
            backgroundColor: editingMeal ? "#ffc107" : "#28a745",
            color: "#fff",
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            marginRight: "10px",
          }}
        >
          {editingMeal ? "💾 Sauvegarder" : "➕ Ajouter"}
        </button>

        {editingMeal && (
          <button
            type="button"
            onClick={() => {
              setEditingMeal(null);
              setFormData({
                title: "",
                description: "",
                calories: "",
                protein: "",
                carbs: "",
                fat: "",
              });
            }}
            style={{
              backgroundColor: "#6c757d",
              color: "#fff",
              padding: "10px 20px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            ❌ Annuler
          </button>
        )}
      </form>

      {/* Liste des repas */}
      <h3>🍴 Résultats :</h3>
      {filteredMeals.length > 0 ? (
        <ul style={{ listStyleType: "none", padding: 0 }}>
          {filteredMeals.map((meal) => (
            <li
              key={meal._id}
              style={{
                backgroundColor: "#fff",
                marginBottom: "10px",
                padding: "15px",
                borderRadius: "8px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
              }}
            >
              <strong>{meal.title}</strong> <br />
              <em>{meal.description}</em> <br />
              <small>
                🔥 {meal.calories} kcal | 💪 {meal.protein}g protéines | 🍞{" "}
                {meal.carbs}g glucides | 🧈 {meal.fat}g lipides
              </small>
              <div style={{ marginTop: "10px" }}>
                <button
                  onClick={() => handleEdit(meal)}
                  style={{
                    backgroundColor: "#007bff",
                    color: "#fff",
                    padding: "5px 10px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    marginRight: "10px",
                  }}
                >
                  ✏️ Modifier
                </button>
                <button
                  onClick={() => handleDelete(meal._id)}
                  style={{
                    backgroundColor: "#dc3545",
                    color: "#fff",
                    padding: "5px 10px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  🗑️ Supprimer
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p>Aucun repas trouvé correspondant à votre recherche.</p>
      )}
    </div>
  );
}

export default MealsList;
