import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import ProgressBar from "@ramonak/react-progress-bar";

export function DashboardView(props) {
  const kcalProgress = (props.calories / props.dailyIntake) * 100;
  const remainingCalories = props.dailyIntake - props.calories;

  return (
    <div>
      <div className={"progress-circle"}>
        <CircularProgressbar
          styles={{
            // Basic given styling from the creator page of the bar: https://www.npmjs.com/package/react-circular-progressbar
            path: {
              stroke: "rgb(238, 180, 125)"
            },
            trail: {
              // Trail color
              stroke: "#d6d6d6"
            }
          }}
          value={kcalProgress}
          text={remainingCalories.toFixed(0) < 0 ? "Done!" : remainingCalories}
        />
      </div>
      <div className="progress-bar-protein">
        <h3>Proteins</h3>
        <ProgressBar
          completed={`${props.protein}`}
          maxCompleted={props.dailyProtein}
          customLabel=" "
          //completedClassName="progress-bar-protein-color"
        />
        <h3>
          {Math.max(0, props.protein)}/ {props.dailyProtein}g
        </h3>
      </div>
      <div className="progress-bar-carb">
        <h3>Carbs</h3>
        <ProgressBar
          completed={`${props.carbs}`}
          maxCompleted={props.dailyCarbs}
          customLabel=" "
          //completedClassName="progress-bar-carb-color"
        />
        <h3>
          {Math.max(0, props.carbs)}/ {props.dailyCarbs}g
        </h3>
      </div>
      <div className="progress-bar-fat">
        <h3>Fats</h3>
        <ProgressBar
          completed={props.fats}
          maxCompleted={`${props.dailyFats}`}
          customLabel=" "
          //completedClassName="progress-bar-fat-color"
        />
        <h3>
          {Math.max(0, props.fats)} / {props.dailyFats}g
        </h3>
      </div>

      <span className="dashboard-title">
        <h1>Welcome {props.name}!</h1>
      </span>
      <div className="dashboard-buttons">
        <button onClick={props.onSearchFood}>Add food</button>
        <button onClick={props.onHistoryLog}>Food log</button>
      </div>
    </div>
  );
}
