// src/pages/UserManagement.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [teacherForm, setTeacherForm] = useState({
    username: "",
    email: "",
    password: "",
    firstName: "",
    lastName: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchUsers = async () => {
    try {
      const res = await axios.get("/api/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Failed to fetch users", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTeacherForm({ ...teacherForm, [name]: value });
  };

  const createTeacher = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("/api/admin/users/teacher", teacherForm);
      setTeacherForm({
        username: "",
        email: "",
        password: "",
        firstName: "",
        lastName: "",
      });
      setMessage("Teacher account created successfully");
      fetchUsers();
    } catch (err) {
      setMessage("Failed to create teacher");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await axios.delete(`/api/admin/users/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("Failed to delete user", err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>User Management</h1>
      {message && <p>{message}</p>}

      <form onSubmit={createTeacher} style={{ marginBottom: 30 }}>
        <h2>Create Teacher Account</h2>
        <input
          name="username"
          placeholder="Username"
          value={teacherForm.username}
          onChange={handleInputChange}
          required
          style={{ marginRight: 10 }}
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={teacherForm.email}
          onChange={handleInputChange}
          required
          style={{ marginRight: 10 }}
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={teacherForm.password}
          onChange={handleInputChange}
          required
          style={{ marginRight: 10 }}
        />
        <input
          name="firstName"
          placeholder="First Name"
          value={teacherForm.firstName}
          onChange={handleInputChange}
          required
          style={{ marginRight: 10 }}
        />
        <input
          name="lastName"
          placeholder="Last Name"
          value={teacherForm.lastName}
          onChange={handleInputChange}
          required
          style={{ marginRight: 10 }}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Teacher"}
        </button>
      </form>

      <h2>All Users</h2>
      <table border="1" cellPadding="8" cellSpacing="0" width="100%">
        <thead>
          <tr>
            <th>Username</th>
            <th>Email</th>
            <th>Name</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(({ _id, username, email, firstName, lastName, role }) => (
            <tr key={_id}>
              <td>{username}</td>
              <td>{email}</td>
              <td>
                {firstName} {lastName}
              </td>
              <td>{role}</td>
              <td>
                <button
                  style={{ color: "red" }}
                  onClick={() => deleteUser(_id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserManagement;
