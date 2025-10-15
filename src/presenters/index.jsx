import React from "react";
import { Root } from "../root";
import { createRoot } from "react-dom/client";
import { model } from "../fitnessModel";
import { observable, reaction } from "mobx";
import "../styles.css";
import { connectToFirebase } from "../firebase/firebaseModel";
import { query } from "firebase/database";

const reactiveModel = observable(model);

connectToFirebase(reactiveModel, reaction);
// mount the app in the page DIV with the id "root":


createRoot(document.getElementById("root")).render(
  <Root model={reactiveModel} />
);
