import { observer } from "mobx-react-lite";
import { HistoryFoodView } from "../views/historyFoodView";
import { NutritionCardView } from "../views/nutritionCardView";
import "/src/styles.css";
import { useState } from "react";
import { getTotalForNutrient } from "../utilities";



const HistoryFood = observer(function HistoryFoodRender(props) {

  const [nutritionOpen, setnutritionOpen] = useState(false);

  function renderNutritionCardACB(ingredient){
    setnutritionOpen(true);
    props.model.setCurrentFood(ingredient);
  }
  function diableNutritionCardACB(){
    setnutritionOpen(false);
  }
  function updateFoodRemoval(ingredient){
    props.model.removeDailyIntake(ingredient);

    //update helth aswell
    const details = props.model.foods.find(obj => obj.date === props.model.currentDate);
    let totalCalories = getTotalForNutrient(details, "calories");
    let health = {
      date: props.model.currentDate, 
      calories: totalCalories, 
      weight: props.model.currentWeight
    };
    props.model.addHealthEntry(health);
  }

  function renderTotalNutritionCardACB(){
    setnutritionOpen(true);
    props.model.setCurrentFood(null);
  }

  if(props.model.ready){
    console.log(props.model);
    if(!nutritionOpen){

      return (
        <HistoryFoodView onTotalNutrition={renderTotalNutritionCardACB} onfoodRemove={updateFoodRemoval} onviewDetails={renderNutritionCardACB} currentDate = {props.model.currentDate} foods = {props.model.foods}>
          <h1>Test Food history </h1>
        </HistoryFoodView>
      );

    }
    else
    {
      return (
        <div className="row">
          <HistoryFoodView onTotalNutrition={renderTotalNutritionCardACB} onfoodRemove={updateFoodRemoval} onviewDetails={renderNutritionCardACB} currentDate = {props.model.currentDate} foods = {props.model.foods}>
            <h1>Test Food history </h1>
          </HistoryFoodView>
          <NutritionCardView nutritioncss={"nutritionCard2"} foods={props.model.foods} currentDate = {props.model.currentDate} currentFood={props.model.currentFood} onDisableNutrition={diableNutritionCardACB}></NutritionCardView>
        </div>
      );

    }
  }
});


export { HistoryFood };