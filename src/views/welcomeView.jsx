import Modal from "react-modal";
import "boxicons";
//import "../styles.css";

Modal.setAppElement("#root"); // to not get the "App element is not defined" error

function WelcomeView(props) {
  function handleLoginACB() {
    if (!props.email || !props.password) {
      alert("Email and password are required.");
      return;
    }

    props.onLogin();
    // TODO: alert if user enters wrong pass / email
  }

  return (
    <div className="welcome-page">
      <div className="greating-message">
        <h1>
          Your journey to a healthier, stronger, and more confident you starts
          here. Track your fitness goals, monitor your progress, and achieve
          your dreams, all in one place.
        </h1>
      </div>
      {/* Buttons that open up the modals */}
      <div className="auth-buttons">
        <button onClick={props.onCreateAccount}>Create Account</button>
        <button onClick={props.onOpenLogInModal}>Log in</button>
      </div>
      {/* ----- Sign up part ----- */}
      {/* onRequestClose allows user to close window by clicking outside modal or with escape key */}
      <div></div>
      {/* ----- Log in part ----- */}
      <div>
        <Modal
          isOpen={props.logInModalOpen}
          onRequestClose={props.onCloseLogInModal}
          overlayClassName={"modal-overlay"}
          className={"modal-content"}
        >
          {/* If user has not choosen sign in method */}
          {props.logInWindowModal === "fitnessLogIn" && (
            <div className="login">
              <h2>Log in</h2>
              <div className="input-fields">
                <input
                  //onChange Gets fired whenever value of input changes
                  onChange={props.onEmailChange}
                  type="email"
                  name="email"
                  placeholder="Email"
                  defaultValue={props.email}
                />
                <input
                  onChange={props.onPasswordChange}
                  type="password"
                  name="password"
                  placeholder="Password"
                  defaultValue={props.password}
                />
              </div>
              <div className="sign-in-buttons">
                <div className="options">
                  <button onClick={handleLoginACB}>Sign In</button>
                </div>
                <div className="buttons">
                  <button onClick={props.onOpenLogInModal}>Back</button>
                </div>
              </div>
            </div>
          )}

          {props.logInWindowModal === "selectLogIn" && (
            <div className="sign-up-buttons">
              <h2>Sign in</h2>
              <button onClick={props.onGoogleLogIn}>Google sign in</button>
              <button onClick={props.onLocalLogInSelect}>Sign in</button>
              <button onClick={props.onCloseLogInModal}>Close</button>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}

export { WelcomeView };
