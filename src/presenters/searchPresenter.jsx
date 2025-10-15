import { observer } from "mobx-react-lite";
import { SearchFormView } from "../views/searchFormView";
import { SearchResultsView } from "../views/searchResultsView";
import { DetailView } from "../views/detailView";
import { useState } from "react";
import { NutritionCardView } from "../views/nutritionCardView";
import { FoodSidebarView } from "../views/foodSidebarView";
import { getTotalForNutrient } from "../utilities";


const Search = observer(function SearchRender(props) {
  const [addOpen, setAddFoodOpen] = useState(false);
  const [detailsOpen, setdetailsOpen] = useState(false);
  const [nutritionOpen, setnutritionOpen] = useState(false);

  //TODO: add in searchResultsView for conditional rendering

  const foodCategories = ["Breakfast", "Lunch", "Dinner", "Snack", "Drinks"];

  function searchTextChangeHandlerACB(updatedText) {
    props.model.setSearchQuery(updatedText);
  }

  function performSearchNowACB() {
    if(!props.model.searchParams.query){
    props.model.setSearchQuery("");
  }
    props.model.doSearch(props.model.searchParams);
  }
  function handleFoodClickACB(food) {
    if (!food) {
      console.log("food is missing!");
      return;
    }
    let defaultServing = food.servings.serving[0].serving_description;
    props.model.setCurrentFood({ food: food, chosen_serving: defaultServing });
    props.model.setCurrentServing(defaultServing);
    setdetailsOpen(true);
    setnutritionOpen(true);
  }

  function handleAddFoodClickACB(food) {
    if (!food) {
      console.log("food is missing!");
      return;
    }
    props.model.setCurrentFoodId(food.food_id);
    props.model.setCurrentFood(food);
    setAddFoodOpen(true);
    setdetailsOpen(false);
  }

  function handleAddFoodToListACB() {
    console.log("[in searchPresenter] after pressing save");
    let food = {
      date: props.model.currentDate,
      meals: [
        {
          food: props.model.currentFood,
          chosen_serving: props.model.currentServing,
          mealtype: props.model.currentMealType,
          amount: props.model.currentAmount
        }
      ]
    };
    props.model.addDailyIntake(food);
    props.model.addCaloriesAndMacros(food);
    setAddFoodOpen(false);

    //add a health entry or update if exists
    const details = props.model.foods.find(obj => obj.date === props.model.currentDate);
    let totalCalories = getTotalForNutrient(details, "calories");
    props.model.setCurrentWeight(props.model.weight);
    let health = {
      date: props.model.currentDate, 
      calories: totalCalories, 
      weight: props.model.currentWeight
    };
    props.model.addHealthEntry(health);
  }

  function handleCancelButton() {
    setAddFoodOpen(false);
  }

  function setDateACB(date) {
    if (!date) {
      console.log("date is missing");
      return;
    }
    props.model.setCurrentDate(date);
  }

  function setServingACB(serving) {
    if (!serving) {
      console.log("serving is missing");
      return;
    }
    props.model.setCurrentServing(serving);
  }

  function setMealTypeACB(mealtype) {
    if (!mealtype) {
      console.log("meal type is missing");
      return;
    }
    props.model.setCurrentMealType(mealtype);
  }

  function setAmountACB(amount) {
    if (!amount) {
      props.model.setCurrentAmount(0);
      return;
    }
    props.model.setCurrentAmount(amount);
  }
  function detailsServingsACB(serving) {
    props.model.setCurrentServing(serving);
    props.model.setCurrentFood({
      food: props.model.currentFood.food,
      chosen_serving: serving
    });
  }

  function diableNutritionCardACB() {
    setnutritionOpen(false);
  }
  function diableDetailsACB() {
    setdetailsOpen(false);
  }

  function displayCurrentFood() {
    if (detailsOpen) {
      return (
        <div className="res-details-container">
          <DetailView
            currentFood={props.model.currentFood}
            onServingsDetailsUpdate={detailsServingsACB}
            currentServing={props.model.currentServing}
            onDetailsClose={diableDetailsACB}
          />
          {nutritionOpen?
            <NutritionCardView 
              nutritioncss={"nutritionCard1"}
              foods={props.model.foods}
              currentDate={props.model.currentDate}
              currentFood={props.model.currentFood}
              currentServing = {props.model.currentServing}
              onDisableNutrition={diableNutritionCardACB}/>
          :""}
        </div>
      );
    }
  }

  function DisplaySearchResults() {
    const { promise, data, error } = props.model.searchResultsPromiseState;

    if (!promise && !data) {
      return ""; //retrunera så länge en tom string om det inte finns någon data ("no data" delen ).
    }
    if (promise && !data && !error) {
      return (
        <img src="https://brfenergi.se/iprog/loading.gif" alt="Loading..." />
      );
    }
    if (error) {
      console.log(" we get Error on : ", error.message);

      return `The error we get is: ${error.message}`;
    }

    if (data) {
      //console.log("Data received:", data);
      const resultsArray = Array.isArray(data) ? data : [data];
      // console.log("Data received efter :", resultsArray);
      return (
        <SearchResultsView
          searchResults={resultsArray}
          onClickFood={handleFoodClickACB}
          currentFood={props.model.currentFood}
          addOpen={addOpen}
          onOpenAddFoodForm={handleAddFoodClickACB}
          onCloseAddFood={() => setAddFoodOpen(false)}
          onDefaultServing={setServingACB}
          onDefaultDate={setDateACB}
          currentServing={props.model.currentServing}
          currentDate={props.model.currentDate}
          onAddFoodToList={handleAddFoodToListACB}
          onDateUpdate={setDateACB}
          onServingsUpdate={setServingACB}
          currentMealType={props.model.currentMealType}
          currentAmount={props.model.currentAmount}
          onAmountUpdate={setAmountACB}
          onMealTypeUpdate={setMealTypeACB}
          onDefaultAmount={setAmountACB}
          onDefaultMealType={setMealTypeACB}
          onCancelClick={handleCancelButton}
        />
      );
    }
    return "unexecption state please try agian";
  }

  function updateFoodRemoval(meal) {
    props.model.removeCaloriesAndMacros(meal);
    props.model.removeDailyIntake(meal);
    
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

  return (
    <div>
      <SearchFormView
        foodTypeOptions={foodCategories}
        onTextChange={searchTextChangeHandlerACB}
        onFoodChange={performSearchNowACB}
      />
      <div className="row">
        <div>
          <FoodSidebarView
            onSidebarDateUpdate={setDateACB}
            foods={props.model.foods}
            currentDate={props.model.currentDate}
            onshowDetails={handleFoodClickACB}
            onfoodRemoveSidebar={updateFoodRemoval}
          />
        </div>
        <div className="col">{DisplaySearchResults()}</div>
        <div className="col">{displayCurrentFood()}</div>
      </div>
    </div>
  );
});

export { Search };
