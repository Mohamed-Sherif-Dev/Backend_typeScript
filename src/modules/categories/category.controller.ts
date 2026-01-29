import { Request, Response } from "express";
import * as categoryService from "./category.service";

export const create = async (req: Request, res: Response) => {
  try {
    const category = await categoryService.createCategory(req.body);
    res.status(201).json(category);
  } catch (err: any) {
    res.status(400).json({
      message: err.message,
    });
  }
};

export const getAll = async (_: Request, res: Response) => {
  const categories = await categoryService.getAllCategories();
  res.status(200).json(categories);
};

export const update = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const category = await categoryService.updateCategory(
      id,
      req.body,
    );
    res.status(200).json(category);
  } catch (error) {
    res.status(400).json({
      message: (error as Error).message,
    });
  }
};

export const remove = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    await categoryService.deleteCategory(
      id,
    );
    res.status(204).send();
  } catch (error) {
    res.status(400).json({
      message: (error as Error).message,
    });
  }
};
