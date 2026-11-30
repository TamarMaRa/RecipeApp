import { useState, useEffect } from "react";
import DUMMY_RECIPES from "../data/dummyRecipes";

const STORAGE_KEY = "recipes";

const useRecipes = () => {
  const [recipes, setRecipes] = useState(() => {
    const savedRecipes = localStorage.getItem(STORAGE_KEY);

    return savedRecipes ? JSON.parse(savedRecipes) : DUMMY_RECIPES;
  });

  useEffect(() => {
    console.log("updated storage", recipes);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
  }, [recipes]);

  const addRecipe = (newRecipe) => {
    setRecipes((prevRecipes) => [...prevRecipes, newRecipe]);
  };

  const editRecipe = (id, updatedData) => {
    setRecipes((prevRecipes) =>
      prevRecipes.map((recipe) =>
        recipe.id === id ? { ...recipe, ...updatedData } : recipe,
      ),
    );
  };

  const deleteRecipe = (id) => {
    setRecipes((prevRecipes) =>
      prevRecipes.filter((recipe) => recipe.id !== id),
    );
  };

  return {
    recipes,
    addRecipe,
    editRecipe,
    deleteRecipe,
  };
};

export default useRecipes;
