import { Router } from "express";
import { addToCartuser, getmyCart, updateCartItems , removeCartItem , clearCartItems } from "./cart.controller";
import { protect } from "../auth/auth.middleware";


const router = Router();

router.post("/", protect, addToCartuser);
router.get("/", protect, getmyCart);
router.put("/", protect, updateCartItems);
router.delete("/item/:productId", protect, removeCartItem);
router.delete("/clear", protect, clearCartItems);

export default router;
