import { UserModel } from "../models/user.model.js";
export const getUserAddressController = async (req, res) => {
    const id = req.user?.id;
    const user = await UserModel.findById(id).select("address");
    if (!user) {
        return res.status(404).json({
            message: "user not found"
        });
    }
    return res.status(200).json({
        message: "user addresses fetch sucessfully",
        address: user.address
    });
};
//# sourceMappingURL=getUserAddres.controller.js.map