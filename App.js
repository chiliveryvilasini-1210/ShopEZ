import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [token, setToken] = useState("");

  // 🛍️ Load Products
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        console.log("PRODUCTS:", data);
        setProducts(data);
      })
      .catch((err) => console.log(err));
  }, []);

  // 🔐 LOGIN
  const login = () => {
    fetch("http://localhost:5000/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "test@gmail.com",
        password: "123456",
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setToken(data.token);

        localStorage.setItem("token", data.token);
        localStorage.setItem("userId", data.userId);

        alert("Login successful");
      })
      .catch((err) => console.log(err));
  };

  // 🛒 ADD TO CART
  const addToCart = (product) => {
    fetch("http://localhost:5000/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: localStorage.getItem("userId"),
        productId: product._id,
        name: product.name,
        price: product.price,
        description: product.description,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        getCart();
      })
      .catch((err) => console.log(err));
  };

  // 📦 GET CART
  const getCart = () => {
    const userId = localStorage.getItem("userId");

    fetch(`http://localhost:5000/api/cart/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("CART DATA:", data);

        if (data && data.products) {
          setCart(data.products);
        } else {
          setCart([]);
        }
      })
      .catch((err) => console.log(err));
  };

  // 🗑 REMOVE FROM CART
  const removeFromCart = (productId) => {
    const userId = localStorage.getItem("userId");

    fetch(`http://localhost:5000/api/cart/${userId}/${productId}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        getCart();
      })
      .catch((err) => console.log(err));
  };

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f9f9c2",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "42px",
          fontWeight: "bold",
          color: "#2c3e50",
          letterSpacing: "2px",
          textShadow: "2px 2px 8px rgba(0,0,0,0.2)",
          marginBottom: "25px",
          padding: "15px",
          borderRadius: "12px",
          background: "linear-gradient(90deg, #74ebd5, #ACB6E5)",
        }}
      >
        ShopEZ 🛒
      </h1>

      <button
        onClick={login}
        style={{
          backgroundColor: "#3498db",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "8px",
          cursor: "pointer",
          marginRight: "10px",
        }}
      >
        Login
      </button>

      {token && <p style={{ color: "green" }}>Logged in ✔</p>}

      <button
        onClick={getCart}
        style={{
          backgroundColor: "#2ecc71",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        View Cart
      </button>

      <h2>Products</h2>

      {products.map((p) => (
        <div
          key={p._id}
          style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h3>{p.name}</h3>
          <p>₹{p.price}</p>
          <p>{p.description}</p>

          <button onClick={() => addToCart(p)}>Add to Cart</button>
        </div>
      ))}

      <h2>Cart Items</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "white",
              borderRadius: "10px",
              padding: "15px",
              margin: "15px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <p>{item.description}</p>

            <button
              onClick={() => removeFromCart(item.productId)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer",
              }}
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
