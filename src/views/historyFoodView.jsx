import "/src/styles.css";
import { getTotalForNutrient } from "../utilities";

const units = {
  calories: "kcal", carbohydrate: "g", protein: "g", fat: "g", saturated_fat: "g", polyunsaturated_fat:"g",
  monounsaturated_fat: "g", cholesterol: "mg", sodium: "mg", potassium: "mg", fiber: "g", sugar: "g",
  vitamin_d: "µg", vitamin_a: "µg", vitamin_c: "mg", calcium: "mg", iron: "mg"
}
export function HistoryFoodView(props){
    let details = props.foods.find(obj => obj.date === props.currentDate);
    let breakfast = details.meals.filter(meal => meal.mealtype === "Breakfast");
    let lunch = details.meals.filter(meal => meal.mealtype === "Lunch");
    let dinner = details.meals.filter(meal => meal.mealtype === "Dinner");
    let snacks = details.meals.filter(meal => meal.mealtype === "Snacks");
    //find food with matching date
    return (
        <div className="history-container">
            <h1>Logged Foods eaten {props.currentDate}</h1>
            <div className="col">
              <table className="log">
                <thead>
                    <tr>
                    <th>Food</th>
                    <th>Serving</th>
                    <th>Amount</th>
                    <th>calories</th>
                    <th>fat</th>
                    <th>carbs</th>
                    <th>protein</th>
                    <th>Details</th>
                    <th></th>
                    </tr>
        
                </thead>
                <tbody>
                  <tr>
                    <td className="mealtype">Breakfast</td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                  </tr>
                  {breakfast? breakfast.map(viewIngredientCB): "No breakfast has been added yet"}
                </tbody>
                <tbody>
                  <tr>
                    <td className="mealtype">Lunch</td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                  </tr>
                  {lunch? lunch.map(viewIngredientCB): "No lunch has been added yet"}
                </tbody>
                <tbody>
                  <tr>
                    <td className="mealtype">Dinner</td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                  </tr>
                  {dinner? dinner.map(viewIngredientCB): "No dinner has been added yet"}
                </tbody>
                <tbody>
                  <tr>
                    <td className="mealtype">Snacks</td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                    <td className="mealtype"></td>
                  </tr>
                  {snacks? snacks.map(viewIngredientCB): "No snacks has been added yet"}
                  <tr>
                      <td><b>Total:</b></td>
                      <td></td>
                      <td></td>
                      <td>{getTotalForNutrient(details,"calories")}
                      </td>
                      <td>{getTotalForNutrient(details,"fat")}
                      </td>
                      <td>{getTotalForNutrient(details,"carbohydrate")}
                      </td>
                      <td>{getTotalForNutrient(details,"protein")}
                      </td>
                      <td><button onClick={viewNutritionTotalACB}>Details</button></td>
                      <td></td>
                  </tr>
                </tbody>
              </table>
            </div>
    
        </div>
      );

      function viewNutritionTotalACB(){
        props.onTotalNutrition();
      }

    
      function viewIngredientCB(ingredient){
        let chosenServing = ingredient.food.servings.serving.find(obj => obj.serving_description === ingredient.chosen_serving);
        let unique_id = ingredient.food.food_id + ingredient.chosen_serving + ingredient.mealtype;
          return (
          <tr key = {unique_id}>
              <td>{ingredient.food.food_name}</td>
              <td>{ingredient.chosen_serving}</td>
              <td>{ingredient.amount}</td>
              <td>{chosenServing.calories? Number(chosenServing.calories)*ingredient.amount + units["calories"] : 0}</td>
              <td>{chosenServing.fat? Number(chosenServing.fat)*ingredient.amount + units["fat"] : 0}</td>
              <td>{chosenServing.carbohydrate? Number(chosenServing.carbohydrate*ingredient.amount) + units["carbohydrate"] : 0}</td>
              <td>{chosenServing.protein? Number(chosenServing.protein)*ingredient.amount + units["protein"] : 0}</td>
              <td><button onClick={viewNutritionACB}>Details</button></td>
              <td><button onClick={removeFoodACB}>X</button></td>
          </tr>
          );
          function viewNutritionACB(){
            props.onviewDetails(ingredient);
          }
          function removeFoodACB(){
            props.onfoodRemove({date: props.currentDate, food: ingredient});
          }
      }
}
