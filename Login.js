import React, { Component } from "react";

class Login extends Component {
  constructor(props) {
    super(props);

    this.state = {
      email: "",
      password: "",
      message: ""
    };
  }

  handleChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value
    });
  };

  handleLogin = (event) => {
    event.preventDefault();

    // Read the registered user from Local Storage
    const savedUser = JSON.parse(
      localStorage.getItem("registeredUser")
    );

    if (!savedUser) {
      this.setState({ message: "Please register first." });
      return;
    }

    // Compare login details with registered details
    if (
      this.state.email === savedUser.email &&
      this.state.password === savedUser.password
    ) {
      localStorage.setItem("loggedInUser", JSON.stringify(savedUser));
      this.setState({ message: "Login successful!" });

      // Continue to the members page
      window.location.href = "/members";
    } else {
      this.setState({ message: "Incorrect email or password." });
    }
  };

  render() {
    return (
      <div>
        <h2>Login</h2>

        <form onSubmit={this.handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={this.state.email}
            onChange={this.handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={this.state.password}
            onChange={this.handleChange}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p>{this.state.message}</p>
      </div>
    );
  }
}

export default Login;