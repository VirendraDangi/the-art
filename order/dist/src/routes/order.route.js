import express from "express";
import { createAuthMiddleware } from "../middleware/auth.middleware.js";
import { cancleOrderById, createOderController, getMyOrderController, getOrderById, updateOrderAddress } from "../controllers/order.controller.js";
import { addressSchema, addresValidate } from "../middleware/validation.middleware.js";
export const router = express.Router();
router.post("/", createAuthMiddleware(["user"]), createOderController);
router.get("/me", createAuthMiddleware(["user"]), getMyOrderController);
router.get("/:id/cancle", createAuthMiddleware(["user"]), cancleOrderById);
router.patch("/orders/:id/address", createAuthMiddleware(["user"]), updateOrderAddress);
router.get("/:id", createAuthMiddleware(["user"]), getOrderById);
//# sourceMappingURL=order.route.js.map