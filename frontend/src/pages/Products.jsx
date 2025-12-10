import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Products() {
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const demoProducts = [
    { id: 1, title: "Smartphone", category: "Electronics", price: 15000, image: "https://th.bing.com/th/id/OIP.0C-VuO-_LddSx1yyVg1_fAHaHa?w=189&h=189&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1" },
    { id: 2, title: "Laptop", category: "Electronics", price: 55000, image: "https://th.bing.com/th/id/OIP.oPlkXLplxzCk0xBi2G31VwHaEK?w=297&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1" },
    { id: 3, title: "Casual T-Shirt", category: "Fashion", price: 499, image: "https://th.bing.com/th/id/OIP.QR8f_jvFFezdEdDZ_Nf8RAHaHa?w=208&h=208&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1" },
    { id: 4, title: "Jeans", category: "Fashion", price: 1299, image: "https://th.bing.com/th/id/OIP.bpG5_Wz2GML5O9ebcDW44wHaJ4?w=208&h=277&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1" },
    { id: 5, title: "Coffee Maker", category: "Home", price: 2999, image: "https://th.bing.com/th/id/OIP.6yFglW2p0YfJPH3ZiZjzYQHaHa?w=207&h=207&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1" },
    { id: 6, title: "Chair", category: "Home", price: 1999, image: "https://th.bing.com/th/id/OIP.RJbxOn9QKIXS-dgZO1-gfQHaHa?w=192&h=192&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1" },
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      if (!token) {
        setError("No token found. Please login first.");
        setLoading(false);
        setProducts(demoProducts); 
        return;
      }

      try {
        const res = await fetch("http://localhost:5000/api/products", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          setError("Unauthorized. Showing demo products.");
          setProducts(demoProducts);
          setLoading(false);
          return;
        }

        const data = await res.json();
        setProducts(data.length ? data : demoProducts);
      } catch {
        setError("Error fetching products. Showing demo products.");
        setProducts(demoProducts);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [token]);

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || p.category === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "#2874f0", textAlign: "center", marginBottom: "20px" }}>
        Products
      </h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginBottom: "30px" }}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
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

      {loading && <p style={{ textAlign: "center" }}>Loading products...</p>}
      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
      {!loading && filteredProducts.length === 0 && !error && (
        <p style={{ textAlign: "center" }}>No products found</p>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "20px" }}>
        {filteredProducts.map((p) => (
          <Link key={p.id} to={`/products/${p.id}`} style={{ textDecoration: "none", color: "inherit" }}>
            <div
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                textAlign: "center",
                background: "#fff",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                transition: "transform 0.2s ease",
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <img src={p.image} alt={p.title} style={{ width: "100%", height: "150px", objectFit: "contain", marginBottom: "10px" }} />
              <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>{p.title}</h3>
              <p style={{ fontWeight: "bold", marginBottom: "10px" }}>₹ {p.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}