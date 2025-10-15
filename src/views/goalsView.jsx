import React, { useState } from "react";
import { useEffect } from "react";

function GoalsView(props) {
  const [age, setAge] = useState(0);
  const [height, setHeight] = useState(0);
  const [weight, setWeight] = useState(0);
  const [gender, setGender] = useState("male");
  const [goal, setGoal] = useState("lose");
  const [displayName, setDisplayName] = useState("");

  //Must have to notice changes from persistence and re render, otherwise user must go to dashboard then back
  useEffect(() => {
    setAge(props.age || 0);
    setHeight(props.height || 0);
    setWeight(props.weight || 0);
    setGender(props.gender || "male");
    setGoal(props.goal || "lose");
    setDisplayName(props.displayName || "");
  }, [
    props.age,
    props.height,
    props.weight,
    props.gender,
    props.goal,
    props.displayName
  ]);

  function handleFormSubmitACB() {
    //console.log("Form submitted with values:", { age, height, weight, gender });
    if (age < 12) {
      alert("You can not diet if you are less than 12 years old!");
    } else if (age > 140) {
      alert("Are you really that old? I don't think you should diet...");
    }

    if (!displayName) {
      alert("Please provide a display name.");
      return;
    }

    if (height <= 100 || height >= 300 || weight <= 20) {
      alert("Please enter valid values for height and weight!");
      return;
    }

    props.onSubmit(
      displayName,
      Number(age),
      Number(height),
      Number(weight),
      gender,
      goal
    );
  }

  function handleNameChangeACB(event) {
    setDisplayName(event.target.value);
    props.onNameChange(event.target.value);
  }

  function handleAgeChangeACB(event) {
    setAge(event.target.value);
    props.onAgeChange(event.target.value);
  }

  function handleHeightChangeACB(event) {
    setHeight(event.target.value);
    props.onHeightChange(event.target.value);
  }

  function handleWeightChangeACB(event) {
    setWeight(event.target.value);
    props.onWeightChange(event.target.value);
  }

  function handleGenderChangeACB(event) {
    setGender(event.target.value);
    props.onGenderChange(event.target.value);
  }

  function handleGoalChangeACB(event) {
    setGender(event.target.value);
    props.onGoalChange(event.target.value);
  }

  return (
    <div>
      <h1 style={{ textAlign: "center", marginBottom: "10px" }}>
        Set Your Goals
      </h1>
      <div
        className="scrollable"
        style={{
          fontFamily: "Arial, sans-serif",
          maxWidth: "600px",
          margin: "0 auto",
          display: "flex"
        }}
      >
        <form
          onSubmit={handleFormSubmitACB}
          style={{ display: "flex", flexDirection: "column", gap: "10px" }}
        >
          <label>
            Name:
            <input
              type="text"
              value={displayName}
              onChange={handleNameChangeACB}
              min="0"
              style={{ width: "100%", padding: "8px", margin: "5px 0" }}
            />
          </label>
          <label>
            Age:
            <input
              type="number"
              value={age}
              onChange={handleAgeChangeACB}
              min="0"
              style={{ width: "100%", padding: "8px", margin: "5px 0" }}
            />
          </label>
          <label>
            Height (cm):
            <input
              type="number"
              value={height}
              onChange={handleHeightChangeACB}
              min="0"
              style={{ width: "100%", padding: "8px", margin: "5px 0" }}
            />
          </label>
          <label>
            Weight (kg):
            <input
              type="number"
              value={weight}
              onChange={handleWeightChangeACB}
              min="0"
              style={{ width: "100%", padding: "8px", margin: "5px 0" }}
            />
          </label>
          <label>
            Gender:
            <select
              type="text"
              value={gender}
              onChange={handleGenderChangeACB}
              style={{ width: "100%", padding: "8px", margin: "5px 0" }}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </label>
          <label>
            Goal:
            <select
              value={goal}
              onChange={handleGoalChangeACB}
              style={{ width: "100%", padding: "8px", margin: "5px 0" }}
            >
              <option value="gain">Gain</option>
              <option value="lose">Lose</option>
              <option value="maintain">Maintain </option>
            </select>
          </label>
          <button
            type="submit"
            disabled={props.loading}
            style={{
              padding: "10px",
              backgroundColor: "#007BFF",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            {props.loading ? "Calculating..." : "Calculate to see preview"}
          </button>
        </form>

        {/* Results */}
        <div className="col">
          {!props.loading &&
            props.result &&
            props.result.bmr != null &&
            props.result.dailyCalories != null &&
            props.result.dailyProtein != null &&
            props.result.dailyFats != null &&
            props.result.dailyCarbs != null && (
              <div
                style={{
                  marginTop: "20px",
                  marginLeft: "50px",
                  padding: "15px",
                  border: "1px solid #ccc",
                  borderRadius: "5px",
                  backgroundColor: "#f9f9f9"
                }}
              >
                <h2 style={{ textAlign: "center" }}>Results:</h2>
                <p>
                  <strong>BMR:</strong> {props.result.bmr.toFixed(2)} kcal/day
                </p>
                <p>
                  <strong>Calories:</strong>{" "}
                  {props.result.dailyCalories.toFixed(0)} kcal/day
                </p>
                <p>
                  <strong>Macros: </strong>
                  {props.result.dailyProtein.toFixed(0)} g protein / day,{" "}
                  {props.result.dailyCarbs.toFixed(0)} g carbs / day,{" "}
                  {props.result.dailyFats.toFixed(0)} g fats / day
                </p>
              </div>
            )}

          {!props.loading &&
            props.result &&
            props.result.bmr === null &&
            !displayName && (
              <p
                style={{ color: "red", textAlign: "center", marginTop: "20px" }}
              >
                Please enter valid information to calculate your BMR and calorie
                intake.
              </p>
            )}
        </div>
      </div>
    </div>
  );
}

export { GoalsView };
