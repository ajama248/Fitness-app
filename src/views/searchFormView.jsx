export function SearchFormView(props) {
  function clickBackToMainCB() {
    window.location.hash = "#/dashboard";
  }
  function handleQueryChangeACB(event) {
    props.onTextChange(event.target.value);
  }

  function handleSearchClickACB() {
    props.onFoodChange();
  }

  // to be able to use enter for easier searching
  function handleKeyPressACB(event) {
    if (event.key === "Enter") {
      handleSearchClickACB();
    }
  }

  return (
    <div>
      <div className="backt-to-search button ">
        <button onClick={clickBackToMainCB}>Back to main</button>
      </div>

      <div className="search-container">
        <div className="search-bar">
          <input
            className="search-field"
            onKeyDown={handleKeyPressACB}
            type="text"
            placeholder="Enter your food"
            onChange={handleQueryChangeACB}
          />
        </div>
        <div className="filter-bar">
          <img
            className="search-button"
            onClick={handleSearchClickACB}
            src="https://cdn-icons-png.flaticon.com/512/622/622669.png"
            alt="Search"
          ></img>
        </div>
      </div>
    </div>
  );
}
