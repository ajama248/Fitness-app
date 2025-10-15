import "/src/styles.css";
import { getDates } from "../utilities";

export function FoodSidebarView(props){
    const dates = getDates();
    let details = props.foods.find(obj => obj.date === props.currentDate);
    let breakfast = null;
    let lunch = null;
    let dinner = null;
    let snacks = null;

    if(details){
        breakfast = details.meals.filter(meal => meal.mealtype === "Breakfast");
        lunch = details.meals.filter(meal => meal.mealtype === "Lunch");
        dinner = details.meals.filter(meal => meal.mealtype === "Dinner");
        snacks = details.meals.filter(meal => meal.mealtype === "Snacks");
    }

    function selectDate(date){
        return (
          <option value={date} key={date}>{date}</option>
        );
    }
    function chooseDateACB(evt){
        props.onSidebarDateUpdate(evt.target.value);
    }

    function closeSidebar(){
        return (window.onload= function (){
            if(document.getElementById('container').style.width !== '0px'){
                document.getElementById('container').style.width = '0px';
                document.getElementById('container').style.border = 'none';

            }
            else{
                document.getElementById('container').style.width = '330px';
                document.getElementById('container').style.border = 'solid';
            }
        });
    }

    function renderFoodsAdded(meal){
        function showDetailsACB(){
            props.onshowDetails(meal.food)
        }
        function removeFoodSidebarACB(){
            props.onfoodRemoveSidebar({date: props.currentDate, food: meal});
        }
        let unique_id = meal.food.food_id + meal.chosen_serving + meal.mealtype;
        return (
        <tr key={unique_id}>
            <td><button className="link-button" onClick={showDetailsACB}> {meal.food.food_name} </button></td>
            <td>{meal.chosen_serving}</td>
            <td>{meal.amount}</td>
            <td><button onClick={removeFoodSidebarACB}>X</button></td>

        </tr>
        );
    }

    return(
        <div>
            <button onClick={closeSidebar()}>☰ View Added Foods</button>

            <div id="container" className="sidebar-container">
            Food Added:
                <div>
                    <p>Date: 
                        <select name="Date" id="date" onChange={(event) => chooseDateACB(event)}>
                        {dates.map(selectDate)}
                        </select>
                    </p>
                </div>
                <table className="log">
                    <thead>
                            <tr>
                                <th>Food</th>
                                <th>Serving</th>
                                <th>Amount</th>
                                <th></th>
                            </tr>
                    </thead>

                    <tbody>
                        <tr>
                            <td className="mealtype">Breakfast</td>
                            <td className="mealtype"></td>
                            <td className="mealtype"></td>
                            <td className="mealtype"></td>
                        </tr>
                        {breakfast? breakfast.map(renderFoodsAdded): <tr><td>No breakfast has been added yet</td></tr>}
                    </tbody>
                    <tbody>
                        <tr>
                            <td className="mealtype">Lunch</td>
                            <td className="mealtype"></td>
                            <td className="mealtype"></td>
                            <td className="mealtype"></td>
                        </tr>
                        {lunch? lunch.map(renderFoodsAdded): <tr><td>No lunch has been added yet</td></tr>}
                    </tbody>
                    <tbody>
                        <tr>
                            <td className="mealtype">Dinner</td>
                            <td className="mealtype"></td>
                            <td className="mealtype"></td>
                            <td className="mealtype"></td>
                        </tr>
                        {dinner? dinner.map(renderFoodsAdded): <tr><td>No dinner has been added yet</td></tr>}
                    </tbody>
                    <tbody>
                        <tr>
                            <td className="mealtype">Snacks</td>
                            <td className="mealtype"></td>
                            <td className="mealtype"></td>
                            <td className="mealtype"></td>
                        </tr>
                        {snacks? snacks.map(renderFoodsAdded): <tr><td>No snacks has been added yet</td></tr>}
                    </tbody>

                </table>

            </div>
        </div>
        
    );
}