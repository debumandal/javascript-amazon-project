import { deliveryOptions } from "./deliveryOption.js";

export let cart;

loadFromStorage();

export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem("cart"));

  if (!cart) {
    cart = [
      {
        productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        quantity: 2,
        deliveryOptionId: 1,
      },
      {
        productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        quantity: 1,
        deliveryOptionId: 2,
      },
    ];
  }
}

function saveToStorage() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function addToCart(productId, quantity) {
  let matchingItems;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItems = cartItem;
    }
  });

  if (matchingItems) {
    matchingItems.quantity += quantity;
  } else {
    cart.push({
      productId,
      quantity,
      deliveryOptionId: 1,
    });
  }
  saveToStorage();
}

export function removeFromCart(productId) {
  const newCart = [];

  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
    }
  });

  if (newCart.length !== cart.length) {
    cart = newCart;
    saveToStorage();
  }
}

export function calculateCartQuantity() {
  let cartQuantity = 0;

  cart.forEach((item) => {
    cartQuantity += item.quantity;
  });
  return cartQuantity;
}

export function updateQuantity(productId, newQuantity) {
  let matchingItem;
  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });
  matchingItem.quantity = newQuantity;
  saveToStorage();
}

export function updateDeliveryOption(productId, deliveryOptionId) {
  let matchingItems;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItems = cartItem;
    }
  });

  if (!matchingItems) {
    return;
  }

  const isValidDeliveryOption = deliveryOptions.some((option) => {
    return option.id === Number(deliveryOptionId);
  });

  if (!isValidDeliveryOption) {
    return;
  }

  matchingItems.deliveryOptionId = Number(deliveryOptionId);

  saveToStorage();
}
