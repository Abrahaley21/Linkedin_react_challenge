
import React, { Component } from "react";
import axios from "axios";

class Members extends Component {
  constructor(props) {
    super(props);

    this.state = {
      users: [],
      loading: true,
      error: ""
    };
  }

  // Load members from API
  componentDidMount() {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        this.setState({
          users: response.data,
          loading: false
        });
      })
      .catch((error) => {
        console.error(error);
        this.setState({
          error: "Unable to load members.",
          loading: false
        });
      });
  }

  // View member profile
  handleViewProfile = (id) => {
    window.location.href = `/profile/${id}`;
  };

  // Logout
  handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "/";
  };

  render() {
    const { users, loading, error } = this.state;

    return (
      <div className="members-container">

        <div className="members-header">
          <h1>LinkedIn Members</h1>

          <button
            className="logout-button"
            onClick={this.handleLogout}
          >
            Logout
          </button>
        </div>

        {loading && <p>Loading members...</p>}

        {error && <p>{error}</p>}

        <div className="members-list">
          {users.map((user) => (

            
            <div className="member-card" key={user.id}>
              <h3>{user.name}</h3>
              <button
                onClick={() => this.handleViewProfile(user.id)}
              >
                View Profile
              </button>

            </div>




          ))}
        </div>

      </div>
    );
  }
}

export default Members;
