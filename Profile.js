
import React, { Component } from "react";
import axios from "axios";

class Profile extends Component {
  constructor(props) {
    super(props);

    this.state = {
      user: null,
      loading: true,
      error: ""
    };
  }

  // Load individual user profile
  componentDidMount() {
    const id = window.location.pathname.split("/").pop();

    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((response) => {
        this.setState({
          user: response.data,
          loading: false
        });
      })
      .catch((error) => {
        console.error("Profile loading error:", error);

        this.setState({
          error: "Unable to load profile. Please try again.",
          loading: false
        });
      });
  }

  // Back to Members page
  handleBackToMembers = () => {
    window.location.href = "/members";
  };

  // Logout
  handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "/";
  };

  render() {
    const { user, loading, error } = this.state;

    if (loading) {
      return (
        <div className="profile-container">
          <h2>Loading Profile...</h2>
        </div>
      );
    }

    if (error || !user) {
      return (
        <div className="profile-container">
          <h2>{error || "User not found."}</h2>

          <button onClick={this.handleBackToMembers}>
            ← Back to Member List
          </button>

          <button onClick={this.handleLogout}>
            Logout
          </button>
        </div>
      );
    }

    return (
      <div className="profile-container">

        <h1>Member Profile</h1>

        <div className="profile-card">

          <h2>{user.name}</h2>

          <p>
            <strong>Username:</strong> {user.username}
          </p>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>Phone:</strong> {user.phone}
          </p>

          <p>
            <strong>Website:</strong> {user.website}
          </p>

          <h3>Company Information</h3>

          <p>
            <strong>Company:</strong> {user.company.name}
          </p>

          <p>
            <strong>Catch Phrase:</strong> {user.company.catchPhrase}
          </p>

          <h3>Address Information</h3>

          <p>
            <strong>Street:</strong> {user.address.street}
          </p>

          <p>
            <strong>City:</strong> {user.address.city}
          </p>

          <p>
            <strong>Zip Code:</strong> {user.address.zipcode}
          </p>

        </div>

        <div className="profile-buttons">

          <button onClick={this.handleBackToMembers}>
            ← Back to Member List
          </button>

          <button onClick={this.handleLogout}>
            Logout
          </button>

        </div>

      </div>
    );
  }
}

export default Profile;
