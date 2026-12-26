// Get all cart items from storage
const getCartItemsFromStorage = () => {
  let cart;
  if (localStorage.getItem("cart") === null) cart = [];
  else cart = JSON.parse(localStorage.getItem("cart"));
  return cart;
};

// Display all cart items in UI
const displayCartItemsInUI = () => {
  const cart = getCartItemsFromStorage();
  cart.forEach((item) => {
    addCartItemToUI(item.title, item.price, item.imageSrc, item.quantity);
  });
  updateCartTotal();
};

const updateQuantityControls = (cartRow, quantity) => {
  const decreaseButton = cartRow.querySelector(
    '.cart-quantity-step[data-quantity-step="-1"]'
  );
  decreaseButton.disabled = quantity <= 1;
};

// Add Cart Item to UI
const addCartItemToUI = (title, price, imageSrc, quantity) => {
  var cartRow = document.createElement("div");
  cartRow.classList.add("cart-row");
  var cartItems = document.getElementsByClassName("cart-items")[0];
  var cartItemNames = cartItems.getElementsByClassName("cart-item-title");
  for (var i = 0; i < cartItemNames.length; i++) {
    if (cartItemNames[i].innerText == title) {
      alert("This item is already added to the cart");
      return;
    }
  }
  var cartRowContents = `
        <div class="cart-item cart-column">
            <img class="cart-item-image" src="${imageSrc}" alt="">
            <div class="cart-item-details">
              <span class="cart-item-title">${title}</span>
              <span class="cart-item-meta">Made fresh to order</span>
            </div>
        </div>
        <span class="cart-price cart-column">${price}</span>
        <div class="cart-quantity cart-column">
            <div class="cart-quantity-controls" role="group" aria-label="Change quantity">
              <button class="cart-quantity-step" type="button" data-quantity-step="-1" aria-label="Decrease quantity" ${Number(quantity) <= 1 ? "disabled" : ""}>−</button>
              <input class="cart-quantity-input" type="number" min="1" step="1" value="${quantity}" aria-label="Quantity">
              <button class="cart-quantity-step" type="button" data-quantity-step="1" aria-label="Increase quantity">+</button>
            </div>
            <button class="btn-danger" type="button" aria-label="Remove item">×</button>
        </div>`;
  cartRow.innerHTML = cartRowContents;
  cartItems.append(cartRow);
  cartRow
    .getElementsByClassName("btn-danger")[0]
    .addEventListener("click", removeCartItem);
  cartRow
    .getElementsByClassName("cart-quantity-input")[0]
    .addEventListener("change", quantityChanged);
  cartRow.querySelectorAll(".cart-quantity-step").forEach((button) => {
    button.addEventListener("click", quantityStepChanged);
  });
  updateQuantityControls(cartRow, Number(quantity));
};

// Remove cart items from UI
const removeCartItemFromUI = (event) => {
  event.currentTarget.closest(".cart-row").remove();
};

const removeCartItemFromStorage = (event) => {
  let cart = getCartItemsFromStorage();
  const cartItem = event.currentTarget.closest(".cart-row");
  const title = cartItem.getElementsByClassName("cart-item-title")[0].innerText;
  cart = cart.filter((item) => item.title !== title);
  localStorage.setItem("cart", JSON.stringify(cart));
  window.dispatchEvent(new Event("cart:updated"));
};

if (document.readyState == "loading") {
  document.addEventListener("DOMContentLoaded", ready);
} else {
  ready();
}

function ready() {
  displayCartItemsInUI();
  var removeCartItemButtons = document.getElementsByClassName("btn-danger");
  for (var i = 0; i < removeCartItemButtons.length; i++) {
    var button = removeCartItemButtons[i];
    button.addEventListener("click", removeCartItem);
  }

  var quantityInputs = document.getElementsByClassName("cart-quantity-input");
  for (var i = 0; i < quantityInputs.length; i++) {
    var input = quantityInputs[i];
    input.addEventListener("change", quantityChanged);
  }

  document
    .getElementsByClassName("btn-purchase")[0]
    .addEventListener("click", purchaseClicked);
}

function purchaseClicked() {
  if (getCartItemsFromStorage().length === 0) return;
  window.location.href = "checkout.html";
}

function removeCartItem(event) {
  removeCartItemFromUI(event);
  removeCartItemFromStorage(event);
  updateCartTotal();
}

function quantityChanged(event) {
  const quantityInput = event.target;
  const cartItem = quantityInput.closest(".cart-row");
  const title = cartItem.getElementsByClassName("cart-item-title")[0].innerText;
  let cart = getCartItemsFromStorage();
  const quantity = Number(quantityInput.value);
  if (!Number.isInteger(quantity) || quantity < 1) {
    const storedItem = cart.find((item) => item.title === title);
    quantityInput.value = storedItem ? storedItem.quantity : 1;
    updateQuantityControls(cartItem, Number(quantityInput.value));
    return;
  }
  updateQuantityControls(cartItem, quantity);
  cart.forEach((item) => {
    if (item.title == title) {
      item.quantity = quantity;
    }
  });
  localStorage.setItem("cart", JSON.stringify(cart));
  window.dispatchEvent(new Event("cart:updated"));
  updateCartTotal();
}

function quantityStepChanged(event) {
  const button = event.currentTarget;
  const cartRow = button.closest(".cart-row");
  const quantityInput = cartRow.querySelector(".cart-quantity-input");
  const step = Number(button.dataset.quantityStep);
  quantityInput.value = Math.max(1, Number(quantityInput.value) + step);
  quantityChanged({ target: quantityInput });
}

function updateCartTotal() {
  const cart = getCartItemsFromStorage();
  let total = 0;

  cart.forEach((item) => {
    // Remove any non-numeric characters (e.g., "$", ",") to get the numeric value of the price
    const price = parseFloat(String(item.price).replace(/[^0-9.-]+/g, ""));
    total += price * Number(item.quantity);
  });

  // Format the total with commas
  const formattedTotal = total.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  document.getElementsByClassName("cart-total-price")[0].innerText = "₦" + formattedTotal;
  const cartSection = document.getElementById("cart");
  const isEmpty = cart.length === 0;
  const itemCount = cart.reduce((count, item) => count + Number(item.quantity), 0);
  cartSection.classList.toggle("is-empty", isEmpty);
  document.querySelector(".cart-table-header").hidden = isEmpty;
  document.querySelector(".cart-empty").hidden = !isEmpty;
  document.querySelector(".cart-item-count").innerText =
    itemCount + (itemCount === 1 ? " item" : " items");
  document.querySelector(".btn-purchase").disabled = isEmpty;
}
