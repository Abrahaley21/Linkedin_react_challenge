
import React, { Component } from "react";

class Register extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      jobTitle: "",
      message: "",
      messageType: ""
    };
  }

  // Handle input changes
  handleChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value,
      message: "",
      messageType: ""
    });
  };

  // Handle registration
  handleRegister = (event) => {
    event.preventDefault();

    const {
      name,
      email,
      password,
      confirmPassword,
      jobTitle
    } = this.state;

    // Check required fields
    if (!name || !email || !password || !confirmPassword || !jobTitle) {
      this.setState({
        message: "Please complete all fields.",
        messageType: "error"
      });
      return;
    }

    // Check password confirmation
    if (password !== confirmPassword) {
      this.setState({
        message: "Passwords do not match.",
        messageType: "error"
      });
      return;
    }

    // Create user object
    const user = {
      name,
      email,
      password,
      jobTitle
    };

    // Save user in Local Storage
    localStorage.setItem("registeredUser", JSON.stringify(user));

    // Display success message and clear form
    this.setState({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      jobTitle: "",
      message: "Registration successful!",
      messageType: "success"
    });
  };

  render() {
    return (
      <div className="register-container">
        <h2>Create Account</h2>

        <form onSubmit={this.handleRegister}>
          <div>
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={this.state.name}
              onChange={this.handleChange}
            />
          </div>

          <div>
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={this.state.email}
              onChange={this.handleChange}
            />
          </div>

          <div>
            <label>Job Title</label>
            <input
              type="text"
              name="jobTitle"
              placeholder="Enter your job title"
              value={this.state.jobTitle}
              onChange={this.handleChange}
            />
          </div>

          <div>
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={this.state.password}
              onChange={this.handleChange}
            />
          </div>

          <div>
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              value={this.state.confirmPassword}
              onChange={this.handleChange}
            />
          </div>

          <button type="submit">Register</button>
        </form>

        {this.state.message && (
          <p
            style={{
              color:
                this.state.messageType === "success"
                  ? "green"
                  : "red",
              fontWeight: "bold"
            }}
          >
            {this.state.messageType === "success" ? "✓ " : "✗ "}
            {this.state.message}
          </p>
        )}
      </div>
    );
  }
}

export default Register;
