import "./config/env.js";
import cookieParser from "cookie-parser";
import express from "express";
import { router as paymentRoutes } from "./routes/paymnet.route.js";
import cors from "cors";
export const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use("/api/payment", paymentRoutes);
//# sourceMappingURL=app.js.map