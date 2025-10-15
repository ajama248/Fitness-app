import { observer } from "mobx-react-lite";
import React, { useState } from "react";
import { GoalsView } from "../views/goalsView";

const Goals = observer(function GoalsRender(props) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleSubmitACB(displayName, age, height, weight, gender, goal) {
    console.log("Handling form submission:", {
      displayName,
      age,
      height,
      weight,
      gender,
      goal
    });
    setLoading(true);

    try {
      props.model.setUserInformation(
        displayName,
        age,
        height,
        weight,
        gender,
        goal
      );
      /*console.log("Model updated with results:", {
          bmr: props.model.bmr,
          dailyCalories: props.model.dailyCalories,
          goal: props.model.goal,
          age: props.model.age
        });*/
      setResult({
        bmr: props.model.bmr,
        dailyCalories: props.model.dailyCalories,
        dailyProtein: props.model.dailyProtein,
        dailyFats: props.model.dailyFats,
        dailyCarbs: props.model.dailyCarbs
      });
    } catch (error) {
      console.error("Error calculating results:", error);
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  //Must have otherwise it shows the pre set values for a split second before showing the persisted ones
  if (!props.model.ready) {
    <div className="background-picture">
      <span className="loading-circle">
        <img src="https://brfenergi.se/iprog/loading.gif" />
      </span>
    </div>;
    return <div></div>; // keep to not show the default values
  }

  function handleNameChangeACB(name) {
    props.model.setUserName(name);
  }

  function handleAgeChangeACB(age) {
    console.log("before setting ", age);
    props.model.setUserAge(Number(age));
    console.log("after setting ", age);
  }

  function handleHeightChangeACB(height) {
    props.model.setUserHeight(Number(height));
  }

  function handleWeightChangeACB(weight) {
    props.model.setUserWeight(Number(weight));
  }

  function handleGenderChangeACB(gender) {
    props.model.setUserGender(gender);
  }

  function handleGoalChangeACB(goal) {
    props.model.setUserGoal(goal);
  }

  return (
    <GoalsView
      onNameChange={handleNameChangeACB}
      onAgeChange={handleAgeChangeACB}
      onHeightChange={handleHeightChangeACB}
      onWeightChange={handleWeightChangeACB}
      onGenderChange={handleGenderChangeACB}
      onGoalChange={handleGoalChangeACB}
      onSubmit={handleSubmitACB}
      result={result}
      loading={loading}
      displayName={props.model.name}
      age={props.model.age}
      height={props.model.height}
      weight={props.model.weight}
      gender={props.model.gender}
      goal={props.model.goal}
    />
  );
});

export { Goals };
