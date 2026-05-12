import React, { useState, useEffect } from "react";

function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [promoMsg, setPromoMsg] = useState("");

  useEffect(function () {
    var saved = localStorage.getItem("mimicCart");
    if (saved) {
      setCartItems(JSON.parse(saved));
    }
  }, []);

  useEffect(function () {
    localStorage.setItem("mimicCart", JSON.stringify(cartItems));
  }, [cartItems]);

  function increment(key) {
    setCartItems(function (prev) {
      return prev.map(function (item) {
        return item.key === key ? { ...item, qty: item.qty + 1 } : item;
      });
    });
  }

  function decrement(key) {
    setCartItems(function (prev) {
      return prev
        .map(function (item) {
          return item.key === key ? { ...item, qty: item.qty - 1 } : item;
        })
        .filter(function (item) {
          return item.qty > 0;
        });
    });
  }

  function removeItem(key) {
    setCartItems(function (prev) {
      return prev.filter(function (item) { return item.key !== key; });
    });
  }

  function applyPromo() {
    if (promoCode.toUpperCase() === "MIMIC40") {
      setDiscount(0.4);
      setPromoMsg("40% discount applied!");
    } else if (promoCode.toUpperCase() === "MIMIC10") {
      setDiscount(0.1);
      setPromoMsg("10% discount applied!");
    } else {
      setDiscount(0);
      setPromoMsg("Invalid promo code.");
    }
  }

  var subtotal = cartItems.reduce(function (sum, item) {
    return sum + item.price * item.qty;
  }, 0);
  var shipping = subtotal >= 999 ? 0 : 99;
  var discountAmt = Math.round(subtotal * discount);
  var total = subtotal - discountAmt + shipping;

  if (cartItems.length === 0) {
    return (
      <div style={styles.empty}>
        <p>Your cart is empty.</p>
        <button style={styles.btnDark}>Start Shopping</button>
      </div>
    );
  }

  return (
    <div style={styles.wrap}>
      <div>
        <h2 style={styles.title}>Your Cart</h2>
        {cartItems.map(function (item) {
          return (
            <div key={item.key} style={styles.item}>
              <div style={{ ...styles.itemImg, background: item.bg }}></div>
              <div style={styles.itemInfo}>
                <p style={styles.itemName}>{item.name}</p>
                <p style={styles.itemCat}>{item.category}</p>
                <p style={styles.itemPrice}>
                  ₹{(item.price * item.qty).toLocaleString("en-IN")}
                </p>
              </div>
              <div style={styles.itemActions}>
                <button style={styles.qtyBtn} onClick={function () { decrement(item.key); }}>−</button>
                <span style={styles.qtyVal}>{item.qty}</span>
                <button style={styles.qtyBtn} onClick={function () { increment(item.key); }}>+</button>
                <button style={styles.removeBtn} onClick={function () { removeItem(item.key); }}>Remove</button>
              </div>
            </div>
          );
        })}
      </div>

      <div style={styles.summary}>
        <h3 style={styles.sumTitle}>Order Summary</h3>
        <div style={styles.sumRow}><span>Subtotal</span><span>₹{subtotal.toLocaleString("en-IN")}</span></div>
        {discount > 0 && (
          <div style={styles.sumRow}><span>Discount</span><span style={{ color: "green" }}>-₹{discountAmt.toLocaleString("en-IN")}</span></div>
        )}
        <div style={styles.sumRow}><span>Shipping</span><span>{shipping === 0 ? "Free" : "₹99"}</span></div>
        <div style={{ ...styles.sumRow, ...styles.sumTotal }}><span>Total</span><span>₹{total.toLocaleString("en-IN")}</span></div>
        <div style={styles.promoRow}>
          <input
            style={styles.promoInput}
            type="text"
            placeholder="Promo code"
            value={promoCode}
            onChange={function (e) { setPromoCode(e.target.value); }}
          />
          <button style={styles.promoBtn} onClick={applyPromo}>Apply</button>
        </div>
        {promoMsg && (
          <p style={{ fontSize: "0.75rem", color: discount > 0 ? "green" : "#e74c3c" }}>{promoMsg}</p>
        )}
        <button style={styles.checkoutBtn}>Proceed to Checkout</button>
      </div>
    </div>
  );
}

const styles = {
  wrap: { padding: "2rem 5%", display: "grid", gridTemplateColumns: "1fr 360px", gap: "2rem", alignItems: "start" },
  title: { fontFamily: "Syne, sans-serif", fontSize: "1.8rem", fontWeight: "700", marginBottom: "1.5rem" },
  empty: { textAlign: "center", padding: "5rem 0" },
  item: { display: "flex", gap: "1rem", alignItems: "center", background: "#fff", border: "1px solid #e0ddd8", borderRadius: "6px", padding: "1rem", marginBottom: "0.8rem" },
  itemImg: { width: "75px", height: "95px", borderRadius: "4px", flexShrink: "0" },
  itemInfo: { flex: "1" },
  itemName: { fontWeight: "600", fontSize: "0.9rem", marginBottom: "2px" },
  itemCat: { fontSize: "0.72rem", color: "#888", textTransform: "uppercase", marginBottom: "4px" },
  itemPrice: { fontSize: "0.88rem", fontWeight: "500" },
  itemActions: { display: "flex", alignItems: "center", gap: "6px" },
  qtyBtn: { width: "28px", height: "28px", border: "1px solid #e0ddd8", background: "none", borderRadius: "3px", cursor: "pointer", fontSize: "1rem" },
  qtyVal: { fontSize: "0.85rem", fontWeight: "500", minWidth: "18px", textAlign: "center" },
  removeBtn: { background: "none", border: "none", color: "#888", cursor: "pointer", fontSize: "0.72rem" },
  summary: { background: "#fff", border: "1px solid #e0ddd8", borderRadius: "8px", padding: "1.5rem", position: "sticky", top: "84px" },
  sumTitle: { fontFamily: "Syne, sans-serif", fontSize: "1rem", fontWeight: "700", marginBottom: "1.2rem" },
  sumRow: { display: "flex", justifyContent: "space-between", fontSize: "0.84rem", marginBottom: "0.6rem", color: "#888" },
  sumTotal: { fontSize: "0.95rem", fontWeight: "600", color: "#1c1c1c", paddingTop: "0.8rem", borderTop: "1px solid #e0ddd8", marginTop: "4px" },
  promoRow: { display: "flex", gap: "6px", margin: "1rem 0" },
  promoInput: { flex: "1", border: "1px solid #e0ddd8", borderRadius: "4px", padding: "6px 9px", fontSize: "0.8rem", background: "#f7f5f2", outline: "none" },
  promoBtn: { background: "#1c1c1c", color: "#fff", border: "none", padding: "6px 12px", borderRadius: "4px", fontSize: "0.76rem", cursor: "pointer" },
  checkoutBtn: { width: "100%", background: "#1c1c1c", color: "#fff", border: "none", padding: "0.9rem", borderRadius: "4px", fontSize: "0.86rem", fontWeight: "500", cursor: "pointer", marginTop: "4px" },
  btnDark: { background: "#1c1c1c", color: "#fff", padding: "0.75rem 1.8rem", borderRadius: "4px", border: "none", fontSize: "0.85rem", cursor: "pointer", marginTop: "1rem" },
};

export default CartPage;