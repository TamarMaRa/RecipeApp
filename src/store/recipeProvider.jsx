import RecipeContext from "./recipe-Context";
import useRecipes from "../hooks/useRecipes";

const RecipeProvider = ({ children }) => {
  const recipeData = useRecipes();

  return (
    <RecipeContext.Provider value={recipeData}>
      {children}
    </RecipeContext.Provider>
  );
};

export default RecipeProvider;