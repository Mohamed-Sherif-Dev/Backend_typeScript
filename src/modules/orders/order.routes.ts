import { Router } from "express";
import { createOrder , getMyOrders , getAllOrders , updateOrderStatus } from "./order.controller";
import { protect , authorize } from "../auth/auth.middleware";


const router = Router();



router.post("/", protect, createOrder);
router.get("/my-orders", protect, getMyOrders);
router.get("/", protect, authorize("admin"), getAllOrders); // For admin to get all orders
router.put("/:id/status", protect, authorize("admin"), updateOrderStatus); // For admin to update order status

export default router;