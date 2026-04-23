import { useState, useEffect } from "react";
import Register from "./Register";
import AdminLogin from "./AdminLogin";
import Dashboard from "./Dashboard";
import { validateDevice } from "../services/api";

const Landing = () => {
  const [role, setRole] = useState(null);
  const [user, setUser] = useState(null);

  // 🔥 Check if user already logged in
  useEffect(() => {
    const checkUser = async () => {
      const deviceId = localStorage.getItem("deviceId");

      if (!deviceId) return;

      const res = await validateDevice(deviceId);

      if (res.valid) {
        setUser(res.user);
      } else {
        localStorage.removeItem("deviceId");
      }
    };

    checkUser();
  }, []);

  // ✅ If already logged in → go directly to dashboard
  if (user) return <Dashboard user={user} />;

  // Role selection
  if (role === "student") return <Register />;
  if (role === "admin") return <AdminLogin />;

  return (
    <div className="container">
      <h2>Smart Lab System</h2>

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setRole("student")}>
          Student
        </button>

        <button
          onClick={() => setRole("admin")}
          style={{ marginLeft: "10px" }}
        >
          Admin
        </button>
      </div>
    </div>
  );
};

export default Landing;