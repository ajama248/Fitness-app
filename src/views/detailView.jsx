

export function DetailView(props) {
  let filteredServings = props.currentFood.food.servings.serving;
  filteredServings = filteredServings.filter(removeDuplicate);

  function removeDuplicate(serving, index, arr){
    let indx2 = arr.findIndex(res=> (res.serving_description === serving.serving_description));
    return index === indx2;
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

  function chooseServingACB(evt) {
    if (evt.target.value != "") {
      props.onServingsDetailsUpdate(evt.target.value);
    }
  }

  function closeDetailsWindowACB() {
    props.onDetailsClose();
  }

  return (
    <div>
      <button className="detailsRemoveButton" onClick={closeDetailsWindowACB}>
        X
      </button>

      <div>
        <h2>{props.currentFood.food.food_name}</h2>
        <div>
          {props.currentFood.food.food_images ? (
            <img
              className="img-detail"
              src={props.currentFood.food.food_images.food_image[1].image_url}
            />
          ) : (
            ""
          )}
        </div>
        <p>
          Serving Size:
          <select
            name="Serving"
            id="serving"
            onChange={(event) => chooseServingACB(event)}
          >
            <option value="">Select a serving</option>
            {filteredServings.map(selectPortion)}
          </select>
        </p>
      </div>
    </div>
  );
}
