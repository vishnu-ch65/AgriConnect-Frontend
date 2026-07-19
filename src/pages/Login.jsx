import { useState } from "react";
import API from "../services/api";

function Login() {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const loginUser = () => {
    API.post(
      `/users/login?email=${loginData.email}&password=${loginData.password}`
    )
      .then((res) => {
        alert(`Welcome ${res.data.name}! Login Successful.`);
      })
      .catch((err) => {
        console.error(err);
        alert("Invalid Email or Password!");
      });
  };

  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h1>Login</h1>

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={loginData.email}
        onChange={handleChange}
      />
      <br />
      <br />

      <input
        type="password"
        name="password"
        placeholder="Enter Password"
        value={loginData.password}
        onChange={handleChange}
      />
      <br />
      <br />

      <button
        onClick={loginUser}
        style={{
          background: "green",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Login
      </button>
    </div>
  );
}

export default Login;