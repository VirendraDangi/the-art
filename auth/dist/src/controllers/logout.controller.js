import { redis } from "../db/redis.js";
export const logoutController = async (req, res) => {
    try {
        const token = req.cookies.token;
        if (token) {
            await redis.set(`blacklist_${token}`, `true`, `EX`, 24 * 60 * 60); // 1 day
        }
        res.clearCookie("token");
        return res.status(200).json({
            message: "Logout successful"
        });
    }
    catch (err) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};
//# sourceMappingURL=logout.controller.js.map