import { useState } from "react";
import API from "../services/api";

function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    role: "USER",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const registerUser = () => {
    API.post("/users/register", user)
      .then(() => {
        alert("Registration Successful!");

        setUser({
          name: "",
          email: "",
          password: "",
          mobile: "",
          role: "USER",
        });
      })
      .catch((err) => {
        console.error(err);
        alert("Registration Failed!");
      });
  };

  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h1>User Registration</h1>

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={user.name}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={user.email}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={user.password}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="text"
        name="mobile"
        placeholder="Mobile Number"
        value={user.mobile}
        onChange={handleChange}
      />
      <br /><br />

      <select
        name="role"
        value={user.role}
        onChange={handleChange}
      >
        <option value="USER">User</option>
        <option value="FARMER">Farmer</option>
      </select>

      <br /><br />

      <button
        onClick={registerUser}
        style={{
          background: "green",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Register
      </button>
    </div>
  );
}

export default Register;