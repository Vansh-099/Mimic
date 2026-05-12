class Product {
  constructor(id, name, category, price, oldPrice) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.price = price;
    this.oldPrice = oldPrice;
  }

  getDiscount() {
    if (!this.oldPrice) return 0;
    return Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
  }

  getFormattedPrice() {
    return "₹" + this.price.toLocaleString("en-IN");
  }

  getSummary() {
    return this.name + " (" + this.category + ") - " + this.getFormattedPrice();
  }
}

class CartItem {
  constructor(product, size, qty) {
    this.product = product;
    this.size = size || "Free";
    this.qty = qty || 1;
  }

  getTotal() {
    return this.product.price * this.qty;
  }

  increment() {
    this.qty++;
  }

  decrement() {
    if (this.qty > 1) {
      this.qty--;
      return true;
    }
    return false;
  }
}

class Cart {
  constructor() {
    this.items = [];
    this.discountPercent = 0;
  }

  addItem(product, size) {
    var key = product.id + "-" + (size || "Free");
    var existing = this.items.find(function(i) { return i.product.id + "-" + i.size === key; });
    if (existing) {
      existing.increment();
    } else {
      this.items.push(new CartItem(product, size, 1));
    }
  }

  removeItem(productId, size) {
    var key = productId + "-" + (size || "Free");
    this.items = this.items.filter(function(i) { return i.product.id + "-" + i.size !== key; });
  }

  getSubtotal() {
    return this.items.reduce(function(sum, item) { return sum + item.getTotal(); }, 0);
  }

  getShipping() {
    return this.getSubtotal() >= 999 ? 0 : 99;
  }

  getDiscountAmount() {
    return Math.round(this.getSubtotal() * this.discountPercent);
  }

  getTotal() {
    return this.getSubtotal() - this.getDiscountAmount() + this.getShipping();
  }

  applyPromo(code) {
    var codes = { "MIMIC40": 0.4, "MIMIC10": 0.1 };
    if (codes[code]) {
      this.discountPercent = codes[code];
      return true;
    }
    return false;
  }

  getTotalItems() {
    return this.items.reduce(function(sum, item) { return sum + item.qty; }, 0);
  }

  clear() {
    this.items = [];
    this.discountPercent = 0;
  }
}

class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.cart = new Cart();
    this.orders = [];
  }

  placeOrder() {
    if (this.cart.items.length === 0) return null;
    var order = new Order(this.cart.items, this.cart.getTotal());
    this.orders.push(order);
    this.cart.clear();
    return order;
  }

  getOrderCount() {
    return this.orders.length;
  }
}

class Order {
  constructor(items, total) {
    this.orderId = "ORD" + Date.now();
    this.items = items.slice();
    this.total = total;
    this.date = new Date().toLocaleDateString("en-IN");
    this.status = "Placed";
  }

  getSummary() {
    return "Order " + this.orderId + " | ₹" + this.total.toLocaleString("en-IN") + " | " + this.status;
  }
}

var blazer = new Product(1, "Oversized Linen Blazer", "Outerwear", 4299, 6500);
var blouse = new Product(2, "Silk Drape Blouse", "Tops", 2199, null);
var trousers = new Product(3, "Wide Leg Trousers", "Bottoms", 3150, 4500);

console.log(blazer.getSummary());
console.log("Discount on blazer: " + blazer.getDiscount() + "%");

var vansh = new User("Vansh", "vansh@email.com");
vansh.cart.addItem(blazer, "M");
vansh.cart.addItem(blouse, "S");
vansh.cart.addItem(trousers, "L");

console.log("Cart items: " + vansh.cart.getTotalItems());
console.log("Subtotal: ₹" + vansh.cart.getSubtotal().toLocaleString("en-IN"));

vansh.cart.applyPromo("MIMIC40");
console.log("Total after promo: ₹" + vansh.cart.getTotal().toLocaleString("en-IN"));

var order = vansh.placeOrder();
console.log(order.getSummary());
console.log("Total orders placed by " + vansh.name + ": " + vansh.getOrderCount());
