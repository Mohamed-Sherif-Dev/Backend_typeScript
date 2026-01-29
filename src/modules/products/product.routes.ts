import { Router } from "express";
import { createProduct , getAllProducts , getAllserach, getOne, removeProdects, updateProduct } from "./product.controller";
import { protect , authorize } from "../auth/auth.middleware";



const router = Router();

// Admin Only Routes
router.post("/", protect, authorize("admin"), createProduct);
router.get("/", getAllProducts);
router.get("/search", getAllserach);
router.get("/:id", getOne);
router.put("/:id", protect, authorize("admin"), updateProduct);
router.delete("/:id", protect, authorize("admin"), removeProdects);

export default router;