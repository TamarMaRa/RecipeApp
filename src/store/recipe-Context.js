import React from "react";

const RecipeContext = React.createContext({
  recipes: [],
  addRecipe: () => {},
  editRecipe: () => {},
  deleteRecipe: () => {}
});

export default RecipeContext;
