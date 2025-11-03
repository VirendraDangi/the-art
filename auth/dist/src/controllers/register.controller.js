import { UserModel } from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export const registerController = async (req, res) => {
    try {
        const { username, email, password, fullname: { firstname, lastname }, role } = req.body;
        const isUserExist = await UserModel.findOne({
            $or: [
                {
                    username: username
                },
                {
                    email: email
                }
            ]
        });
        if (isUserExist) {
            return res.status(400).json({
                message: "User already exists"
            });
        }
        const hasPass = await bcrypt.hash(password, 10);
        const user = await UserModel.create({
            username,
            email,
            password: hasPass,
            fullname: { firstname, lastname },
            role
        });
        const token = jwt.sign({
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        }, process.env.JWT_SECRET, {
            expiresIn: "1d"
        });
        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        });
        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                fullname: user.fullname
            },
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};
//# sourceMappingURL=register.controller.js.map