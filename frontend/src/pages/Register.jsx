import { useState } from "react";
import { registerUser } from "../services/api";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    rollNumber: "",
    email: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    const data = await registerUser(form);

    if (data.deviceId) {
      localStorage.setItem("deviceId", data.deviceId);
      window.location.reload();
      alert("Registered successfully");
      window.location.reload();
    } else {
      alert(data.message);
    }
  };

  return (
  <div className="container">
    <h2>Register</h2>

    <input name="name" placeholder="Name" onChange={handleChange} />
    <input name="rollNumber" placeholder="Roll Number" onChange={handleChange} />
    <input name="email" placeholder="Email" onChange={handleChange} />

    <button onClick={handleSubmit}>Register</button>
  </div>
);
};

export default Register;