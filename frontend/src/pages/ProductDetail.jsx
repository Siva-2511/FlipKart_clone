import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

export default function ProductDetail({ addToCart }) {
  const { id } = useParams(); 
  const [product, setProduct] = useState(null);

  const demoProducts = [
    {
        id: 1,
        title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
        price: 109.95,
        description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
        image: "https://th.bing.com/th/id/OIP.v7GHZ-7hgI7cbOSKXF7tuQHaJx?w=208&h=275&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
       
    },
    {
        id: 2,
        title: "Mens Casual Premium Slim Fit T-Shirts ",
        price: 22.3,
        description: "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.",
        image: "https://th.bing.com/th/id/OIP.q89wglvOKaLzlNh59p0u0AHaJe?w=208&h=267&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
    },
    {
      id: 3,
      title: "Smartphone",
      price: 15000,
      image:
        "https://th.bing.com/th/id/OIP.0C-VuO-_LddSx1yyVg1_fAHaHa?w=189&h=189&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
      description:
        "A sleek smartphone with powerful performance, long battery life, and a vibrant display.",
    },
    {
      id: 4,
      title: "Laptop",
      price: 55000,
      image:
        "https://th.bing.com/th/id/OIP.oPlkXLplxzCk0xBi2G31VwHaEK?w=297&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
      description:
        "A high-performance laptop designed for productivity, gaming, and creative work.",
    },
    {
      id: 5,
      title: "Casual T-Shirt",
      price: 499,
      image:
        "https://th.bing.com/th/id/OIP.QR8f_jvFFezdEdDZ_Nf8RAHaHa?w=208&h=208&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
      description:
        "A comfortable cotton T-shirt perfect for everyday wear with a stylish fit.",
    },
    {
      id: 6,
      title: "Jeans",
      price: 1299,
      image:
        "https://th.bing.com/th/id/OIP.bpG5_Wz2GML5O9ebcDW44wHaJ4?w=208&h=277&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
      description:
        "Durable denim jeans with a modern cut, perfect for casual and semi-formal occasions.",
    },
    {
      id: 7,
      title: "Coffee Maker",
      price: 2999,
      image:
        "https://th.bing.com/th/id/OIP.6yFglW2p0YfJPH3ZiZjzYQHaHa?w=207&h=207&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
      description:
        "Brew rich and aromatic coffee at home with this easy-to-use coffee maker.",
    },
    {
      id: 8,
      title: "Chair",
      price: 1999,
      image:
        "https://th.bing.com/th/id/OIP.RJbxOn9QKIXS-dgZO1-gfQHaHa?w=192&h=192&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
      description:
        "A sturdy and comfortable chair designed to complement your home or office setup.",
    },
  ];

  useEffect(() => {
    const found = demoProducts.find((p) => p.id === parseInt(id));
    setProduct(found || null);
  }, [id]);

  if (!product) {
    return <p style={{ textAlign: "center", marginTop: "20px" }}>Product not found</p>;
  }

  return (
    <div style={{ maxWidth: "800px", margin: "20px auto", padding: "20px" }}>
      <h1 style={{ color: "#2874f0", marginBottom: "20px" }}>{product.title}</h1>
      <img
        src={product.image}
        alt={product.title}
        style={{
          width: "300px",
          height: "300px",
          objectFit: "contain",
          marginBottom: "20px",
          border: "1px solid #ddd",
          borderRadius: "10px",
        }}
      />
      <p style={{ fontSize: "18px", fontWeight: "bold" }}>₹ {product.price}</p>
      <p style={{ marginTop: "10px", fontSize: "16px" }}>{product.description}</p>

      <button
        onClick={() => addToCart(product)}
        style={{
          marginTop: "20px",
          background: "#2874f0",
          color: "white",
          border: "none",
          padding: "12px 20px",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}