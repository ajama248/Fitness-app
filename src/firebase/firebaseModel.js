import { initializeApp } from "firebase/app";
import { getDatabase, ref, get, set } from "firebase/database";
import { firebaseConfig } from "/src/firebase/firebaseConfig.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged
} from "firebase/auth";
import { createToken, getFood } from "../api/apiFatSecret";

const app = initializeApp(firebaseConfig); //connects to firebase service with the firebaseConfig
const realtimeDB = getDatabase(app); //get realtime db, can read/write with the object
const PATH = "fitnessModel58"; //the unique path
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

function storeFood(meal) {
  let extractData = meal.meals.map(function (res) {
    return {
      foodid: res.food.food_id,
      amount: res.amount,
      serving: res.chosen_serving,
      mealtype: res.mealtype
    };
  });
  return { date: meal.date, ingr: extractData };
}

export function modelToPersistence(model) {
  // TODO
  let foodParse = model.foods
    .map(storeFood)
    .sort((a, b) => a.date.localeCompare(b.date));
  return {
    user_date: model.currentDate,
    name: model.name,
    user_age: model.age,
    user_weight: model.weight,
    user_height: model.height,
    user_goal: model.goal,
    user_gender: model.gender,
    user_bmr: model.bmr,
    //user_weightGoal: model.userCurrentWeightGoal,
    current_calories: model.currentCalories,
    current_carbs: model.currentCarbs,
    current_protein: model.currentProtein,
    current_fats: model.currentFats,
    user_health: model.health,
    user_foods: foodParse,
    daily_calories: model.dailyCalories,
    daily_protein: model.dailyProtein,
    daily_fats: model.dailyFats,
    daily_carbs: model.dailyCarbs
    //user_profile_pic: model.userProfileImageURL
  };
}

export function saveToFirebase(model) {
  const refr = ref(realtimeDB, PATH + "/users/" + model.uid);

  if (model.ready) {
    set(refr, modelToPersistence(model));
  }
}

export function persistenceToModel(firebaseData, model) {
  // If no data, set defaults
  if (!firebaseData) {
    model.currentDate = null;
    model.health = [];
    model.foods = [];
    model.currentCalories = 0;
    model.currentProtein = 0;
    model.currentFats = 0;
    model.currentCarbs = 0;
    // User inputs
    model.weight = null;
    model.height = null;
    model.goal = null;
    model.name = null;
    model.age = null;
    model.gender = null;
    model.bmr = null;
    model.userProfileImageURL = null;

    return; // leave early
  }
  // Set fields from firebaseData
  model.currentDate = firebaseData.user_date || null;
  model.name = firebaseData.name;

  // How much is eaten
  model.currentCalories = firebaseData.current_calories || 0;
  model.currentProtein = firebaseData.current_protein || 0;
  model.currentCarbs = firebaseData.current_carbs || 0;
  model.currentFats = firebaseData.current_fats || 0;

  // How much to eat
  model.dailyCalories = firebaseData.daily_calories;
  model.dailyProtein = firebaseData.daily_protein;
  model.dailyFats = firebaseData.daily_fats;
  model.dailyCarbs = firebaseData.daily_carbs;

  // User inputs
  model.weight = firebaseData.user_weight || null;
  model.height = firebaseData.user_height || null;
  model.goal = firebaseData.user_goal || null;
  model.age = firebaseData.user_age || null;
  model.bmr = firebaseData.bmr || null;
  model.gender = firebaseData.user_gender || null;
  model.userProfileImageURL = firebaseData.user_profile_pic;

  // to not get the undefined with map error
  if (!firebaseData.user_health || !Array.isArray(firebaseData.user_health)) {
    model.health = [];
  } else {
    model.health = firebaseData.user_health;
  }

  // to not get the undefined with map error
  if (!firebaseData.user_foods || !Array.isArray(firebaseData.user_foods)) {
    model.foods = [];
    return;
  }

  // filter out invalid entries in user_foods
  const validFoods = firebaseData.user_foods.filter((mealsperday) => {
    return mealsperday.date && mealsperday.ingr;
  });

  // Process user_foods
  return Promise.all(validFoods.map((mealsperday) => getDataACB(mealsperday)));

  function getDataACB(mealsPerDay) {
    let res = mealsPerDay.ingr.map((ingredient) =>
      getFood(ingredient.foodid).then((resp) =>
        model.addDailyIntake({
          date: mealsPerDay.date,
          meals: [
            {
              food: resp.food,
              chosen_serving: ingredient.serving,
              mealtype: ingredient.mealtype,
              amount: ingredient.amount
            }
          ]
        })
      )
    );
    console.log(model.foods);
    return Promise.all(res);
  }
}

export function parseOAuth(firebaseData) {
  return firebaseData;
}

export function getOAuthFromFirebase() {
  const refr = ref(realtimeDB, PATH + "/data");

  return (
    get(refr)
      //Snapshot is data from path in fb
      .then((snapshot) => {
        // return promise
        return parseOAuth(snapshot.val());
      })
  );
}

export function saveTokenToFirebase(token) {
  const refr = ref(realtimeDB, PATH + "/data/token");
  set(refr, { access_token: token });
}

export function readFromFirebase(model) {
  //set to not ready so model doesnt get saved while loading from fb ("pause")
  model.ready = false;

  const refr = ref(realtimeDB, PATH + "/users/" + model.uid);

  return (
    get(refr)
      //Snapshot is data from path in fb
      .then((snapshot) => {
        // return promise
        return persistenceToModel(snapshot.val(), model);
      })
      .then((res) => {
        //Once we have fetched and processed data into model, persistenceToModel, set back to true, ready to use
        console.log(res);
        model.ready = true;
      })
  );
}

//Monitors changes
export function connectToFirebase(model, watchFunction) {
  onAuthStateChanged(auth, userLoggedInOrNotACB);

  async function userLoggedInOrNotACB(firebaseuser) {
    if (firebaseuser) {
      model.user = firebaseuser;
      model.uid = firebaseuser.uid;
      model.name = firebaseuser.displayName;
      //wait for token
      await createToken();
      //initital search results
      model.setSearchQuery("pasta");
      model.doSearch(model.searchParams);
      //read
      readFromFirebase(model);
      //set(ref(realtimeDB, PATH + "/users/" + model.user.uid), modelToPersistence(ex2));
    } else {
      model.user = null;
      model.setUserAge(null);
      model.setUserName(null);
      model.setUserWeight(null);
      model.setUserHeight(null);
      model.setCurrentCalories(null);
      model.setCurrentDate(null);
      model.health = [];
      model.foods = [];
      model.userProfileImageURL = null;
    }
  }
  watchFunction(observeACB, sideEffectACB);
  //What we observe for changes
  function observeACB() {
    return [
      model.uid,
      model.health,
      model.user,
      model.currentCalories,
      model.currentCarbs,
      model.currentFats,
      model.currentProtein,
      model.dailyCalories,
      model.dailyProtein,
      model.dailyFats,
      model.dailyCarbs,
      model.foods,
      model.foodList,
      model.healthList,
      model.currentDate,
      model.weight,
      model.height,
      model.goal,
      model.gender,
      model.age,
      model.bmr,
      model.name,
      model.userProfileImageURL
    ];
  }

  //What effect we want when above has been changed
  function sideEffectACB() {
    if (model.ready && model.user) {
      saveToFirebase(model);
    }
  }
}

export function googleLogInOrOutACB(model) {
  if (auth.currentUser) {
    //If user already logged in, log them out
    signOut(auth).then(() => {
      model.ready = null;
      model.uid = null;
      model.user = null;
      console.log("Signed out:", model.user);
    });
  } else {
    signInWithPopup(auth, provider)
      .then((result) => {
        console.log("after result googleLogInOrOutACB");
        const user = result.user;
        model.name = user.displayName;
        model.uid = user.uid;
        model.user = user;
        saveToFirebase(model);
        console.log(user.displayName + " Signed in");
        console.log(model.name + " model name");
      })
      .catch((error) => console.error("Sign in error:", error));
  }
}

export function logInOrOutACB(email, password) {
  if (auth.currentUser) {
    signOut(auth);
    model.ready = null;
    model.uid = null;
    console.log("Regular sign out ok");
  } else {
    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        const user = result.user;
        model.name = user.displayName;
        model.uid = user.uid;
      })
      .catch((error) => {
        console.log(error.code);
        if (error.code === "auth/user-not-found") {
          alert("no user found");
        }

        if (error.code === "auth/invalid-email") {
          alert("Wrong email");
        }

        if (error.code === "auth/invalid-password") {
          alert("wrong password");
        }

        if (error.code === "auth/invalid-login-credentials") {
          alert("wrong email or password");
        }
      });
  }
}

export function createAccountACB(email, password) {
  createUserWithEmailAndPassword(auth, email, password)
    .then((res) => {
      console.log(res.user);
      const user = res.user;
      model.name = user.displayName;
    })

    .then((res) => console.log(res.user))
    .catch((error) => {
      console.log("error with create account " + error.message);
      if (error.code === "auth/email-already-in-use") {
        alert("Email is already in use");
      }
    });
}

export { auth, provider, signInWithPopup, signOut };

export default {
  connectToFirebase,
  modelToPersistence,
  persistenceToModel,
  saveToFirebase,
  readFromFirebase,
  logInOrOutACB,
  createAccountACB,
  googleLogInOrOutACB
};
