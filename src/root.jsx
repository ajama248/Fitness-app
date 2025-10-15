import { observer } from "mobx-react-lite";
import { createHashRouter, RouterProvider } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { Profile } from "./presenters/profilePresenter";
import { Welcome } from "./presenters/WelcomePresenter";
import { CreateAccount } from "./presenters/createAccountPresenter";
import { AboutUs } from "./views/aboutUsView";
import { History } from "./presenters/historyAchievementsPresenter";
import { Search } from "./presenters/searchPresenter";
import { Dashboard } from "./presenters/dashboardPresenter";
import { HistoryFood } from "./presenters/historyFoodPresenter";
import { TopBar } from "./presenters/topBarPresenter";
import { Goals } from "./presenters/goalsPresenter";
import "./styles.css";

function createRouter(model) {
  return createHashRouter([
    {
      path: "/", //to dashboard or welcome

      element: !model.user ? (
        <Welcome model={model} />
      ) : (
        <Dashboard model={model} />
      )
    },
    {
      path: "/dashboard",
      element: !model.user ? (
        <Navigate to="/welcome" />
      ) : (
        <Dashboard model={model} />
      )
    },
    {
      path: "/profile",
      element: !model.user ? (
        <Navigate to="/welcome" />
      ) : (
        <Profile model={model} />
      )
    },
    {
      path: "/welcome",
      element: model.user ? (
        <Navigate to="/dashboard" />
      ) : (
        <Welcome model={model} />
      )
    },
    {
      path: "/create",
      element: model.user ? <Navigate to="/dashboard" /> : <CreateAccount />
    },

    {
      path: "/create",
      element: <CreateAccount />
    },
    {
      path: "/about-us",
      element: <AboutUs /> //Model independent
    },
    {
      path: "/history",
      element: !model.user ? (
        <Navigate to="/welcome" />
      ) : (
        <History model={model} />
      )
    },
    {
      path: "/historyFood",
      element: !model.user ? (
        <Navigate to="/welcome" />
      ) : (
        <HistoryFood model={model} />
      )
    },
    {
      path: "/search",
      element: !model.user ? (
        <Navigate to="/welcome" />
      ) : (
        <Search model={model} />
      )
    },
    {
      path: "/goals",
      element: !model.user ? (
        <Navigate to="/welcome"/>
      )
      : (
       <Goals model={model} />
      )
    }
  ]);
}

const Root = observer(function Root(props) {
  const router = createRouter(props.model);

  if (!props.model.ready && props.model.user !== null) {
    return (
      <div className="background-picture">
        <span className="loading-circle">
          <img src="https://brfenergi.se/iprog/loading.gif" />
        </span>
      </div>
    );
  }
  return (
    <div className="background-picture">
      <div>
        <TopBar model={props.model}></TopBar>
        <RouterProvider router={router}></RouterProvider>
        <a className="imgBottomRight" href="https://www.fatsecret.com">
          <img
            src="https://platform.fatsecret.com/api/static/images/powered_by_fatsecret.png"
            srcSet="https://platform.fatsecret.com/api/static/images/powered_by_fatsecret_2x.png 2x, https://platform.fatsecret.com/api/static/images/powered_by_fatsecret_3x.png 3x"
            border="0"
          />
        </a>
      </div>
    </div>
  );
});

export { Root };
