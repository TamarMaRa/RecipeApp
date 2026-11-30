import { useContext, useState } from "react";
import RecipeContext from "../../store/recipe-Context";
import Card from "../UI/Card";
import "./RecipeItem.css";
import RecipeEdit from "./RecipeEdit";

const RecipeItem = (props) => {
  const { deleteRecipe } = useContext(RecipeContext);
  const [isEditing, setIsEditing] = useState(false);

  const isEditingHandler = () => {
    setIsEditing((prev) => !prev);
  };

  const handleDelete = () => {
    deleteRecipe(props.id);
  };

  return (
    <li>
      {!isEditing && (
        <Card className="recipe-item">
          <div>
            <button onClick={handleDelete}>Delete</button>
            <button onClick={isEditingHandler}>Test edit</button>
          </div>
          <div>
            <h2 className="recipe-item-title">{props.title}</h2>
            {props.src && (
              <div className="recipe-item-image-container">
                <img
                  src={props.src}
                  alt="recipe-image"
                  className="recipe-item-image"
                />
              </div>
            )}
            <div className="recipe-card-content">
              <div className="recipe-card-content-item">
                <h4>Ingredients</h4>
                <ul>
                  {props.ingredients.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Instructions</h4>
                <ol>
                  {props.instructions.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Card>
      )}
      {isEditing && (
        <ul>
          <RecipeEdit
            title={props.title}
            src={props.src}
            ingredients={props.ingredients}
            instructions={props.instructions}
            finishEditing={isEditingHandler}
          />
        </ul>
      )}
    </li>
  );
};

export default RecipeItem;
