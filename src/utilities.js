export function getDates(){

    function format_date(date){
        let day = date.getDate().toString();
        //month index to real value
        let month = (date.getMonth() + 1).toString();
        let year = date.getFullYear().toString();

        if(month.length === 1){
            "0".concat(month);
        }
        if(day.length === 1){
            "0".concat(day);
        }
        let str = year + "-" + month + "-" + day;
        return str;

    }
    const today = new Date();
    const today_format = format_date(today); 

    const tommorrow = new Date();
    tommorrow.setDate(today.getDate() + 1);
    const tommorrow_format = format_date(tommorrow);

    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    const yesterday_format = format_date(yesterday);

    
    return [today_format,tommorrow_format,yesterday_format];
    
}

const units = {
    calories: "kcal", carbohydrate: "g", protein: "g", fat: "g", saturated_fat: "g", polyunsaturated_fat:"g",
    monounsaturated_fat: "g", cholesterol: "mg", sodium: "mg", potassium: "mg", fiber: "g", sugar: "g",
    vitamin_d: "µg", vitamin_a: "µg", vitamin_c: "mg", calcium: "mg", iron: "mg"
  };

export function getTotalForNutrient(foodObj, nutrient){

    let total = foodObj.meals.reduce((total, meal) => calculateTotalCB(total,meal, nutrient), 0);

    return (Math.round(total*1000)/1000).toString() + units[nutrient];

  }

function calculateTotalCB(total, ingredient, nutrient){
    if(ingredient){
      let chosenServing = ingredient.food.servings.serving.find(obj => obj.serving_description === ingredient.chosen_serving);
      if(chosenServing[nutrient]){
        return total + Number(chosenServing[nutrient])*ingredient.amount;
      }
      else{
        return total + 0;
      }
    }
    return total + 0;
  }
