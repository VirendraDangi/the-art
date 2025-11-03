import "./config/env.js";
import cookieParser from "cookie-parser";
import express from "express";
import { router as cartRoutes } from "./routes/cart.route.js";
import cors from "cors";
export const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use("/api/cart", cartRoutes);
//# sourceMappingURL=app.js.map