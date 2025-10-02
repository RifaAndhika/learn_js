// Base class (Abstraction)
class Item {
  constructor(name, price) {
    if (new.target === Item) {
      throw new Error("Item is abstract and cannot be instantiated directly!");
    }
    this.name = name;
    this.price = price;
  }

  getInfo() {
    throw new Error("Subclass must implement getInfo()");
  }
}

// Product (Inheritance)
class Product extends Item {
  constructor(name, price, image) {
    super(name, price);
    this.image = image;
  }

  // Polymorphism
  getInfo() {
    return `${this.name} - $${this.price}`;
  }
}

// ShoppingCart (Encapsulation)
class ShoppingCart {
  #items = []; // sekarang bentuknya { product, qty }

  addItem(product) {
    const existing = this.#items.find(item => item.product.name === product.name);
    if (existing) {
      existing.qty += 1;
    } else {
      this.#items.push({ product, qty: 1 });
    }
    this.renderCart();
  }

  removeItem(productName) {
    const index = this.#items.findIndex(item => item.product.name === productName);
    if (index !== -1) {
      this.#items.splice(index, 1);
    }
    this.renderCart();
  }

  getTotal() {
    return this.#items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  }

  getCount() {
    return this.#items.reduce((sum, item) => sum + item.qty, 0);
  }

  renderCart() {
    const cartItemsContainer = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    cartItemsContainer.innerHTML = "";

    this.#items.forEach(item => {
      const li = document.createElement("li");
      li.textContent = `${item.product.name} x${item.qty} - $${item.product.price * item.qty}`;

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "x";
      removeBtn.onclick = () => this.removeItem(item.product.name);

      li.appendChild(removeBtn);
      cartItemsContainer.appendChild(li);
    });

    cartCount.textContent = this.getCount();
    cartTotal.textContent = `Total: $${this.getTotal()}`;
  }

  toggleCart() {
    const sidebar = document.getElementById("cart-sidebar");
    const overlay = document.getElementById("overlay");

    sidebar.classList.toggle("open");
    overlay.classList.toggle("show");
  }

  closeCart() {
    document.getElementById("cart-sidebar").classList.remove("open");
    document.getElementById("overlay").classList.remove("show");
  }
}


// ----------------------------------
// Inisialisasi
const shoppingCart = new ShoppingCart();

// Daftar produk (beberapa item)
const products = [
  new Product("Arabica Coffee", 25, "images/arabica.jpg"),
  new Product("Robusta Coffee", 20, "images/robusta.jpg"),
  new Product("Dark Chocolate", 15, "images/arabica.jpg"),
  new Product("Cappuccino Mug", 12, "images/dc.jpg"),
  new Product("Espresso Shot", 8, "images/robusta.jpg"),
  new Product("Latte Glass", 10, "images/dc.jpg"),
];

// Render produk
const productList = document.getElementById("product-list");
products.forEach(product => {
  const card = document.createElement("div");
  card.className = "product-card";

  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>$${product.price}</p>
  `;

  const btn = document.createElement("button");
  btn.textContent = "Add to Cart";
  btn.onclick = () => shoppingCart.addItem(product);

  card.appendChild(btn);
  productList.appendChild(card);
});

// Event listener
document.getElementById("cart-btn").onclick = () => shoppingCart.toggleCart();
document.getElementById("overlay").onclick = () => shoppingCart.closeCart();
