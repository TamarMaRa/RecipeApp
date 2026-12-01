
import { useContext, useState } from "react";
import RecipeContext from "../../store/recipe-Context";
import RecipeImage from "../NewRecipe/RecipeImage";
import RecipeInfo from "../NewRecipe/RecipeInfo";
import Card from "../UI/Card";
import Button from "../UI/Button";
import ConfirmMessage from "../UI/ConfirmMessage";
import "./RecipeEdit.css";

const RecipeEdit = (props) => {
  const { editRecipe } = useContext(RecipeContext);

  const [confirmEdit, setConfirmEdit] = useState(false);

  const [title, setTitle] = useState(props.title);
  const [ingredients, setIngredients] = useState(props.ingredients);
  const [instructions, setInstructions] = useState(props.instructions);
  const [src, setSrc] = useState(props.src || null);

  const editHandler = () => {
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

  const discardUpdate = () => {
    setConfirmEdit(true);
  };

  const confirmDiscard = () => {
    setConfirmEdit(false);
    props.finishEditing();
  };

  return (
    <>
      {confirmEdit && (
        <ConfirmMessage
          title="You have unsaved changes"
          message="Are you sure you want to discard changes?"
          confirmText="Yes, Leave"
          cancelText="No, Stay"
          onConfirm={confirmDiscard}
          onCancel={() => setConfirmEdit(false)}
        />
      )}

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
              <RecipeImage
                file={src}
                setFile={setSrc}
              />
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
            <Button onClick={editHandler}>
              Update recipe
            </Button>

            <Button onClick={discardUpdate}>
              Cancel
            </Button>
          </div>
        </Card>
      </li>
    </>
  );
};

export default RecipeEdit;