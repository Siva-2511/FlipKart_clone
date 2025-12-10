import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { useState } from "react";
import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import Todos from "./pages/Todos";
import Cart from "./pages/cart";   
import ProductDetail from "./pages/ProductDetail";

function Home({ addToCart }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  const categories = {
    Electronics: [
      { id: 1, title: "Smartphone", price: 15000, image: "https://th.bing.com/th/id/OIP.0C-VuO-_LddSx1yyVg1_fAHaHa?w=189&h=189&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1" },
      { id: 2, title: "Laptop", price: 55000, image: "https://th.bing.com/th/id/OIP.oPlkXLplxzCk0xBi2G31VwHaEK?w=297&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1" },
    ],
    Fashion: [
      { id: 3, title: "Casual T-Shirt", price: 499, image: "https://th.bing.com/th/id/OIP.QR8f_jvFFezdEdDZ_Nf8RAHaHa?w=208&h=208&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1" },
      { id: 4, title: "Jeans", price: 1299, image: "https://th.bing.com/th/id/OIP.bpG5_Wz2GML5O9ebcDW44wHaJ4?w=208&h=277&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1" },
    ],
    Home: [
      { id: 5, title: "Coffee Maker", price: 2999, image: "https://th.bing.com/th/id/OIP.6yFglW2p0YfJPH3ZiZjzYQHaHa?w=207&h=207&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1" },
      { id: 6, title: "Chair", price: 1999, image: "https://th.bing.com/th/id/OIP.RJbxOn9QKIXS-dgZO1-gfQHaHa?w=192&h=192&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1" },
    ],
  };

  const filteredCategories = Object.keys(categories).reduce((acc, cat) => {
    if (filter !== "all" && filter !== cat) return acc;
    acc[cat] = categories[cat].filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
    return acc;
  }, {});

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "#2874f0", textAlign: "center" }}>Welcome to ClickKart</h1>
      <p style={{ textAlign: "center" }}>Your one-stop shopping destination!</p>

      {/* Search + Filter */}
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", margin: "20px 0" }}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && setFilter("all")}
          style={{ padding: "10px", width: "250px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
        >
          <option value="all">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Home">Home</option>
        </select>
      </div>

      {/* Categories */}
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center", marginBottom: "30px" }}>
        {["Electronics", "Fashion", "Home"].map((cat) => (
          <div
            key={cat}
            style={{
              border: "1px solid #ddd",
              padding: "20px",
              borderRadius: "10px",
              cursor: "pointer",
              background: "#f9f9f9",
              transition: "transform 0.2s ease",
            }}
            onClick={() => setFilter(cat)}
            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            {cat}
          </div>
        ))}
      </div>

      {/* Products Display */}
      {Object.keys(filteredCategories).map((cat) => (
        <div key={cat} style={{ marginBottom: "40px" }}>
          <h2 style={{ marginBottom: "15px", color: "#2874f0" }}>{cat}</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "20px",
            }}
          >
            {filteredCategories[cat].length === 0 ? (
              <p>No products found</p>
            ) : (
              filteredCategories[cat].map((p) => (
                <div
                  key={p.id}
                  style={{
                    border: "1px solid #ddd",
                    borderRadius: "10px",
                    padding: "15px",
                    textAlign: "center",
                    background: "#fff",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                  }}
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    style={{ width: "100%", height: "150px", objectFit: "contain", marginBottom: "10px" }}
                  />
                  <h3 style={{ fontSize: "16px", marginBottom: "8px" }}>{p.title}</h3>
                  <p style={{ fontWeight: "bold", marginBottom: "10px" }}>₹ {p.price}</p>
                  <button
                    onClick={() => {
                      addToCart(p);
                      navigate("/cart");
                    }}
                    style={{
                      background: "#2874f0",
                      color: "white",
                      border: "none",
                      padding: "8px 12px",
                      borderRadius: "5px",
                      cursor: "pointer",
                      transition: "background 0.3s ease",
                    }}
                    onMouseOver={(e) => (e.target.style.background = "#0056b3")}
                    onMouseOut={(e) => (e.target.style.background = "#2874f0")}
                  >
                    Add to Cart
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/Products" element={<Products />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/todos" element={<Todos />} />
          <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} />} />
  <Route path="/products" element={<Products />} />
  <Route path="/products/:id" element={<ProductDetail />} />   {/* ✅ detail route */}
</Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}