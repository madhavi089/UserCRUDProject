import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const [newUser, setNewUser] = useState({
    username: "",
    firstName: "",
    lastName: "",
    email: "",
    role: "",
    status: "Active",
  });
  useEffect(() => {
    fetchUsers();
}, []);

const fetchUsers = async () => {
  try {
    const response = await axios.get("http://127.0.0.1:8000/users");
    setUsers(response.data);
  } catch (error) {
    console.log(error);
  }
};

  const filteredUsers = users.filter(
    (user) =>
      user.username.toLowerCase().includes(search.toLowerCase()) ||
      user.firstName.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  const deleteUser = async (id) => {
  if (window.confirm("Are you sure you want to delete this user?")) {

    await axios.delete(`http://127.0.0.1:8000/users/${id}`);

    fetchUsers();
  }
};

  const editUser = (user) => {
    setNewUser(user);
    setEditId(user.id);
    setIsEditing(true);
    setShowForm(true);
  };

    const addUser = async () => {
  if (
    !newUser.username ||
    !newUser.firstName ||
    !newUser.lastName ||
    !newUser.email ||
    !newUser.role
  ) {
    alert("Please fill all fields");
    return;
  }

  if (isEditing) {
    await axios.put(
      `http://127.0.0.1:8000/users/${editId}`,
      newUser
    );

    setIsEditing(false);
    setEditId(null);
  } else {
    await axios.post(
      "http://127.0.0.1:8000/users",
      newUser
    );
  }

  await fetchUsers();

  setNewUser({
    username: "",
    firstName: "",
    lastName: "",
    email: "",
    role: "",
    status: "Active",
  });

  setShowForm(false);
};

  return (
    <div className="dashboard">

      <div className="header">
        <h1>People Management</h1>

        <button
          className="new-user"
          onClick={() => {
            setShowForm(true);
            setIsEditing(false);

            setNewUser({
              username: "",
              firstName: "",
              lastName: "",
              email: "",
              role: "",
              status: "Active",
            });
          }}
        >
          + New User
        </button>
      </div>

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search for people..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {showForm && (
        <div className="form-box">

          <input
            type="text"
            placeholder="Username"
            value={newUser.username}
            onChange={(e) =>
              setNewUser({ ...newUser, username: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="First Name"
            value={newUser.firstName}
            onChange={(e) =>
              setNewUser({ ...newUser, firstName: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Last Name"
            value={newUser.lastName}
            onChange={(e) =>
              setNewUser({ ...newUser, lastName: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) =>
              setNewUser({ ...newUser, email: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Role"
            value={newUser.role}
            onChange={(e) =>
              setNewUser({ ...newUser, role: e.target.value })
            }
          />

          <select
            value={newUser.status}
            onChange={(e) =>
              setNewUser({ ...newUser, status: e.target.value })
            }
          >
            <option>Active</option>
            <option>Disabled</option>
          </select>

          <button onClick={addUser}>
            {isEditing ? "Update User" : "Save User"}
          </button>

          <button
            className="delete"
            onClick={() => setShowForm(false)}
          >
            Cancel
          </button>

        </div>
      )}
            <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Username</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.username}</td>
                  <td>{user.firstName}</td>
                  <td>{user.lastName}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>

                  <td>
                    <span
                      className={
                        user.status === "Active"
                          ? "status active"
                          : "status disabled"
                      }
                    >
                      {user.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="edit"
                      onClick={() => editUser(user)}
                    >
                      ✏️
                    </button>

                    <button
                      className="delete"
                      onClick={() => deleteUser(user.id)}
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default App;