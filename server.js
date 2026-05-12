const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

/*const products = [
  { id: 1, name: "Oversized Linen Blazer", category: "Outerwear", price: 4299, oldPrice: 6500 },
  { id: 2, name: "Silk Drape Blouse", category: "Tops", price: 2199, oldPrice: null },
  { id: 3, name: "Wide Leg Trousers", category: "Bottoms", price: 3150, oldPrice: 4500 },
  { id: 4, name: "Wrap Maxi Dress", category: "Dresses", price: 3899, oldPrice: null },
  { id: 5, name: "Knit Cardigan", category: "Tops", price: 2799, oldPrice: 3800 },
  { id: 6, name: "Pleated Midi Skirt", category: "Bottoms", price: 2499, oldPrice: null },
  { id: 7, name: "Linen Co-ord Set", category: "Sets", price: 4599, oldPrice: 6000 },
  { id: 8, name: "Relaxed Chinos", category: "Bottoms", price: 2999, oldPrice: null },
  { id: 9, name: "Structured Tote Bag", category: "Accessories", price: 3299, oldPrice: 4500 },
  { id: 10, name: "Classic White Shirt", category: "Tops", price: 1899, oldPrice: null },
  { id: 11, name: "Denim Jacket", category: "Outerwear", price: 3799, oldPrice: 5000 },
  { id: 12, name: "Floral Wrap Dress", category: "Dresses", price: 3199, oldPrice: null },
];

var users = [];
var orders = [];

app.get("/", function (req, res) {
  res.json({ message: "Welcome to MIMIC API", version: "1.0" });
});

app.get("/api/products", function (req, res) {
  var category = req.query.category;
  if (category) {
    var filtered = products.filter(function (p) {
      return p.category.toLowerCase() === category.toLowerCase();
    });
    return res.json(filtered);
  }
  res.json(products);
});

app.get("/api/products/:id", function (req, res) {
  var id = parseInt(req.params.id);
  var product = products.find(function (p) { return p.id === id; });
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json(product);
});

app.post("/api/signup", function (req, res) {
  var name = req.body.name;
  var email = req.body.email;
  var password = req.body.password;

  if (!name || !email || !password) {
    return res.status(400).json({ error: "All fields are required" });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters" });
  }

  var exists = users.find(function (u) { return u.email === email; });
  if (exists) {
    return res.status(400).json({ error: "Email already registered" });
  }

  var newUser = { id: users.length + 1, name: name, email: email, password: password };
  users.push(newUser);

  res.status(201).json({ message: "Account created successfully", userId: newUser.id });
});

app.post("/api/login", function (req, res) {
  var email = req.body.email;
  var password = req.body.password;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  var user = users.find(function (u) { return u.email === email && u.password === password; });
  if (!user) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  res.json({ message: "Login successful", userId: user.id, name: user.name });
});

app.post("/api/orders", function (req, res) {
  var userId = req.body.userId;
  var items = req.body.items;
  var total = req.body.total;

  if (!items || items.length === 0) {
    return res.status(400).json({ error: "Cart is empty" });
  }

  var order = {
    orderId: "ORD" + Date.now(),
    userId: userId,
    items: items,
    total: total,
    date: new Date().toLocaleDateString("en-IN"),
    status: "Placed",
  };

  orders.push(order);
  res.status(201).json({ message: "Order placed successfully", order: order });
});

app.get("/api/orders/:userId", function (req, res) {
  var userId = parseInt(req.params.userId);
  var userOrders = orders.filter(function (o) { return o.userId === userId; });
  res.json(userOrders);
});

app.listen(PORT, function () {
  console.log("MIMIC server running at http://localhost:" + PORT);
});*/