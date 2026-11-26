import { useContext } from "react";
import RecipeContext from "../../store/recipe-Context";
import Card from "../UI/Card";
import "./RecipeItem.css";

const RecipeItem = (props) => {
  const { deleteRecipe, editRecipe } = useContext(RecipeContext);

  const handleDelete = (event) => {
    deleteRecipe(event.id);
    console.log("deleted");
  };

  const handleEdit = (updatedData) => {
    editRecipe(props.id, updatedData);
  };

  //isEditing state
  return (
    <li>
      <Card className="recipe-item">
        <div>
          <button onClick={handleDelete}>Delete</button>
          <button onClick={() => handleEdit({ name: "Updated name" })}>
            Test edit
          </button>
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
    </li>
    //edit mode recipe component(recipeForm), sends the info props to form
    //conditional rendering via isEditing
  );
};

export default RecipeItem;
