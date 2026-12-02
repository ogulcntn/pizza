import { Switch, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import OrderPizza from "./pages/OrderPizza";
import Success from "./pages/Success";

function App() {
  return (
    <div className="app">
      <div className="main">
        <Switch>
          <Route exact path="/">
            <Home />
          </Route>
          <Route path="/order-pizza">
            <OrderPizza />
          </Route>
          <Route path="/success">
            <Success />
          </Route>
        </Switch>
      </div>
    </div>
  );
}

export default App;
