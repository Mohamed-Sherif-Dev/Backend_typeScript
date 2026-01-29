import { Request, Response } from "express";
import * as cartService from "./cart.service";

export const addToCartuser = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { productId, quantity } = req.body;
    const cart = await cartService.addToCart(userId, productId, quantity);
    res.status(200).json(cart);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

export const getmyCart = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const cart = await cartService.getMyCart(userId);
    res.status(200).json(cart);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

export const updateCartItems = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user!.id;
    const { productId, quantity } = req.body;
    const cart = await cartService.updateCartItem(userId, productId, quantity);
    res.status(200).json(cart);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

export const removeCartItem = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user!.id;
    const productId = req.params.productId as string;

    const cart = await cartService.removeItemFromCart(userId, productId);

    res.status(200).json(cart);
  } catch (error) {
    res.status(400).json({
      message: (error as Error).message,
    });
  }
};


export const clearCartItems = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user!.id;
    const cart = await cartService.clearCart(userId);
    res.status(200).json(cart);
  } catch (error) {
    res.status(400).json({
      message: (error as Error).message,
    });
  }
};
