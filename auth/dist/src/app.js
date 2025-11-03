import "./config/env.js";
import express from 'express';
import { router as authRoutes } from './routes/auth.route.js';
import cookieParser from 'cookie-parser';
import { connect } from "./broker/broker.js";
import cors from "cors";
export const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());
connect();
app.use('/api/auth', authRoutes);
app.get('/', (req, res) => {
    res.send('Authentication Service is running');
});
//# sourceMappingURL=app.js.map