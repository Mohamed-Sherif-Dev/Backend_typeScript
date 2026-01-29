import Cart from "./cart.models";
import Product from "../products/product.model";

export const addToCart = async (
  userId: string,
  productId: string,
  quantity: number,
) => {
  if (quantity < 1) {
    throw new Error("Quantity must be at least 1");
  }

  const product = await Product.findById(productId);
  if (!product || !product.isActive) {
    throw new Error("Product not found or inactive");
  }

  if (product.stock < quantity) {
    throw new Error("Insufficient stock for the requested product");
  }

  let cart = await Cart.findOne({ user: userId });

  if (!cart) {
    cart = await Cart.create({
      user: userId,
      items: [{ product: product._id, quantity, price: product.price }],
      totalPrice: product.price * quantity,
    });
    return cart;
  }
  const itemIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId,
  );

  if (itemIndex > -1) {
    const newQuantity = cart.items[itemIndex].quantity + quantity;
    if (product.stock < newQuantity) {
      throw new Error("Insufficient stock for the requested product");
    }
    cart.items[itemIndex].quantity = newQuantity;
  } else {
    cart.items.push({ product: product._id, quantity, price: product.price });
  }

  cart.totalPrice = cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  await cart.save();
  return cart;
};

export const getMyCart = async (userId: string) => {
  const cart = await Cart.findOne({ user: userId }).populate(
    "items.product",
    "name price image",
  );
  if (!cart) {
    return {
      items: [],
      totalPrice: 0,
    };
  }
  return cart;
};

export const updateCartItem = async (
  userId: string,
  productId: string,
  quantity: number,
) => {
  if (quantity < 1) {
    throw new Error("Quantity must be at least 1");
  }

  const cart = await Cart.findOne({ user: userId });
  if (!cart) {
    throw new Error("Cart not found");
  }

  const itemIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId,
  );

  if (itemIndex === -1) {
    throw new Error("Item not found in the cart");
  }

  const product = await Product.findById(productId);
  if (!product) throw new Error("Product not found");

  cart.items[itemIndex].quantity = quantity;

  cart.items[itemIndex].price = product.price;

  cart.totalPrice = cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  await cart.save();
  return cart;
};

export const removeItemFromCart = async (userId: string, productId: string) => {
  const cart = await Cart.findOne({ user: userId });

  if (!cart) throw new Error("Cart not found");

  cart.items.pull({ product: productId });
  await cart.save();
  return cart;
};

export const clearCart = async (userId: string) => {
  const cart = await Cart.findOne({ user: userId });
  if (!cart) {
    throw new Error("Cart not found");
  }

  cart.items.splice(0, cart.items.length);
  cart.totalPrice = 0;
  await cart.save();
  return cart;
};
