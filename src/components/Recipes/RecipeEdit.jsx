import { useContext, useState } from "react";
import RecipeContext from "../../store/recipe-Context";
import RecipeImage from "../NewRecipe/RecipeImage";
import RecipeInfo from "../NewRecipe/RecipeInfo";
import Card from "../UI/Card";
import Button from "../UI/Button";
import "./RecipeEdit.css";

const RecipeEdit = (props) => {
  const { editRecipe } = useContext(RecipeContext);

  const [title, setTitle] = useState(props.title);
  const [ingredients, setIngredients] = useState(props.ingredients);
  const [instructions, setInstructions] = useState(props.instructions);
  const [src, setSrc] = useState(props.src || null);

  const handleEdit = () => {
    const updatedData = {
      title,
      ingredients,
      instructions,
      src,
    };

    editRecipe(props.id, updatedData);
    props.finishEditing();
  };

  const titleChangeHandler = (event) => {
    setTitle(event.target.value);
  };

  return (
    <li>
      <Card className="recipe-item">
        <div>
          <h2>Edit Recipe</h2>

          <input
            placeholder="Add recipe title"
            className="edit-recipe-title"
            maxLength="25"
            value={title}
            onChange={titleChangeHandler}
          />

          <div className="edit-recipe-image-container">
            <RecipeImage file={src} setFile={setSrc} />
          </div>

          <div className="recipe-card-content">
            <div className="recipe-card-content-item">
              <h4>Ingredients</h4>

              <RecipeInfo
                placeholder="Ingredient"
                initialValues={ingredients}
                onChange={setIngredients}
              />
            </div>

            <div className="recipe-card-content-item">
              <h4>Instructions</h4>

              <RecipeInfo
                placeholder="Step"
                initialValues={instructions}
                onChange={setInstructions}
              />
            </div>
          </div>
        </div>
        <div>
          <Button onClick={handleEdit}>Update recipe</Button>
        </div>
      </Card>
    </li>
  );
};

export default RecipeEdit;
