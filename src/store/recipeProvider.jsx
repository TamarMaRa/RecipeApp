import RecipeContext from "./recipe-Context";
import useRecipes from "../hooks/useRecipes";

const RecipeProvider = ({ children }) => {
  const { recipes, addRecipe, editRecipe, deleteRecipe } = useRecipes();

  const recipeContext = {
    recipes,
    addRecipe,
    editRecipe,
    deleteRecipe,
  };

  return (
    <RecipeContext.Provider value={recipeContext}>
      {children}
    </RecipeContext.Provider>
  );
};

export default RecipeProvider;
