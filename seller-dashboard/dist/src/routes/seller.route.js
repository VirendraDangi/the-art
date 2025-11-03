import express from "express";
import { createAuthMiddleware } from "../middlewares/auth.middleware.js";
import { getMetricsController, getOrdersController, getProductsController } from "../controller/sellerDashboard.controller.js";
export const router = express.Router();
router.get("/metrics", createAuthMiddleware(["seller"]), getMetricsController);
router.get("/orders", createAuthMiddleware(["seller"]), getOrdersController);
router.get("/products", createAuthMiddleware(["seller"]), getProductsController);
//# sourceMappingURL=seller.route.js.map