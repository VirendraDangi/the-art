import { UserModel } from "../models/user.model.js";
import { redis } from "../db/redis.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pulishQueue } from "../broker/broker.js";
export const registerController = async (req, res) => {
    try {
        const { username, email, password, fullname: { firstname, lastname }, role, } = req.body;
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
            role,
        });
        console.log("user", user);
        await pulishQueue("USER_CREATED_NOTIFICATION", {
            id: user._id,
            email: user.email,
            username: user.username,
            role: user.role,
            fullname: user.fullname
        });
        await pulishQueue("SELLER_DASHBOARD_USER_CREATE", user);
        const token = jwt.sign({
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        }, process.env.JWT_SECRET, {
            expiresIn: "1d"
        });
        res.cookie("token", token, {
            httpOnly: false,
            secure: process.env.NODE_ENV === "production", // only true in production
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 30 * 24 * 60 * 60 * 1000, // 1 day
        });
        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                fullname: user.fullname,
                role: user.role,
                address: user.address
            },
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};
export const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }
        const isPassMatch = await bcrypt.compare(password, user.password);
        if (!isPassMatch) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }
        const token = jwt.sign({
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        }, process.env.JWT_SECRET, {
            expiresIn: "1d"
        });
        console.log(process.env.JWT_SCERET);
        res.cookie("token", token, {
            httpOnly: false,
            secure: process.env.NODE_ENV === "production", // only true in production
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 30 * 24 * 60 * 60 * 1000, // 1 day
        });
        return res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                token: token
            }
        });
    }
    catch (err) {
        console.log("error from loginController", err);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};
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
export const getUserAddressController = async (req, res) => {
    const id = req.user?.id;
    const user = await UserModel.findById(id).select("address");
    if (!user) {
        return res.status(404).json({
            message: "user not found or address not found"
        });
    }
    return res.status(200).json({
        message: "user addresses fetch sucessfully",
        address: user.address
    });
};
export const deletAddressController = async (req, res) => {
    const { addressId } = req.params;
    console.log(addressId);
    const id = req.user?.id;
    const user = await UserModel.findOneAndUpdate({ _id: id }, {
        $pull: {
            address: { _id: addressId }
        }
    }, {
        new: true
    });
    if (!user) {
        res.status(404).json({
            message: "user not found"
        });
    }
    //      const addressExist = user?.address.some(addr=>addr._id.toString()===addressId){
    //         return res.status(500).json({
    //      message : "Address deleted sucessfully" ,
    //      address : user?.address
    //    })
    //      }
    return res.status(200).json({
        message: "Address deleted sucessfully",
        address: user?.address
    });
};
export const currentUserController = async (req, res) => {
    console.log("get me", req.user);
    try {
        return res.status(200).json({
            user: req.user
        });
    }
    catch (err) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};
export const addAddressController = async (req, res) => {
    const { street, city, country, state, zip } = req.body;
    const id = req.user?.id;
    console.log(req.body, "n");
    const user = await UserModel.findOneAndUpdate({ _id: id }, {
        $push: {
            address: {
                street,
                city,
                country,
                state,
                zip
            }
        }
    }, {
        new: true
    });
    if (!user) {
        return res.status(404).json({
            message: "user not found"
        });
    }
    return res.status(200).json({
        message: "Address added sucessfully",
        address: user.address[user.address.length - 1]
    });
};
//# sourceMappingURL=auth.controller.js.map