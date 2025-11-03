import mongoose from "mongoose";
const addresSchema = new mongoose.Schema({
    street: String,
    city: String,
    state: String,
    zip: Number,
    country: String
});
const orderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    item: [
        {
            products: {
                type: mongoose.Schema.Types.ObjectId,
                required: true
            },
            quantity: {
                type: Number,
                default: 1,
                min: 1
            },
            price: {
                amount: {
                    type: Number,
                    required: true
                },
                currency: {
                    type: String,
                    enum: ["INR", "USD"],
                    required: true
                }
            }
        }
    ],
    status: {
        type: String,
        enum: ["PENDING", "CONFIRMEND", "CANCLLED", "SHIPPED", "DELIVERD"]
    },
    totlaPrice: {
        amount: {
            type: Number,
            required: true
        },
        currency: {
            type: String,
            enum: ["INR", "USD"],
            required: true
        }
    },
    shippingAddress: {
        type: addresSchema,
        required: true
    }
}, { timestamps: true });
export const oredrModel = mongoose.model("order", orderSchema);
//# sourceMappingURL=order.model.js.map