import { observer } from "mobx-react-lite";
import { useState } from "react";
import { HistoryAchievementsView } from "../views/historyAchievementsView";


const History = observer(function HistoryRender(props) {

  const [editOpen, setEditOpen] = useState(false);

  function getDataACB(res){
     //model.addDailyIntake({date: "2024-11-03", food: res})
     props.model.setCurrentDate(res);
   }

  function handleEditWeight(health){
    props.model.setCurrentHealth(health);
    setEditOpen(true);
  }

  function updateCurrentwWeight(weight){
    props.model.setCurrentWeight(weight);
  }

  function saveNewWeightInHealth(){
    props.model.addHealthEntry({date: props.model.currentHealth.date, calories: props.model.currentHealth.calories, weight: props.model.currentWeight});
    setEditOpen(false);

  }
  

  return (
    <HistoryAchievementsView
      onDateChange={getDataACB}
      health={props.model.health}
      foods={props.model.foods}
      editOpen={editOpen}
      onEditWeight={handleEditWeight}
      currentWeight={props.model.currentWeight}
      onCloseEdit={() => setEditOpen(false)}
      onWeightUpdate = {updateCurrentwWeight}
      onSaveWeight = {saveNewWeightInHealth}
    
    >
      <h1>Test history </h1>
    </HistoryAchievementsView>
  );
});

export { History };
