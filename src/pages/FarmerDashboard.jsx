import { useEffect, useState } from "react";
import API from "../services/api";

function FarmerDashboard() {
  const emptyProduct = {
    productName: "",
    category: "",
    price: "",
    quantity: "",
    unit: "",
    description: "",
  };

  const [product, setProduct] = useState(emptyProduct);
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    API.get("/products/farmer/2")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const saveProduct = () => {
    if (editingId) {
      API.put(`/products/${editingId}`, product)
        .then(() => {
          alert("Product Updated Successfully!");
          setEditingId(null);
          setProduct(emptyProduct);
          loadProducts();
        })
        .catch((err) => {
          console.error(err);
          alert("Update Failed!");
        });
    } else {
      API.post("/products/farmer/2", product)
        .then(() => {
          alert("Product Added Successfully!");
          setProduct(emptyProduct);
          loadProducts();
        })
        .catch((err) => {
          console.error(err);
          alert("Failed to Add Product!");
        });
    }
  };

  const editProduct = (p) => {
    setEditingId(p.id);

    setProduct({
      productName: p.productName,
      category: p.category,
      price: p.price,
      quantity: p.quantity,
      unit: p.unit,
      description: p.description,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const deleteProduct = (id) => {
    if (!window.confirm("Delete this product?")) return;

    API.delete(`/products/${id}`)
      .then(() => {
        alert("Product Deleted Successfully!");
        loadProducts();
      })
      .catch((err) => {
        console.error(err);
        alert("Delete Failed!");
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Farmer Dashboard</h1>

      <input
        type="text"
        name="productName"
        placeholder="Product Name"
        value={product.productName}
        onChange={handleChange}
      />
      <br />
      <br />

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={product.category}
        onChange={handleChange}
      />
      <br />
      <br />

      <input
        type="number"
        name="price"
        placeholder="Price"
        value={product.price}
        onChange={handleChange}
      />
      <br />
      <br />

      <input
        type="number"
        name="quantity"
        placeholder="Quantity"
        value={product.quantity}
        onChange={handleChange}
      />
      <br />
      <br />

      <input
        type="text"
        name="unit"
        placeholder="Unit"
        value={product.unit}
        onChange={handleChange}
      />
      <br />
      <br />

      <textarea
        name="description"
        placeholder="Description"
        value={product.description}
        onChange={handleChange}
      />
      <br />
      <br />

      <button
        onClick={saveProduct}
        style={{
          background: editingId ? "orange" : "green",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        {editingId ? "Update Product" : "Add Product"}
      </button>

      <hr />

      <h2>My Products</h2>

      {products.length === 0 ? (
        <p>No Products Found</p>
      ) : (
        products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px",
            }}
          >
            <h3>{p.productName}</h3>

            <p>Category: {p.category}</p>

            <p>Price: ₹{p.price}</p>

            <p>
              Quantity: {p.quantity} {p.unit}
            </p>

            <p>{p.description}</p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "10px",
              }}
            >
              <button
                onClick={() => editProduct(p)}
                style={{
                  background: "orange",
                  color: "white",
                  border: "none",
                  padding: "8px 15px",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Edit
              </button>

              <button
                onClick={() => deleteProduct(p.id)}
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "8px 15px",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default FarmerDashboard;