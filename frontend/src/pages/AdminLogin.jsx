import { useState } from "react";
import Admin from "./Admin";

const AdminLogin = () => {
  const [form, setForm] = useState({ id: "", password: "" });
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    if (form.id === "admin" && form.password === "admin123") {
      setIsAuthenticated(true);
    } else {
      alert("Invalid credentials");
    }
  };

  if (isAuthenticated) return <Admin />;

  return (
    <div className="container">
      <h2>Admin Login</h2>

      <input
        name="id"
        placeholder="Admin ID"
        onChange={handleChange}
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default AdminLogin;