import React, { Fragment } from "react";
import { BrowserRouter as Router, Switch, Route} from "react-router-dom";
import About from "./pages/About";
import Home from "./pages/Home";

function AppRouter() {
  return (
    <Fragment>
      <Router>
        <Switch>
          <Route exact path="/" component={Home} />
          <Route path="/about" component={About} />
        </Switch>
      </Router>
    </Fragment>
  )
};

export default AppRouter;
