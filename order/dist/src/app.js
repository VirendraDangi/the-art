import "./config/dotenv.js";
import cookieParser from "cookie-parser";
import express from "express";
import { router as orderRoutes } from "./routes/order.route.js";
import cors from "cors";
export const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use("/api/order", orderRoutes);
//# sourceMappingURL=app.js.map