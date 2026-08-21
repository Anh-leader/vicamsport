import { Router } from "express";
import { allOrders, createOrder, myOrders, updateOrderStatus } from "../controllers/orderController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";

const router = Router();
router.post("/", requireAuth, createOrder);
router.get("/my", requireAuth, myOrders);
router.get("/", requireAuth, requireAdmin, allOrders);
router.patch("/:id/status", requireAuth, requireAdmin, updateOrderStatus);
export default router;
