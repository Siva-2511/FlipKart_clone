export default function Cart({ cart, removeFromCart }) {
    // ✅ Calculate total price
    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
  
    return (
      <div style={{ maxWidth: "800px", margin: "20px auto", padding: "20px" }}>
        <h1 style={{ color: "#2874f0", textAlign: "center", marginBottom: "20px" }}>
          🛒 Your Cart
        </h1>
  
        {cart.length === 0 ? (
          <p style={{ textAlign: "center", fontSize: "16px" }}>No items in cart</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div
                key={index}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "10px",
                  padding: "15px",
                  marginBottom: "15px",
                  display: "flex",
                  alignItems: "center",
                  gap: "20px",
                  background: "#fff",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                  transition: "transform 0.2s ease",
                }}
                onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "contain",
                    borderRadius: "6px",
                    border: "1px solid #eee",
                  }}
                />
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: "0 0 8px", fontSize: "16px" }}>{item.title}</h3>
                  <p style={{ fontWeight: "bold", margin: 0 }}>₹ {item.price}</p>
                </div>
                <button
                  onClick={() => removeFromCart(index)}
                  style={{
                    background: "#e74c3c",
                    color: "white",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "5px",
                    cursor: "pointer",
                    fontSize: "14px",
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
  
            {/* ✅ Show total price */}
            <div
              style={{
                marginTop: "20px",
                padding: "20px",
                borderTop: "2px solid #2874f0",
                textAlign: "right",
                fontSize: "18px",
                fontWeight: "bold",
                background: "#f9f9f9",
                borderRadius: "8px",
              }}
            >
              Total: ₹ {totalPrice}
            </div>
  
            {/* ✅ Checkout button */}
            <div style={{ textAlign: "right", marginTop: "15px" }}>
              <button
                style={{
                  background: "#2874f0",
                  color: "white",
                  border: "none",
                  padding: "12px 20px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
                onClick={() => alert("Proceeding to checkout...")}
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    );
  }