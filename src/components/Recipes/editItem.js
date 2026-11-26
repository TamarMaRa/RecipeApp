import { useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";

const RecipeItem = ({ recipe }) => {
  const { deleteRecipe, editRecipe } = useContext(RecipeContext);

  const handleDelete = () => {
    deleteRecipe(recipe.id);
  };

  const handleEdit = (updatedData) => {
    editRecipe(recipe.id, updatedData);
  };

  return (
    <div className="recipe-item">
      <h2>{recipe.name}</h2>

      {/* Ingredients and instructions */}

      <button onClick={handleDelete}>Delete</button>
      <button onClick={() => handleEdit({ name: "Updated name" })}>
        Test edit
      </button>
    </div>
  );
};

export default RecipeItem;
