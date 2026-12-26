const readCheckoutCart = () => {
  const storedCart = localStorage.getItem("cart");
  return storedCart === null ? [] : JSON.parse(storedCart);
};

const formatCheckoutPrice = (price) =>
  "₦" +
  price.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const renderCheckoutSummary = () => {
  const cart = readCheckoutCart();
  const checkoutLayout = document.querySelector(".checkout-layout");
  const emptyState = document.querySelector(".checkout-empty");
  const itemsContainer = document.getElementById("checkout-order-items");
  const itemCountElement = document.getElementById("checkout-item-count");
  const totalElement = document.getElementById("checkout-total");
  const form = document.getElementById("checkout-form");

  itemsContainer.replaceChildren();

  let total = 0;
  let itemCount = 0;

  cart.forEach((item) => {
    const quantity = Number(item.quantity);
    const unitPrice = parseFloat(String(item.price).replace(/[^0-9.-]+/g, ""));
    const lineTotal = unitPrice * quantity;
    total += lineTotal;
    itemCount += quantity;

    const row = document.createElement("div");
    row.className = "checkout-order-item";

    const image = document.createElement("img");
    image.className = "checkout-order-image";
    image.src = item.imageSrc;
    image.alt = "";

    const details = document.createElement("div");
    details.className = "checkout-order-details";

    const title = document.createElement("span");
    title.className = "checkout-order-title";
    title.textContent = item.title;

    const quantityLabel = document.createElement("span");
    quantityLabel.className = "checkout-order-quantity";
    quantityLabel.textContent = "Qty " + quantity;

    const price = document.createElement("strong");
    price.className = "checkout-order-price";
    price.textContent = formatCheckoutPrice(lineTotal);

    details.append(title, quantityLabel);
    row.append(image, details, price);
    itemsContainer.append(row);
  });

  const hasItems = cart.length > 0;
  checkoutLayout.hidden = !hasItems;
  emptyState.hidden = hasItems;
  itemCountElement.textContent =
    itemCount + (itemCount === 1 ? " item" : " items");
  totalElement.textContent = formatCheckoutPrice(total);

  if (!hasItems) {
    form.reset();
    document.getElementById("checkout-promo-code").value = "";
    document.getElementById("checkout-promo-feedback").hidden = true;
  }
};

const updateCheckoutFulfillment = () => {
  const fulfillment = document.querySelector(
    'input[name="fulfillment"]:checked'
  ).value;
  const addressFields = document.getElementById("checkout-address-fields");
  const addressInputs = addressFields.querySelectorAll("input");
  const pickupPayment = document.querySelector(
    'input[name="payment"][value="pay-on-pickup"]'
  );
  const isDelivery = fulfillment === "delivery";

  addressFields.hidden = !isDelivery;
  addressInputs.forEach((input) => {
    input.required = isDelivery && input.id !== "checkout-postcode";
  });
  pickupPayment.disabled = isDelivery;
  if (isDelivery && pickupPayment.checked) {
    document.querySelector(
      'input[name="payment"][value="cash-on-delivery"]'
    ).checked = true;
  }
  updateCheckoutPaymentFields();
};

const updateCheckoutPaymentFields = () => {
  const selectedPayment = document.querySelector(
    'input[name="payment"]:checked'
  );
  const cardFields = document.getElementById("checkout-card-fields");
  const applePayPanel = document.getElementById("checkout-apple-panel");
  const isCreditCard =
    selectedPayment !== null && selectedPayment.value === "credit-card";
  const isApplePay =
    selectedPayment !== null && selectedPayment.value === "apple-pay";

  cardFields.hidden = !isCreditCard;
  applePayPanel.hidden = !isApplePay;
  cardFields.querySelectorAll("input").forEach((input) => {
    input.required = isCreditCard;
    if (!isCreditCard) input.value = "";
  });
};

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("checkout-form");
  const feedback = document.querySelector(".checkout-feedback");
  const cardNumberInput = document.getElementById("checkout-card-number");
  const cardExpiryInput = document.getElementById("checkout-card-expiry");
  const applePayButton = document.getElementById("checkout-apple-pay-button");
  const promoInput = document.getElementById("checkout-promo-code");
  const promoApplyButton = document.getElementById("checkout-promo-apply");
  const promoFeedback = document.getElementById("checkout-promo-feedback");

  renderCheckoutSummary();
  updateCheckoutFulfillment();

  document
    .querySelectorAll('input[name="fulfillment"]')
    .forEach((input) => input.addEventListener("change", updateCheckoutFulfillment));
  document
    .querySelectorAll('input[name="payment"]')
    .forEach((input) => input.addEventListener("change", updateCheckoutPaymentFields));

  cardNumberInput.addEventListener("input", () => {
    const digits = cardNumberInput.value.replace(/\D/g, "").slice(0, 19);
    cardNumberInput.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  });

  cardExpiryInput.addEventListener("input", () => {
    const digits = cardExpiryInput.value.replace(/\D/g, "").slice(0, 4);
    cardExpiryInput.value =
      digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
  });

  applePayButton.addEventListener("click", () => {
    feedback.hidden = false;
    feedback.textContent =
      "Apple Pay is not connected yet. No payment has been processed.";
  });

  const showPromoNotice = () => {
    promoFeedback.hidden = false;
    promoFeedback.textContent = promoInput.value.trim()
      ? "Promo code checking is not connected yet. No discount has been applied."
      : "Enter a promo code first.";
  };

  promoApplyButton.addEventListener("click", showPromoNotice);
  promoInput.addEventListener("input", () => {
    promoFeedback.hidden = true;
  });
  promoInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      showPromoNotice();
    }
  });

  window.addEventListener("storage", renderCheckoutSummary);
  window.addEventListener("cart:updated", renderCheckoutSummary);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.hidden = false;
    feedback.textContent =
      "Your details are valid, but online order submission is not connected yet. Your cart is still saved.";
  });
});
