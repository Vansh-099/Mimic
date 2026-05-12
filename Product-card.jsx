import React, { useState } from "react";

function ProductCard({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);

  function handleAdd() {
    onAddToCart(product);
    setAdded(true);
    setTimeout(function () {
      setAdded(false);
    }, 1500);
  }

  return (
    <div style={styles.card}>
      <div style={{ ...styles.img, background: product.bg }}></div>
      <div style={styles.info}>
        <p style={styles.cat}>{product.category}</p>
        <p style={styles.name}>{product.name}</p>
        <div style={styles.bottom}>
          <span style={styles.price}>
            ₹{product.price.toLocaleString("en-IN")}
            {product.oldPrice && (
              <s style={styles.old}>₹{product.oldPrice.toLocaleString("en-IN")}</s>
            )}
          </span>
          <button
            style={added ? { ...styles.btn, ...styles.btnAdded } : styles.btn}
            onClick={handleAdd}
          >
            {added ? "Added ✓" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    border: "1px solid #e0ddd8",
    borderRadius: "6px",
    overflow: "hidden",
    cursor: "pointer",
  },
  img: {
    width: "100%",
    aspectRatio: "3/4",
    display: "block",
  },
  info: { padding: "1rem" },
  cat: {
    fontSize: "0.7rem",
    color: "#888",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    marginBottom: "4px",
  },
  name: {
    fontWeight: "600",
    fontSize: "0.95rem",
    marginBottom: "8px",
  },
  bottom: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  price: { fontSize: "0.9rem", fontWeight: "500" },
  old: {
    fontSize: "0.75rem",
    color: "#888",
    fontWeight: "400",
    marginLeft: "6px",
  },
  btn: {
    background: "none",
    border: "1px solid #e0ddd8",
    color: "#1c1c1c",
    fontSize: "0.72rem",
    padding: "4px 10px",
    borderRadius: "3px",
    cursor: "pointer",
  },
  btnAdded: {
    background: "#1c1c1c",
    color: "#fff",
    borderColor: "#1c1c1c",
  },
};

export default ProductCard;