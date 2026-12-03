import React, { Component } from "react";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Register from "./Components/Register";
import Login from "./Components/Login";
import Members from "./Components/Members";
import Profile from "./Components/Profile";



class App extends Component {

  render() {
    return (
      <BrowserRouter>

        <Routes>

          <Route
            path="/"
            element={
              <div>
                <h2>Welcome to LinkedIn! A social network for professionals.</h2>

                <Register />
                <Login />
              </div>
            }
          />

          <Route
            path="/members"
            element={<Members />}
          />

          <Route
            path="/profile/:id"
            element={<Profile />}
          />

        </Routes>

      </BrowserRouter>
    );
  }
}

export default App;