import { Request, Response } from "express";

import * as productService from "./product.service";

export const createProduct = async (req: Request, res: Response) => {
  try {
    const product = await productService.createProduct(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const products = await productService.getAllProducts();

    const productcount = products.length;
    res.status(200).json({ products, productcount });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getOne = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const product = await productService.getProductById(id);
    console.log("ID", req.params.id);
    res.status(200).json(product);
  } catch (error) {
    res.status(404).json({ message: (error as Error).message });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const product = await productService.updateProduct(
      req.params.id as string,
      req.body,
    );
    res.status(200).json(product);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

export const removeProdects = async (req: Request, res: Response) => {
  try {
     await productService.deleteProdects(
      req.params.id as string,
    );
    res.status(204).send(
    );
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};


export const getAllserach = async (req: Request, res: Response) => {
  try {
    const products = await productService.getAllProduactSerch(req.query);
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
}