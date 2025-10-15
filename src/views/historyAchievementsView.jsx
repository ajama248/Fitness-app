import "/src/styles.css";
import Modal from "react-modal";


export function HistoryAchievementsView(props){
    return (
        <div className="history-container">
          <h1>Logged Achievements</h1>
          <table className="log">
            <thead>
                <tr>
                  <th>Date</th>
                  <th>calories</th>
                  <th>Weight</th>
                  <th></th>
                  <th></th>
                </tr>
    
            </thead>
            <tbody>
              {props.health? props.health.map(viewLogsCB): <div>No health entries has been added</div>}
            </tbody>
          </table>

          <div>
            <Modal
              isOpen={props.editOpen}
              onRequestClose={props.onCloseEdit}
              overlayClassName={"modal-overlay-add"}
              className={"modal-content-add"}
            >
                Weight:
                <input
                  type="number"
                  name="Amount"
                  id="amount"
                  onChange={(event) => chooseWeightACB(event)}
                  />
                  {props.currentWeight<=20? <p className="res-error-message">Weight has to be bigger than 20</p>: ""}


                  <p>
                    <button disabled={checkCorrectValue(props.currentWeight)} onClick={setWeightACB}>Save</button>
                    <button onClick={closeEdit}>Cancel</button>
                  </p>

            </Modal>
          </div>
    
        </div>
      );

      function checkCorrectValue(weight){
        if(weight <= 20){
          return true;
        }
        return false;
      }

      function chooseWeightACB(evt) {
        props.onWeightUpdate(evt.target.value);
      }

      function setWeightACB() {
        props.onSaveWeight();
      }

      function closeEdit(){
        props.onCloseEdit();
      }

      function viewLogsCB(data){
        return (
        <tr key = {data.date}>
            <td>{data.date}</td>
            <td>{data.calories}</td>
            <td>{data.weight}Kg</td>
            <td><button onClick={editWeightACB}>Edit</button></td>
            <td><a href="#/historyFood" onClick={FoodAtSpecificDate}> Details </a></td>
        </tr>
        );

        function editWeightACB(){
          props.onEditWeight(data);
        }

        function FoodAtSpecificDate(){
          props.onDateChange(data.date);

        }
    }
}
