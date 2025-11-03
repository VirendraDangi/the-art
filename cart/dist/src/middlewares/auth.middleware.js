import jwt from "jsonwebtoken";
export const createAuthMiddleware = (roles = ["user"]) => {
    return function authMiddleware(req, res, next) {
        const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
        console.log(token);
        if (!token) {
            return res.status(401).json({
                messgaew: "unauthorised user "
            });
        }
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            if (!roles.includes(decoded.role)) {
                return res.status(403).json({
                    message: "forbidden insufficient permission"
                });
            }
            req.user = decoded;
            next();
        }
        catch (error) {
            console.log("auth middleware error", error);
            return res.status(401).json({ message: "Invalid or malformed token" });
        }
    };
};
//# sourceMappingURL=auth.middleware.js.map