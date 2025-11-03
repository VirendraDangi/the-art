import { UserModel } from "../models/user.model.js";
export const addAddressController = async (req, res) => {
    const { street, city, country, state, zip } = req.body;
    const id = req.user?.id;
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
//# sourceMappingURL=addAddres.controller.js.map