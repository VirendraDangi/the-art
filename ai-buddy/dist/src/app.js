import "../config/env.js";
import expresss from "express";
import cors from "cors";
export const app = expresss();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
//# sourceMappingURL=app.js.map