import "./config/env.js";
import cookieParser from "cookie-parser";
import express from "express";
import { router as sellerRoutes } from "./routes/seller.route.js";
import cors from "cors";
export const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use("/api/seller/dashboard", sellerRoutes);
//# sourceMappingURL=app.js.map