import { Router } from "express";
import { protect, authorize } from "../auth/auth.middleware";

import * as categoryController from "./category.controller";

const router = Router();

/**
 * Public routes
 */

router.get("/", categoryController.getAll);

/**
 * Admin only routes
 */
router.post("/", protect, authorize("admin"), categoryController.create);


router.put("/:id", protect, authorize("admin"), categoryController.update);
router.delete("/:id", protect, authorize("admin"), categoryController.remove);

export default router;