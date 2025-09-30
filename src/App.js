// src/App.js
import React, { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  // READ all users
  async function fetchUsers() {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .order("created_at", { ascending: true });
    if (error) {
      console.error("Error fetching users:", error.message);
    } else {
      setUsers(data);
    }
  }

  // CREATE a user
  async function createUser(e) {
    e.preventDefault();
    if (!email || !password) return;

    const { error } = await supabase.from("users").insert([{ email, password }]);

    if (error) {
      console.error("Error creating user:", error.message);
    } else {
      setEmail("");
      setPassword("");
      fetchUsers();
    }
  }

  // UPDATE a user
  async function updateUser(e) {
    e.preventDefault();
    if (!editingUser) return;

    const { error } = await supabase
      .from("users")
      .update({ email, password })
      .eq("id", editingUser.id);

    if (error) {
      console.error("Error updating user:", error.message);
    } else {
      setEditingUser(null);
      setEmail("");
      setPassword("");
      fetchUsers();
    }
  }

  // DELETE a user
  async function deleteUser(id) {
    const { error } = await supabase.from("users").delete().eq("id", id);
    if (error) {
      console.error("Error deleting user:", error.message);
    } else {
      fetchUsers();
    }
  }

  // Start editing a user
  function startEdit(user) {
    setEditingUser(user);
    setEmail(user.email);
    setPassword(user.password);
  }

  return (
    <div className="app-wrapper">
      <div className="app-container">
        {/* Header */}
        <header className="header">
          <div className="header-icon"></div>
          <h1 className="header-title">Simple Login System</h1>
          <p className="header-subtitle">
            Manage users with Supabase + React
          </p>
        </header>

        {/* Form Card */}
        <div className="form-card">
          <h2 className="form-title">
            {editingUser ? "Edit User" : "Add New User"}
          </h2>
          <form onSubmit={editingUser ? updateUser : createUser}>
            <div className="input-group">
              <label className="input-label">Email</label>
              <div className="input-wrapper">
                <span className="input-icon">📧</span>
                <input
                  type="text"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field"
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Password</label>
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field"
                />
              </div>
            </div>

            <div className="button-group">
              <button type="submit" className="btn btn-primary">
                {editingUser ? "Update User" : "Add User"}
              </button>
              {editingUser && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingUser(null);
                    setEmail("");
                    setPassword("");
                  }}
                  className="btn btn-cancel"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Users Card */}
        <div className="users-card">
          <h2 className="users-title">Users</h2>
          {users.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <p className="empty-text">No users found</p>
            </div>
          ) : (
            <div className="users-list">
              {users.map((u) => (
                <div key={u.id} className="user-item">
                  <div className="user-info">
                    <div className="user-email-row">
                      <span className="user-icon-email">📧</span>
                      <span className="user-email">{u.email}</span>
                    </div>
                    <div className="user-password-row">
                      <span className="user-icon-lock">🔒</span>
                      <span className="user-password">{u.password}</span>
                    </div>
                  </div>
                  <div className="user-actions">
                    <button
                      onClick={() => startEdit(u)}
                      className="btn-action btn-edit"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => deleteUser(u.id)}
                      className="btn-action btn-delete"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

