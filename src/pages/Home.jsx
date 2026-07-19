import { useEffect, useState } from "react";
import API from "../services/api";

function Home() {
  const [products, setProducts] = useState(0);
  const [orders, setOrders] = useState(0);

  useEffect(() => {
    API.get("/products")
      .then((res) => setProducts(res.data.length))
      .catch((err) => console.log(err));

    API.get("/orders")
      .then((res) => setOrders(res.data.length))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1 style={{ color: "green", fontSize: "45px" }}>
        🌱 AgriConnect
      </h1>

      <h3>Smart Farming Assistance & Marketplace Platform</h3>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          marginTop: "40px",
        }}
      >
        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            width: "220px",
            borderRadius: "10px",
          }}
        >
          <h2>📦</h2>
          <h3>{products}</h3>
          <p>Total Products</p>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            width: "220px",
            borderRadius: "10px",
          }}
        >
          <h2>🛒</h2>
          <h3>{orders}</h3>
          <p>Total Orders</p>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            width: "220px",
            borderRadius: "10px",
          }}
        >
          <h2>👨‍🌾</h2>
          <h3>Farmers</h3>
          <p>Fresh Organic Products</p>
        </div>
      </div>
    </div>
  );
}

export default Home;