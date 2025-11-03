import express from "express";
import { createAuthMiddleware } from "../middlewares/auth.middleware.js";
import { cartSchema, cartValidate } from "../middlewares/cartValidation.middleware.js";
import { addItemCart, deleteItemCart, getItemCart, updateItemcCart } from "../controllers/cart.controller.js";
export const router = express.Router();
router.post("/", createAuthMiddleware(["user"]), cartValidate(cartSchema), addItemCart);
router.get("/", createAuthMiddleware(["user"]), getItemCart);
router.patch("/items/:productId", createAuthMiddleware(["user"]), updateItemcCart);
router.delete("/:productId", createAuthMiddleware(["user"]), deleteItemCart);
//# sourceMappingURL=cart.route.js.map