import { Request, Response } from "express";
import * as orderService from "./order.service";
import { OrderStatus } from "./order.model";

export const createOrder = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;

    const order = await orderService.createOrderFromCart(userId);

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getMyOrders = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;

    const orders = await orderService.getMyOrders(userId);

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getAllOrders = async (req: Request, res: Response) => {
  try {
    const orders = await orderService.getAllOrders();
    res.status(200).json({
      message: "All orders fetched successfully",
      orders,
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  try {
    const orderId = req.params.id as string;
    const { status } = req.body as { status: OrderStatus };
    const updatedOrder = await orderService.updateOrderStatus(orderId, status);
    res.status(200).json({
      message: "Order status updated successfully",
      order: updatedOrder,
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
