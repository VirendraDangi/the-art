import express from "express";
import multer from "multer";
import { createAuthMiddleware } from "../middleware/auth.middleware.js";
import { productSchema, productValidate } from "../middleware/validator.middleware.js";
import { createProductController, deleteProductController, getProductbyIdController, getProductController, getSellerProductController, updateProductController } from "../controllers/product.controller.js";
export const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });
router.post("/", createAuthMiddleware(["admin", "seller"]), upload.array("files", 5), productValidate(productSchema), createProductController); //done
router.get("/", getProductController); // done
router.get("/seller", createAuthMiddleware(["seller"]), getSellerProductController);
router.get("/:id", getProductbyIdController);
router.patch("/:id", createAuthMiddleware(["seller"]), updateProductController);
router.delete("/:id", createAuthMiddleware(["seller"]), deleteProductController);
//# sourceMappingURL=product.routes.js.map