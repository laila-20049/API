import React, { useState, useEffect } from "react";
import axios from "axios";
import "./UserList.css";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setListOfUser(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="user-container">
      <h1>Our Users</h1>
      <div className="user-grid">
        {listOfUser.map((user) => (
          <div className="user-card" key={user.id}>
            <div className="user-avatar">{user.name[0]}</div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <p>{user.phone}</p>
            <p>{user.website}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;
