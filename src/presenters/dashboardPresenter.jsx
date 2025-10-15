import { observer } from "mobx-react-lite";
import { DashboardView } from "../views/dashboardView";
import "../styles.css";
import { getDates } from "../utilities";

const Dashboard = observer(function DashboardRender(props) {
  const dates = getDates();

  if (props.dailyIntake !== null) {
    console.log("in dash", props.dailyIntake);
  }

  //Must have otherwise it shows the first time logged in rendering in dashboardView for a split second
  if (!props.model.ready) {
    <div className="background-picture">
      <span className="loading-circle">
        <img src="https://brfenergi.se/iprog/loading.gif" />
      </span>
    </div>;
    return <div></div>;
  }

  // If user is logged in for the first time
  // Just reusing same css from welcome for convenience
  if (
    !props.model.name ||
    !props.model.age ||
    !props.model.height ||
    !props.model.weight
  ) {
    return (
      <div className="welcome-page">
        <div className="auth-buttons">
          <h1>
            Welcome to Fitness Planer! Please set your goals to use the
            dashboard.
          </h1>
          <button onClick={() => (window.location.hash = "#/goals")}>
            Take me to goals!
          </button>
        </div>
      </div>
    );
  }

  // Once user has set name, age, height, weight render the dashboard
  return (
    <DashboardView
      dailyIntake={props.model.dailyCalories}
      dailyProtein={props.model.dailyProtein}
      dailyCarbs={props.model.dailyCarbs}
      dailyFats={props.model.dailyFats}
      calories={props.model.currentCalories || 0}
      fats={Math.max(0, props.model.currentFats).toFixed(0)}
      carbs={Math.max(0, props.model.currentCarbs).toFixed(0)}
      protein={Math.max(0, props.model.currentProtein).toFixed(0)}
      name={props.model.name}
      onSearchFood={() => {
        //set the date to default Today
        props.model.setCurrentDate(dates[0]);
        window.location.hash = "#/search";
      }}
      onHistoryLog={() => {
        window.location.hash = "#/history";
      }}
      toGoals={() => {
        window.location.hash = "#/goals";
      }}
    ></DashboardView>
  );
});

export { Dashboard };
