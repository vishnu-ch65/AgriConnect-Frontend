import { useEffect, useState } from "react";
import API from "../services/api";

function Products() {
  const [products, setProducts] = useState([]);

  const placeOrder = (productId) => {
  API.post(`/orders/user/2/product/${productId}`, {
    quantity: 1,
  })
    .then(() => {
      alert("Order Placed Successfully!");
    })
    .catch((error) => {
      console.error(error);
      alert("Order Failed!");
    });
};

  useEffect(() => {
    API.get("/products")
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Available Products</h1>

      {products.length === 0 ? (
        <p>No Products Available</p>
      ) : (
        products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px",
            }}
          >
            <h3>{product.productName}</h3>
            <p>Category: {product.category}</p>
            <p>Price: ₹{product.price}</p>
            <p>
              Quantity: {product.quantity} {product.unit}
            </p>
            <p>{product.description}</p>
<button
  onClick={() => placeOrder(product.id)}
  style={{
    background: "green",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
  }}
>
  Buy Now
</button>
          </div>
        ))
      )}
    </div>
  );
}

export default Products;