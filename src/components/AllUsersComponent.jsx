import React, { useState } from "react";
import { users as usersData } from "../Data/user";
import SingleUserComponent from "../components/SingleUserComponent";

function AllUsersComponent() {
  const [users, setUsers] = useState([]);

  function handleAddAll() {
    setUsers(usersData);
  }

  function handleDeleteAll() {
    setUsers([]);
  }

  function handleDeleteUser(id) {
    const updatedUsers = users.filter(user => user.id !== id);
    setUsers(updatedUsers);
  }

  return (
    <div>
      <h2>User Management</h2>

      {users.length === 0 ? (
        <button onClick={handleAddAll}>Add All Users</button>
      ) : (
        <button onClick={handleDeleteAll}>Delete All Users</button>
      )}

      {users.length > 0 && (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <SingleUserComponent
                key={user.id}
                user={user}
                onDelete={handleDeleteUser}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AllUsersComponent;