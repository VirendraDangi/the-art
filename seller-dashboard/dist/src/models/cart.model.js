import mongoose from "mongoose";
const cartSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.ObjectId,
        required: true
    },
    item: [
        {
            productId: {
                type: mongoose.Schema.ObjectId,
                required: true
            },
            quantity: {
                type: Number,
                required: true,
                min: 1
            }
        }
    ]
}, { timestamps: true });
export const cartModel = mongoose.model("cart", cartSchema);
//# sourceMappingURL=cart.model.js.map