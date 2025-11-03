import "./config/env.js";
import express from "express";
import { router as productRoutes } from "./routes/product.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
export const app = express();
app.use(cors({
    origin: 'http://localhost:5173', // your frontend URL
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
}));
app.use(express.json());
app.use(cookieParser());
app.use("/api/products", productRoutes);
//# sourceMappingURL=app.js.map