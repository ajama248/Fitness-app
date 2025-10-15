import { observer } from "mobx-react-lite";
import { ProfileView } from "../views/profileView";

const Profile = observer(function ProfileRender(props) {
  function userProfileImageURLChangeHandlerACB(imageURL) {
    props.model.setUserProfileImage(imageURL);
  }

  if (
    !props.model.name ||
    !props.model.age ||
    !props.model.height ||
    !props.model.weight
  ) {
    return (
      <div className="welcome-page">
        <div className="auth-buttons">
          <h1>
            Welcome to Fitness Planer! Please set your goals to use the profile.
          </h1>
          <button onClick={() => (window.location.hash = "#/goals")}>
            Take me to goals!
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <ProfileView
        profileImage={props.model.userProfileImageURL}
        name={props.model.name}
        age={props.model.age}
        goal={props.model.goal}
        weight={props.model.weight}
        height={props.model.height}
        onChangeImage={userProfileImageURLChangeHandlerACB}
        toGoals={() => (window.location.hash = "#/goals")}
        toDashboard={() => (window.location.hash = "#/dashboard")}
      />
    </div>
  );
});

export { Profile };
