import "/src/styles.css";
import { getTotalForNutrient } from "../utilities";

export function NutritionCardView(props){
    const units = {
        calories: "kcal", carbohydrate: "g", protein: "g", fat: "g", saturated_fat: "g", polyunsaturated_fat:"g",
        monounsaturated_fat: "g", cholesterol: "mg", sodium: "mg", potassium: "mg", fiber: "g", sugar: "g",
        vitamin_d: "µg", vitamin_a: "µg", vitamin_c: "mg", calcium: "mg", iron: "mg"
      };

    const details = props.foods.find(obj => obj.date === props.currentDate);

    
    return (
        <div className="col">
            <div id="nutrition-container" className={props.nutritioncss}>
                <button className="nutritionRemove" onClick={removeCardACB}>X</button>
                <div>
                    {props.currentFood ? 
                    <div>
                        <h1 className="paragraphDistance1">Nutrition Facts</h1>
                        <div>Serving Size
                            <span className="valuesOnRight">{props.currentFood.chosen_serving? props.currentFood.chosen_serving:"-"}</span>
                        </div>
                        <div className="bold-divider"></div>
                        <span>Amount per serving</span>
                    </div>
                    :<div>
                        <h1 className="paragraphDistance1">Total Nutrition Facts</h1>
                        <div>Date
                            <span className="valuesOnRight">{props.currentDate? props.currentDate:"-"}</span>
                        </div>
                        <div className="bold-divider"></div>
                        <span>Amount per Day</span>
                    </div>}
                </div>
                <div className="customHeader">Calories 
                    <span className="valuesOnRight">{props.currentFood? getNutrient("calories"): getTotalForNutrient(details,"calories")}</span>
                    <div className="regular-divider"></div>
                </div>
                <div className="paragraphDistance3"><b>%Daily Values</b> <div className="thin-divider"></div></div>
                <span className="paragraphDistance1"><b>Total Fat</b> &nbsp;
                    {props.currentFood? getNutrient("fat"): getTotalForNutrient(details,"fat")}
                    <span className="valuesOnRight">
                        {props.currentFood? calculateDVPercent("fat"): getTotalDVPercent(details,"fat")}%
                    </span>
                    <div className="thin-divider"></div>
                </span>
                <span className="paragraphDistance2">Saturated Fat&nbsp;
                    {props.currentFood? getNutrient("saturated_fat"): getTotalForNutrient(details,"saturated_fat")}
                    <span className="valuesOnRight">
                        {props.currentFood? calculateDVPercent("saturated_fat"): getTotalDVPercent(details,"saturated_fat")}%
                    </span>
                    <div className="thin-divider"></div>
                </span>
                <span className="paragraphDistance2">Polyunsaturated Fat&nbsp;
                    {props.currentFood? getNutrient("polyunsaturated_fat"): getTotalForNutrient(details,"polyunsaturated_fat")}
                    <div className="thin-divider"></div></span>
                <span className="paragraphDistance2">Monounsaturated Fat&nbsp;
                    {props.currentFood? getNutrient("monounsaturated_fat"): getTotalForNutrient(details,"monounsaturated_fat")}
                    <div className="thin-divider"></div>
                </span>
                <span className="paragraphDistance1"><b>Cholesterol</b> &nbsp;
                     {props.currentFood? getNutrient("cholesterol"): getTotalForNutrient(details,"cholesterol")}
                     <span className="valuesOnRight">
                        {props.currentFood? calculateDVPercent("cholesterol"): getTotalDVPercent(details,"cholesterol")}%
                    </span>
                    <div className="thin-divider"></div>
                </span>
                <span className="paragraphDistance1"><b>Sodium</b> &nbsp;
                    {props.currentFood? getNutrient("sodium"): getTotalForNutrient(details,"sodium")}
                    <span className="valuesOnRight">
                        {props.currentFood? calculateDVPercent("sodium"): getTotalDVPercent(details,"sodium")}%
                    </span>
                    <div className="thin-divider"></div>
                </span>
                <span className="paragraphDistance1"><b>Total Carbohydrate</b> &nbsp;
                    {props.currentFood? getNutrient("carbohydrate"): getTotalForNutrient(details,"carbohydrate")}
                    <span className="valuesOnRight">
                        {props.currentFood? calculateDVPercent("carbohydrate"): getTotalDVPercent(details,"carbohydrate")}%
                    </span>
                    <div className="thin-divider"></div>
                </span>
                <span className="paragraphDistance2">Dietary Fiber&nbsp;
                    {props.currentFood? getNutrient("fiber"): getTotalForNutrient(details,"fiber")}
                    <span className="valuesOnRight">
                        {props.currentFood? calculateDVPercent("fiber"): getTotalDVPercent(details,"fiber")}%
                    </span>
                    <div className="thin-divider"></div>
                </span>
                <span className="paragraphDistance2">Sugars&nbsp;
                    {props.currentFood? getNutrient("sugar"): getTotalForNutrient(details,"sugar")}
                    <div className="thin-divider"></div>
                </span>
                <span className="paragraphDistance1"><b>Protein</b> &nbsp;
                    {props.currentFood? getNutrient("protein"): getTotalForNutrient(details,"protein")}
                    <div className="thin-divider"></div>
                </span>
                <div className="bold-divider"></div>
                <span className="paragraphDistance1">Vitamin D &nbsp;
                    {props.currentFood? getNutrient("vitamin_d"): getTotalForNutrient(details,"vitamin_d")}
                    <span className="valuesOnRight">
                        {props.currentFood? calculateDVPercent("vitamin_d"): getTotalDVPercent(details,"vitamin_d")}%
                    </span>
                    <div className="thin-divider"></div>
                </span>
                <span className="paragraphDistance1">Calcium &nbsp;
                    {props.currentFood? getNutrient("calcium"): getTotalForNutrient(details,"calcium")}
                    <span className="valuesOnRight">
                        {props.currentFood? calculateDVPercent("calcium"): getTotalDVPercent(details,"calcium")}%
                    </span>
                    <div className="thin-divider"></div>
                </span>
                <span className="paragraphDistance1">Iron &nbsp;
                    {props.currentFood? getNutrient("iron"): getTotalForNutrient(details,"iron")}
                    <span className="valuesOnRight">
                        {props.currentFood? calculateDVPercent("iron"): getTotalDVPercent(details,"iron")}%
                    </span>
                    <div className="thin-divider"></div>
                </span>
                <span className="paragraphDistance1">Potassium &nbsp;
                    {props.currentFood? getNutrient("potassium"): getTotalForNutrient(details,"potassium")}
                    <span className="valuesOnRight">
                        {props.currentFood? calculateDVPercent("potassium"): getTotalDVPercent(details,"potassium")}%
                    </span>
                    <div className="thin-divider"></div>
                </span>
                <span className="paragraphDistance1">Vitamin A &nbsp;
                    {props.currentFood? getNutrient("vitamin_a"): getTotalForNutrient(details,"vitamin_a")}
                    <span className="valuesOnRight">
                        {props.currentFood? calculateDVPercent("vitamin_a"): getTotalDVPercent(details,"vitamin_a")}%
                    </span>
                    <div className="thin-divider"></div>
                </span>
                <span className="paragraphDistance1">Vitamin C &nbsp;
                    {props.currentFood? getNutrient("vitamin_c"): getTotalForNutrient(details,"vitamin_c")}
                    <span className="valuesOnRight">
                        {props.currentFood? calculateDVPercent("vitamin_c"): getTotalDVPercent(details,"vitamin_c")}%
                    </span>
                    <div className="thin-divider"></div>
                </span>
                <div className="regular-divider"></div>
                <span>The % Daily Values show how much a certain serving of food contributes to a daily diet. It is recommended to consume at least 2000 calories a day.</span>
            </div>
        </div>
    );

    //function that checks if a nutrient exists and returns correct nutrient for the chosen serving
    function getNutrient(nutrient){
        if(props.currentFood){
            let chosenServing = props.currentFood.food.servings.serving.find(obj => obj.serving_description === props.currentFood.chosen_serving);
            if(chosenServing[nutrient]){
                return chosenServing[nutrient] + units[nutrient];
            }
            return "-";
        }
        return "-";
    }

    // function to calculate the percentage of daily intake
    function calculateDVPercent(nutrient){
        //values of recommended daily intake, 
        //from https://www.myfooddata.com/articles/recommended-daily-intakes.php
        const dailyRecommended = {fat: 78, saturated_fat: 20, cholesterol: 300, sodium: 2300,
            carbohydrate: 275, fiber: 28, vitamin_d: 20, calcium: 1300, iron: 18, potassium: 4700,
            vitamin_a: 3000, vitamin_c: 90};
        if(props.currentFood){
            let chosenServing = props.currentFood.food.servings.serving.find(obj => obj.serving_description === props.currentFood.chosen_serving);
            let quantity = Number(chosenServing[nutrient]);
            if(quantity){
                return Math.round((quantity/dailyRecommended[nutrient])*100);
            }
            return 0;
        }
        return 0;
    }

    function getTotalDVPercent(foodObj, nutrient){
    
        let total = foodObj.meals.reduce((total, meal) => calculateTotalDVCB(total,meal, nutrient), 0);
    
        return Math.round(total);
    
      }
    
    function calculateTotalDVCB(total, ingredient, nutrient){
        const dailyRecommended = {fat: 78, saturated_fat: 20, cholesterol: 300, sodium: 2300,
            carbohydrate: 275, fiber: 28, vitamin_d: 20, calcium: 1300, iron: 18, potassium: 4700,
            vitamin_a: 3000, vitamin_c: 90};
        if(ingredient){
          let chosenServing = ingredient.food.servings.serving.find(obj => obj.serving_description === ingredient.chosen_serving);
          let quantity = Number(chosenServing[nutrient]);
          if(quantity){
            return total + (quantity/dailyRecommended[nutrient])*100*ingredient.amount;
          }
          else{
            return total + 0;
          }
        }
        return total + 0;
    }

    function removeCardACB(){
        props.onDisableNutrition();
    }


}