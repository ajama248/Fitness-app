import { observer } from "mobx-react-lite";
import TopBarView from "../views/topBarView";
import { googleLogInOrOutACB } from "../firebase/firebaseModel";
import { useState, useEffect } from "react";

const TopBar = observer(function TopBarRender(props) {
  const [currentRoute, setCurrentRoute] = useState(window.location.hash);
  //Must use variables, cant directly pass string in props
  const dashboardRoute = "#/dashboard";
  const profileRoute = "#/profile";
  const aboutUsRoute = "#/about-us";
  const signOutRoute = "#/welcome";
  const goalsRoute = "#/goals";

  // Event listener for route changes with hash
  useEffect(() => {
    function handleRouteChangeACB() {
      setCurrentRoute(window.location.hash);
    }

    //"hashchange" detects changes in URL
    // handleRouteChange is what we do once URL has changed
    window.addEventListener("hashchange", handleRouteChangeACB);
  });

  return (
    <TopBarView
      isLoggedIn={!!props.model.user}
      location={currentRoute}
      dashboardRoute={dashboardRoute}
      profileRoute={profileRoute}
      aboutUsRoute={aboutUsRoute}
      signOutRoute={signOutRoute}
      goalsRoute={goalsRoute}
      onSignOut={() => {
        googleLogInOrOutACB(props.model);
      }}
    ></TopBarView>
  );
});

export { TopBar };
