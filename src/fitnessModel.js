/* 
   Model knows nothing about graphics and interaction.
*/

import { observable } from "mobx";
import resolvePromise from "./resolvePromise";
import { searchFood } from "./api/apiFatSecret";

const model = {
  age: 18,
  height: 170,
  weight: 70,
  gender: null,
  goal: "maintain", // "lose", "maintain", or "gain"
  bmr: null,
  uid: null,
  name: null,
  userAge: 0,
  userProfileImageURL: null,
  foods: [],
  ready: null,
  currentFoodId: null,
  foodList: [],
  currentFoodId: null,
  currentFoodPromiseState: {},
  health: [],
  healthList: [],
  currentWeight: null,
  // how much user has eaten
  currentCalories: null,
  currentFats: null,
  currentProtein: null,
  currentCarbs: null,
  // how much user has to eat
  dailyCalories: null,
  dailyProtein: null,
  dailyFats: null,
  dailyCarbs: null,
  currentDate: null,
  nutrition: false,
  currentFood: null,
  currentServing: null,
  currentMealType: null,
  currentAmount: null,
  currentHealth: null,

  setCurrentFoodId(foodId) {
    // check if foodId is false or is the same as currentFoodId to avoid unnecessary API calls
    if (!foodId || foodId === this.currentFoodId) {
      return;
    }

    // set currentFoodId to the new FoodId
    this.currentFoodId = foodId;
  },

  setCurrentWeight(weight) {
    this.currentWeight = weight;
  },
  setCurrentCalories(calories) {
    this.currentCalories = this.currentCalories + calories;
  },
  setCurrentFats(fats) {
    this.currentFats = this.currentFats + fats;
  },
  setCurrentProtein(protein) {
    this.currentProtein = this.currentProtein + protein;
  },
  setCurrentCarbs(carbs) {
    this.currentCarbs = this.currentCarbs + carbs;
  },
  setCurrentDate(date) {
    this.currentDate = date;
  },
  setFoods(foodsobj) {
    this.foods = foodsobj;
  },
  //users information for profile.
  setUserProfileImage(imageURL) {
    this.userProfileImageURL = imageURL;
  },
  setUserName(name) {
    this.name = name;
  },
  setUserGender(gender) {
    this.gender = gender;
  },
  setUserAge(age) {
    //console.log("before setting ", age);
    this.age = age;
    //console.log("after setting ", age);
  },
  setUserWeight(weight) {
    this.weight = weight;
  },
  setUserHeight(height) {
    this.height = height;
  },
  setUserGoal(goal) {
    this.goal = goal;
  },
  setHealth(healthobj) {
    this.foods = healthobj;
  },
  setCurrentFood(ingredient) {
    this.currentFood = ingredient;
  },
  setCurrentServing(serving) {
    this.currentServing = serving;
  },
  setCurrentMealType(mealtype) {
    this.currentMealType = mealtype;
  },
  setCurrentAmount(amount) {
    this.currentAmount = amount;
  },
  setCurrentHealth(health) {
    this.currentHealth = health;
  },

  searchParams: observable.object({}),
  searchResultsPromiseState: {},

  //food word: chicken breast 100g , 1 banana...
  setSearchQuery(query) {
    this.searchParams.query = query;
  },

  doSearch(params) {
    const searchPromise = searchFood(params);
    resolvePromise(searchPromise, this.searchResultsPromiseState);
  },
  //structure of foods is [{date: currentDate, meals: foodData, chosen_serving: serving, amount: amount}]
  addDailyIntake(food) {
    //check if a foods at a certain day exists
    let extract = this.foods.find((obj) => obj.date === food.date);
    //add food to existing object
    if (extract) {
      let foodexists = extract.meals.find(
        (meal) =>
          meal.food.food_id === food.meals[0].food.food_id &&
          meal.mealtype === food.meals[0].mealtype &&
          meal.chosen_serving === food.meals[0].chosen_serving
      );

      if (foodexists) {
        foodexists.amount += food.meals[0].amount;
        return;
      }

      food.meals.map((res) => (extract.meals = [...extract.meals, res]));
    } else {
      //add new object to foods

      this.foods = [...this.foods, food];
    }

    this.foodList = [...this.foodList, food];
  },
  removeDailyIntake(foodToRemove) {
    //find food at the correct date
    function findCorrectFood(food) {
      if (food.food.food_id !== foodToRemove.food.food.food_id) {
        return true;
      }
      if (food.mealtype !== foodToRemove.food.mealtype) {
        return true;
      }
      if (food.chosen_serving !== foodToRemove.food.chosen_serving) {
        return true;
      }
      return false;
    }

    function filterOutFood(foodDay) {
      if (foodDay.date === foodToRemove.date) {
        return { ...foodDay, meals: foodDay.meals.filter(findCorrectFood) };
      }
      return foodDay;
    }
    //remove food at a correct date
    this.foods = this.foods.map(filterOutFood);
  },

  addCaloriesAndMacros(food) {
    const firstMeal = food.meals[0];

    if (!firstMeal || !firstMeal.food || !firstMeal.food.servings) {
      console.log(" nothing here.");
      return;
    }
    const serving = firstMeal.food.servings.serving[0];
    console.log("amount is ", firstMeal.amount);

    this.setCurrentCalories(serving.calories * firstMeal.amount);
    this.setCurrentProtein(serving.protein * firstMeal.amount);
    this.setCurrentFats(serving.fat * firstMeal.amount);
    this.setCurrentCarbs(serving.carbohydrate * firstMeal.amount);
  },

  removeCaloriesAndMacros(meal) {
    const amount = meal.food.amount;
    console.log("in remove fitness", amount);
    // Get the serving details
    const serving = meal.food.food.servings.serving[0];

    this.setCurrentCalories(-serving.calories * (amount || 1));
    this.setCurrentCarbs(-serving.carbohydrate * (amount || 1));
    this.setCurrentProtein(-serving.protein * (amount || 1));
    this.setCurrentFats(-serving.fat * (amount || 1));
  },

  //[{date: date, calories: total_calories_today, weight: currentweight}]
  addHealthEntry(healthEntry) {
    let extract = this.health.find((obj) => obj.date === healthEntry.date);
    console.log(healthEntry);
    if (extract) {
      if (healthEntry.weight) {
        extract.weight = healthEntry.weight;
      }
      if (healthEntry.calories) {
        extract.calories = healthEntry.calories;
        console.log(extract);
      }
    } else {
      this.health = [...this.health, healthEntry];
    }
    this.healthList = [...this.healthList, healthEntry];
  },

  setUserInformation(name, age, height, weight, gender, goal) {
    console.log("in setUserInformation ", age);
    this.setUserName(name);
    this.setUserAge(age);
    this.setUserHeight(height);
    this.setUserWeight(weight);
    this.setUserGender(gender);
    this.setUserGoal(goal);
    this.calculateBMR();
    this.calculateGoals();
  },

  calculateBMR() {
    if (this.gender === "male") {
      this.bmr = 16 * this.weight + 6.25 * this.height - 5 * this.age + 5;
    } else if (this.gender === "female") {
      this.bmr = 16 * this.weight + 6.25 * this.height - 5 * this.age - 161;
    }
  },

  calculateGoals() {
    if (!this.bmr) {
      console.log("bmr missing");
      return null;
    } else if (this.goal === "lose") this.dailyCalories = this.bmr - 500;
    else if (this.goal === "maintain") this.dailyCalories = this.bmr;
    else if (this.goal === "gain") this.dailyCalories = this.bmr + 500;

    // 30% protein, 30 % fat, 30 % carbs
    const proteinCalories = this.dailyCalories * 0.33;
    const fatCalories = this.dailyCalories * 0.33;
    const carbCalories = this.dailyCalories * 0.33;

    this.dailyProtein = Math.round(proteinCalories / 4); // 1g protein = 4 calories
    this.dailyFats = Math.round(fatCalories / 9); // 1g fat = 9 calories
    this.dailyCarbs = Math.round(carbCalories / 4); // 1g carb = 4 calories

    console.log("goal is ", this.dailyCalories);
  }
};

export { model };
