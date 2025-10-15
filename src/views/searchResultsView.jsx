import Modal from "react-modal";
import { getDates } from "../utilities";

export function SearchResultsView(props) {
  const foodCategories = ["Breakfast", "Lunch", "Dinner", "Snacks"];
  const dates = getDates();

  //rendering food items.
  function rendersFoodItemsACB(food) {
    //controlling if parsed och ingredienst exsist

    //remove duplicate servings thath occurs
  function removeDuplicate(serving, index, arr){
    let indx2 = arr.findIndex(res=> (res.serving_description === serving.serving_description));
    return index === indx2;
  }

    return (
      <div key={food.food_id}>
        <div
          className="pointer-search"
          onClick={() => handleFoodClickACB(food)}
        >
          <div>
            <button
              className="res-addButton"
              onClick={(event) => openAddFoodForm(event)}
            >
              ADD FOOD
            </button>
          </div>

          <p>{food.food_name} </p>
          <span className="res-description">{buildDescriptionCB(food)}</span>
          <div className="res-divider"></div>
        </div>
        <div>
          {props.currentFood && props.addOpen ? (
            <Modal
              isOpen={props.addOpen}
              onRequestClose={props.onCloseAddFood}
              overlayClassName={"modal-overlay-add"}
              className={"modal-content-add"}
            >
              <p>
                Date:
                <select
                  name="Date"
                  id="date"
                  onChange={(event) => chooseDateACB(event)}
                >
                  {dates.map(selectDate)}
                </select>
              </p>
              <p>Meal: {props.currentFood.food_name}</p>
              <p>
                Serving Size:
                <select
                  name="Serving"
                  id="serving"
                  onChange={(event) => chooseServingACB(event)}
                >
                  {props.currentFood.servings.serving.filter(removeDuplicate).map(selectPortion)}
                </select>
              </p>
              <p>
                Meal Type:
                <select
                  name="MealType"
                  id="mealtype"
                  onChange={(event) => chooseMealTypeACB(event)}
                >
                  {foodCategories.map(selectMealtype)}
                </select>
              </p>
              <p>
                Amount:
                <input
                  type="number"
                  name="Amount"
                  id="amount"
                  
                  onChange={(event) => chooseAmountACB(event)}
                />
              </p>
              {props.currentAmount<=0? <span className="res-error-message">Amount has to be bigger than 0</span>: ""}
              <span className="add-SaveAndCancel">
                <button disabled={(checkCorrectValue(props.currentAmount))} onClick={addFoodToListACB}>Save</button>
                <button onClick={props.onCancelClick}>Cancel</button>
              </span>
            </Modal>
          ) : (
            ""
          )}
        </div>
      </div>
    );

    function checkCorrectValue(amount){
      if( !amount || Number(amount) <= 0){
        return true;
      }
      return false;
    }
    //handling with clicking foodbox.
    function handleFoodClickACB(food) {
      props.onClickFood(food);
    }

    function chooseServingACB(evt) {
      props.onServingsUpdate(evt.target.value);
    }

    function chooseDateACB(evt) {
      props.onDateUpdate(evt.target.value);
    }

    function chooseMealTypeACB(evt) {
      props.onMealTypeUpdate(evt.target.value);
    }

    function chooseAmountACB(evt) {
      props.onAmountUpdate(Number(evt.target.value));
    }

    function openAddFoodForm(evt) {
      evt.stopPropagation();
      props.onOpenAddFoodForm(food);
      props.onDefaultDate(dates[0]);
      props.onDefaultServing(food.servings.serving[0].serving_description);
      props.onDefaultMealType(foodCategories[0]);
      //props.onDefaultAmount(0);
    }

    function addFoodToListACB() {
      props.onAddFoodToList();
    }

    function buildDescriptionCB(food) {
      let description = "";
      description =
        "per " +
        food.servings.serving[0].serving_description +
        " - " +
        "Calories: " +
        food.servings.serving[0].calories +
        "kcal" +
        " | Fat: " +
        food.servings.serving[0].fat +
        "g" +
        " | Carbs: " +
        food.servings.serving[0].carbohydrate +
        "g" +
        " | Protein: " +
        food.servings.serving[0].protein +
        "g";
      return description;
    }

    function selectPortion(serving) {
      return (
        <option
          value={serving.serving_description}
          key={serving.serving_description}
        >
          {serving.serving_description}
        </option>
      );
    }

    function selectDate(date) {
      return (
        <option value={date} key={date}>
          {date}
        </option>
      );
    }
    function selectMealtype(mealtype) {
      return (
        <option value={mealtype} key={mealtype}>
          {mealtype}
        </option>
      );
    }
  }

  return (
    <div className="res-container">
      {props.searchResults[0].foods_search.results
        ? props.searchResults[0].foods_search.results.food.map(
            rendersFoodItemsACB
          )
        : "No Search Results has been found"}
    </div>
  );
}
