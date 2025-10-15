import { observer } from "mobx-react-lite";
import { WelcomeView } from "../views/WelcomeView";
import { useState } from "react";
import { googleLogInOrOutACB } from "../firebase/firebaseModel";
import { logInOrOutACB } from "../firebase/firebaseModel";

const Welcome = observer(function WelcomeRender(props) {
  const [logInModalOpen, setLogInModalOpen] = useState(false);
  const [logInWindowModal, setLogInWindowModal] = useState("selectLogIn");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  //When user presses "Log in" button
  function handleOpenLogInModalACB() {
    console.log("opening modal");
    setLogInModalOpen(true);
    setLogInWindowModal("selectLogIn");
  }

  //When user presses "close button"
  function handleCloseModalACB() {
    setLogInModalOpen(false);
  }

  //When user chooses to log in with our app
  function handleSelectLocalLogInModalACB() {
    setLogInWindowModal("fitnessLogIn");
  }

  function handleEmailChangeACB(event) {
    setEmail(event.target.value);
    console.log(event.target.value);
  }

  function handlePasswordChangeACB(event) {
    setPassword(event.target.value);
    console.log(event.target.value);
  }

  return (
    <WelcomeView
      onCreateAccount={() => (window.location.hash = "#/create")}
      //Google log in
      onGoogleLogIn={() => {
        googleLogInOrOutACB(props.model);
      }}
      //Local log in
      onLocalLogInSelect={handleSelectLocalLogInModalACB}
      onLogin={() => {
        logInOrOutACB(email, password);
      }}
      //Log in modal
      onOpenLogInModal={handleOpenLogInModalACB}
      logInModalOpen={logInModalOpen}
      onCloseLogInModal={handleCloseModalACB}
      //Modal window select
      logInWindowModal={logInWindowModal}
      //Input stuff
      onEmailChange={handleEmailChangeACB}
      onPasswordChange={handlePasswordChangeACB}
      email={email}
      password={password}
    ></WelcomeView>
  );
});

export { Welcome };
