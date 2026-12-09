import { useReducer, useEffect } from "react";
import DUMMY_RECIPES from "../data/dummyRecipes";

const STORAGE_KEY = "recipes";

const getRecipes = () => {
  const savedRecipes = localStorage.getItem(STORAGE_KEY);
  return savedRecipes ? JSON.parse(savedRecipes) : DUMMY_RECIPES;
};

const recipesReducer = (state, action) => {
  switch (action.type) {
    case "ADD_RECIPE":
      return [...state, action.recipe];
    case "EDIT_RECIPE":
      return state.map((recipe) =>
        recipe.id === action.id ? { ...recipe, ...action.updatedData } : recipe,
      );
    case "DELETE_RECIPE":
      return state.filter((recipe) => recipe.id !== action.id);
    default:
      return state;
  }
};

const useRecipes = () => {
  const [recipes, dispatch] = useReducer(recipesReducer, [], getRecipes);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
  }, [recipes]);

  const addRecipe = (newRecipe) => {
    dispatch({
      type: "ADD_RECIPE",
      recipe: newRecipe,
    });
  };

  const editRecipe = (id, updatedData) => {
    dispatch({
      type: "EDIT_RECIPE",
      id,
      updatedData,
    });
  };

  const deleteRecipe = (id) => {
    dispatch({
      type: "DELETE_RECIPE",
      id,
    });
  };

  return {
    recipes,
    addRecipe,
    editRecipe,
    deleteRecipe,
  };
};

export default useRecipes;
