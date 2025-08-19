let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Actualizar contador carrito
function updateCartCount() {
  const cartCount = document.getElementById("cart-count");
  if (cartCount) {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  }
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Añadir producto
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const id = button.dataset.id;
    const name = button.dataset.name;
    const price = parseInt(button.dataset.price);
    const img = button.dataset.img;
    const stock = parseInt(button.dataset.stock);

    const existing = cart.find(p => p.id === id);
    if (existing) {
      if (existing.quantity < stock) {
        existing.quantity++;
      } else {
        alert("No hay más unidades disponibles");
      }
    } else {
      cart.push({ id, name, price, img, quantity: 1, stock });
    }

    button.disabled = true;
    updateCartCount();
  });
});

// Renderizar carrito
function renderCart() {
  const cartItems = document.getElementById("cart-items");
  if (!cartItems) return;

  cartItems.innerHTML = "";
  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${item.img}" width="60">
      <strong>${item.name}</strong>
      <span>Precio: $${item.price.toLocaleString("es-CO")} COP</span>
      <span>Cantidad: ${item.quantity} / ${item.stock}</span>
      <button onclick="increment(${index})">+</button>
      <button onclick="decrement(${index})">-</button>
      <button onclick="removeItem(${index})">Eliminar</button>
    `;
    cartItems.appendChild(div);
  });

  document.getElementById("total-items").textContent = cart.reduce((s, i) => s + i.quantity, 0);
  document.getElementById("total-price").textContent = cart.reduce((s, i) => s + (i.price * i.quantity), 0).toLocaleString("es-CO");
  updateCartCount();
}

function increment(index) {
  if (cart[index].quantity < cart[index].stock) {
    cart[index].quantity++;
  } else {
    alert("No hay más unidades disponibles");
  }
  renderCart();
}

function decrement(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  } else {
    removeItem(index);
  }
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

// Botón pagar
const checkout = document.getElementById("checkout");
if (checkout) {
  checkout.addEventListener("click", () => {
    alert("Próximamente disponible 🚀");
  });
}

// Inicializar
renderCart();
updateCartCount();
