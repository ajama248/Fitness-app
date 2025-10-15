import React from "react";
import { observer } from "mobx-react-lite";
import { CreateAccountView } from "../views/createAccountView";
import { createAccountACB } from "../firebase/firebaseModel";

const CreateAccount = observer(function CreateAccountRender() {
  const handleCreateAccount = async (email, password) => {
    createAccountACB(email, password);
  };

  return (
    <CreateAccountView
      onCreateAccount={handleCreateAccount}
      backToWelcome={() => {
        window.location.hash = "#/welcome";
      }}
    />
  );
});

export { CreateAccount };
