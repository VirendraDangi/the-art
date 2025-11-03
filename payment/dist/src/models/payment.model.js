import mongoose from "mongoose";
const paymentSchema = new mongoose.Schema({
    orderID: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    paymentID: {
        type: String
    },
    razorpayOrderID: {
        type: String,
        required: true
    },
    signature: {
        type: String
    },
    status: {
        type: String,
        enum: ["PENDING", "FAILED", "COMPLETED"],
        default: "PENDING"
    },
    price: {
        amount: {
            type: Number,
            required: true
        },
        cureency: {
            type: String,
            enum: ["USR", "INR"],
            default: "INR"
        }
    }
}, { timestamps: true });
export const paymentModel = mongoose.model("payment", paymentSchema);
//# sourceMappingURL=payment.model.js.map