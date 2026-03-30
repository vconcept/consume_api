import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  // state to store users
  const [listOfUser, setListOfUser] = useState([]);

  // fetch data when component loads
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);

  return (
    <div className="container">
      <h1>User List</h1>

      {listOfUser.map((user) => (
        <div key={user.id} className="user-card">
          <h3>{user.name}</h3>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
          <p>Company: {user.company.name}</p>
        </div>
      ))}
    </div>
  );
}

export default UserList;