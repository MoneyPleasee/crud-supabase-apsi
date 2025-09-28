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
    const { data, error } = await supabase.from("users").select("*").order("created_at", { ascending: true });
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
    <div style={{ maxWidth: "500px", margin: "20px auto", fontFamily: "Arial" }}>
      <h1>Simple Login System</h1>

      <form onSubmit={editingUser ? updateUser : createUser}>
        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ display: "block", margin: "5px 0", padding: "8px", width: "100%" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ display: "block", margin: "5px 0", padding: "8px", width: "100%" }}
        />
        <button type="submit" style={{ padding: "10px 15px", marginRight: "10px" }}>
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
            style={{ padding: "10px 15px" }}
          >
            Cancel
          </button>
        )}
      </form>

      <h2>Users</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {users.map((u) => (
          <li key={u.id} style={{ marginBottom: "10px", borderBottom: "1px solid #ccc", paddingBottom: "5px" }}>
            <strong>{u.email}</strong> ({u.password})
            <br />
            <button onClick={() => startEdit(u)} style={{ marginRight: "10px" }}>Edit</button>
            <button onClick={() => deleteUser(u.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

