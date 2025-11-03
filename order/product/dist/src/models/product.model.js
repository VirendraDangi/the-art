import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
    },
    price: {
        amount: {
            type: Number,
            required: true,
        },
        currency: {
            type: String,
            enum: ["USD", "INR"],
            default: "INR"
        }
    },
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    images: [
        {
            url: { type: String, required: true },
            thumbnail: { type: String },
            id: { type: String }
        }
    ],
    stocks: {
        type: Number,
        default: 0
    }
});
productSchema.index({ title: "text", description: "text" });
export const ProductModel = mongoose.model("product", productSchema);
//# sourceMappingURL=product.model.js.map