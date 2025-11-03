export const currentUserController = async (req, res) => {
    console.log(req.user);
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
//# sourceMappingURL=currentUser.controller.js.map