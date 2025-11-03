import express from "express";
import { addressSchema, addresValidate, loginSchema, loginValidate, registerSchema, registerValidate } from "../middlewares/validator.middleware.js";
import { deletAddressController, registerController } from "../controllers/auth.controller.js";
import { loginController } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { currentUserController } from "../controllers/auth.controller.js";
import { logoutController } from "../controllers/auth.controller.js";
import { getUserAddressController } from "../controllers/auth.controller.js";
import { addAddressController } from "../controllers/auth.controller.js";
export const router = express.Router();
router.post("/register", registerValidate(registerSchema), registerController); // done
router.post("/login", loginValidate(loginSchema), loginController); // done
router.get("/me", authMiddleware, currentUserController); // done
router.get("/logout", logoutController);
router.get("/user/me/address", authMiddleware, getUserAddressController);
router.post("/user/me/address", addresValidate(addressSchema), authMiddleware, addAddressController);
router.delete("/user/me/address/:addressId", authMiddleware, deletAddressController);
//# sourceMappingURL=auth.route.js.map