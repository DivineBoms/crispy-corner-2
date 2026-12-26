// Get all cart items from storage
const getCartItemsFromStorage = () => {
  let cart;
  if (localStorage.getItem("cart") === null) cart = [];
  else cart = JSON.parse(localStorage.getItem("cart"));
  return cart;
};

if (document.readyState == "loading") {
  document.addEventListener("DOMContentLoaded", ready);
} else {
  ready();
}

function ready() {
  var addToCartButtons = document.getElementsByClassName("buy");
  for (var i = 0; i < addToCartButtons.length; i++) {
    var button = addToCartButtons[i];
    button.addEventListener("click", addToCartClicked);
  }
}

const showCartPopup = (title, price, imageSrc, wasAdded) => {
  const content = document.createElement("div");
  content.className = "cart-added-content";

  const item = document.createElement("div");
  item.className = "cart-added-item";

  const image = document.createElement("img");
  image.className = "cart-added-image";
  image.src = imageSrc;
  image.alt = "";

  const details = document.createElement("div");
  details.className = "cart-added-details";

  const status = document.createElement("span");
  status.className = "cart-added-status";
  const statusIcon = document.createElement("i");
  statusIcon.className = wasAdded
    ? "fa-solid fa-circle-check"
    : "fa-solid fa-circle-info";
  statusIcon.setAttribute("aria-hidden", "true");
  status.append(
    statusIcon,
    document.createTextNode(wasAdded ? " Added" : " Already in cart")
  );

  const itemName = document.createElement("strong");
  itemName.className = "cart-added-name";
  itemName.textContent = title;

  const itemPrice = document.createElement("span");
  itemPrice.className = "cart-added-price";
  itemPrice.textContent = price;

  details.append(status, itemName, itemPrice);
  item.append(image, details);

  const message = document.createElement("p");
  message.className = "cart-added-note";
  message.textContent = wasAdded
    ? "Your item is in the cart. Keep browsing or review your order."
    : "You can update its quantity from your cart.";
  content.append(item, message);

  swal({
    title: wasAdded ? "Added to your cart" : "Already in your cart",
    content,
    className: "cart-added-popup",
    buttons: {
      cancel: {
        text: "Keep browsing",
        value: null,
        visible: true,
        className: "cart-added-continue",
      },
      confirm: {
        text: "View cart",
        value: "view-cart",
        className: "cart-added-view",
      },
    },
  }).then((action) => {
    if (action === "view-cart") {
      window.location.href = "cart.html";
    }
  });
};

function addToCartClicked(event) {
  event.preventDefault();
  const shopItem = event.currentTarget.closest(".receipe-item");
  var title = shopItem
    .getElementsByClassName("shop-item-title")[0]
    .textContent.trim();
  var price = shopItem
    .getElementsByClassName("shop-item-price")[0]
    .textContent.trim();
  var imageSrc = shopItem.getElementsByClassName("shop-item-image")[0].src;
  var quantity = 1;
  
  const wasAdded = addCartItemToStorage(title, price, imageSrc, quantity);
  showCartPopup(title, price, imageSrc, wasAdded);
}

const addCartItemToStorage = (title, price, imageSrc, quantity) => {
  let cart = getCartItemsFromStorage();
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].title == title) {
      return false;
    }
  }
  const item = { title, price, imageSrc, quantity };
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  window.dispatchEvent(new Event("cart:updated"));
  return true;
};
