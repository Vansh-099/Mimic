var products = [
  { id: 1, name: "Oversized Linen Blazer", cat: "Outerwear", price: 4299, oldPrice: 6500, bg: "linear-gradient(160deg,#d4c4a8,#9a8470)" },
  { id: 2, name: "Silk Drape Blouse", cat: "Tops", price: 2199, oldPrice: null, bg: "linear-gradient(160deg,#b8ccd4,#7a9aaa)" },
  { id: 3, name: "Wide Leg Trousers", cat: "Bottoms", price: 3150, oldPrice: 4500, bg: "linear-gradient(160deg,#d4b8a8,#a07060)" },
  { id: 4, name: "Wrap Maxi Dress", cat: "Dresses", price: 3899, oldPrice: null, bg: "linear-gradient(160deg,#c8d4c0,#7a9070)" },
  { id: 5, name: "Knit Cardigan", cat: "Tops", price: 2799, oldPrice: 3800, bg: "linear-gradient(160deg,#e0d0c0,#b09080)" },
  { id: 6, name: "Pleated Midi Skirt", cat: "Bottoms", price: 2499, oldPrice: null, bg: "linear-gradient(160deg,#c8c0d8,#8878a0)" },
  { id: 7, name: "Linen Co-ord Set", cat: "Sets", price: 4599, oldPrice: 6000, bg: "linear-gradient(160deg,#d8e0c8,#90a870)" },
  { id: 8, name: "Relaxed Chinos", cat: "Bottoms", price: 2999, oldPrice: null, bg: "linear-gradient(160deg,#d0c8b8,#908070)" },
  { id: 9, name: "Structured Tote Bag", cat: "Accessories", price: 3299, oldPrice: 4500, bg: "linear-gradient(160deg,#c0b8a8,#807060)" },
  { id: 10, name: "Classic White Shirt", cat: "Tops", price: 1899, oldPrice: null, bg: "linear-gradient(160deg,#e8e4dc,#c0b8ac)" },
  { id: 11, name: "Denim Jacket", cat: "Outerwear", price: 3799, oldPrice: 5000, bg: "linear-gradient(160deg,#b8c8d8,#607888)" },
  { id: 12, name: "Floral Wrap Dress", cat: "Dresses", price: 3199, oldPrice: null, bg: "linear-gradient(160deg,#e0c8c0,#c09080)" }
];

function getCart() {
  try { return JSON.parse(localStorage.getItem("mimicCart")) || []; }
  catch(e) { return []; }
}

function saveCart(cart) {
  localStorage.setItem("mimicCart", JSON.stringify(cart));
}

function addToCart(productId, size) {
  var cart = getCart();
  var product = products.find(function(p) { return p.id === productId; });
  if (!product) return;
  var key = productId + "-" + (size || "Free");
  var existing = cart.find(function(i) { return i.key === key; });
  if (existing) { existing.qty += 1; }
  else { cart.push({ key: key, productId: productId, size: size || "Free", qty: 1 }); }
  saveCart(cart);
  updateCartCount();
  showToast(product.name + " added to cart!");
}

function updateCartCount() {
  var cart = getCart();
  var total = cart.reduce(function(sum, i) { return sum + i.qty; }, 0);
  var el = document.getElementById("cartCount");
  if (!el) return;
  if (total > 0) { el.textContent = total; el.classList.remove("hidden"); }
  else { el.classList.add("hidden"); }
}

function showToast(msg) {
  var toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(function() { toast.classList.remove("show"); }, 2500);
}

document.addEventListener("DOMContentLoaded", function() {
  document.getElementById("hamburger").addEventListener("click", function() {
    document.getElementById("mobileMenu").classList.add("open");
  });
  document.getElementById("mobileClose").addEventListener("click", function() {
    document.getElementById("mobileMenu").classList.remove("open");
  });
  updateCartCount();

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(function(el) { observer.observe(el); });
});