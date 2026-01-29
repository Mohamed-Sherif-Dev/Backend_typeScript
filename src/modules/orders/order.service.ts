import Order, { OrderStatus } from "./order.model";
import Cart from "../cart/cart.models";
import { Types } from "mongoose";




export const createOrderFromCart = async (userId: Types.ObjectId) => {
  // Get user cart
  const cart = await Cart.findOne({ user: userId }).populate(
    "items.product",
    "price",
  );

  if (!cart || cart.items.length === 0) {
    throw new Error("Cart is empty");
  }

  // Perpare order items
  const orderItems = cart.items.map((item: any) => ({
    product: item.product._id,
    quantity: item.quantity,
    price: item.product.price,
  }));

  // create order
  const order = await Order.create({
    user: userId,
    items: orderItems,
    totalPrice: cart.totalPrice,
  });

  await Cart.updateOne(
    { _id: cart._id },
    { $set: { items: [], totalPrice: 0 } },
  );

  return order;
};

export const getMyOrders = async (userId: Types.ObjectId) => {
  const orders = await Order.find({ user: userId })
    .populate("items.product", "name price image")
    .sort({ createdAt: -1 });

  return orders;
};

export const getAllOrders = async () => {
  const orders = await Order.find()
    .populate("user", "name email")
    .populate("items.product", "name price image")
    .sort({ createdAt: -1 });

  return orders;
};

export const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
  const order = await Order.findById(orderId);
  if (!order) {
    throw new Error("Order not found");
  }
  order.status = status;

  if (status === "paid") {
    order.paidAt = new Date();
  } else if (status === "shipped") {
    order.shippedAt = new Date();
  } else if (status === "delivered") {
    order.deliveredAt = new Date();
  } else if (status === "cancelled") {
    order.deliveredAt = undefined;
    order.shippedAt = undefined;
    order.paidAt = undefined;
  }

  await order.save();
  return order;
};
