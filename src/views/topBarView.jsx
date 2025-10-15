export function TopBarView(props) {
  function shouldShowLink(route) {
    if (route === props.aboutUsRoute) {
      return props.location !== route;
    }
    return (
      props.isLoggedIn &&
      props.location !== route &&
      props.location !== "#/welcome"
    );
  }

  return (
    <div>
      <nav className="nav">
      <a href="#/dashboard">
          <h3>Fitness Planner</h3>
      </a>
        <ul>
          {shouldShowLink(props.dashboardRoute) && (
            <li>
              <a href="#/dashboard">Dashboard</a>
            </li>
          )}
          {shouldShowLink(props.profileRoute) && (
            <li>
              <a href="#/profile">Profile</a>
            </li>
          )}

          {shouldShowLink(props.goalsRoute) && (
            <li>
              <a href="#/goals">Goals</a>
            </li>
          )}
          {shouldShowLink(props.aboutUsRoute) && (
            <li>
              <a href="#/about-us">About us</a>
            </li>
          )}

          {shouldShowLink(props.signOutRoute) && (
            <li>
              <a href="#" onClick={props.onSignOut}>
                Sign out
              </a>
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
}

export default TopBarView;
