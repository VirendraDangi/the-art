import expres from "express";
import { createAuthMiddleware } from "../middlewares/auth.middleware.js";
import { createPaymentController, verifyPaymentController } from "../controllers/payment.controller.js";
export const router = expres.Router();
router.post("/create/:orderID", createAuthMiddleware(["user"]), createPaymentController);
router.post("/verify", createAuthMiddleware(["user"]), verifyPaymentController);
//# sourceMappingURL=paymnet.route.js.map