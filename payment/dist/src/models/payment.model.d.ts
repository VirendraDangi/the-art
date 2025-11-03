import mongoose from "mongoose";
export declare const paymentModel: mongoose.Model<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    orderID: mongoose.Types.ObjectId;
    razorpayOrderID: string;
    status: "PENDING" | "FAILED" | "COMPLETED";
    paymentID?: string | null;
    signature?: string | null;
    price?: {
        amount: number;
        cureency: "USR" | "INR";
    } | null;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    orderID: mongoose.Types.ObjectId;
    razorpayOrderID: string;
    status: "PENDING" | "FAILED" | "COMPLETED";
    paymentID?: string | null;
    signature?: string | null;
    price?: {
        amount: number;
        cureency: "USR" | "INR";
    } | null;
}, {}, {
    timestamps: true;
}> & {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    orderID: mongoose.Types.ObjectId;
    razorpayOrderID: string;
    status: "PENDING" | "FAILED" | "COMPLETED";
    paymentID?: string | null;
    signature?: string | null;
    price?: {
        amount: number;
        cureency: "USR" | "INR";
    } | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    orderID: mongoose.Types.ObjectId;
    razorpayOrderID: string;
    status: "PENDING" | "FAILED" | "COMPLETED";
    paymentID?: string | null;
    signature?: string | null;
    price?: {
        amount: number;
        cureency: "USR" | "INR";
    } | null;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    orderID: mongoose.Types.ObjectId;
    razorpayOrderID: string;
    status: "PENDING" | "FAILED" | "COMPLETED";
    paymentID?: string | null;
    signature?: string | null;
    price?: {
        amount: number;
        cureency: "USR" | "INR";
    } | null;
}>, {}, mongoose.ResolveSchemaOptions<{
    timestamps: true;
}>> & mongoose.FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    orderID: mongoose.Types.ObjectId;
    razorpayOrderID: string;
    status: "PENDING" | "FAILED" | "COMPLETED";
    paymentID?: string | null;
    signature?: string | null;
    price?: {
        amount: number;
        cureency: "USR" | "INR";
    } | null;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
//# sourceMappingURL=payment.model.d.ts.map