import mongoose from "mongoose";
export declare const paymentModel: mongoose.Model<{
    status: "PENDING" | "FAILED" | "COMPLETED";
    orderID: mongoose.Types.ObjectId;
    razorpayOrderID: string;
    price?: {
        amount: number;
        cureency: "INR" | "USR";
    } | null;
    paymentID?: string | null;
    signature?: string | null;
} & mongoose.DefaultTimestampProps, {}, {}, {}, mongoose.Document<unknown, {}, {
    status: "PENDING" | "FAILED" | "COMPLETED";
    orderID: mongoose.Types.ObjectId;
    razorpayOrderID: string;
    price?: {
        amount: number;
        cureency: "INR" | "USR";
    } | null;
    paymentID?: string | null;
    signature?: string | null;
} & mongoose.DefaultTimestampProps, {}, {
    timestamps: true;
}> & {
    status: "PENDING" | "FAILED" | "COMPLETED";
    orderID: mongoose.Types.ObjectId;
    razorpayOrderID: string;
    price?: {
        amount: number;
        cureency: "INR" | "USR";
    } | null;
    paymentID?: string | null;
    signature?: string | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    status: "PENDING" | "FAILED" | "COMPLETED";
    orderID: mongoose.Types.ObjectId;
    razorpayOrderID: string;
    price?: {
        amount: number;
        cureency: "INR" | "USR";
    } | null;
    paymentID?: string | null;
    signature?: string | null;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    status: "PENDING" | "FAILED" | "COMPLETED";
    orderID: mongoose.Types.ObjectId;
    razorpayOrderID: string;
    price?: {
        amount: number;
        cureency: "INR" | "USR";
    } | null;
    paymentID?: string | null;
    signature?: string | null;
} & mongoose.DefaultTimestampProps>, {}, mongoose.ResolveSchemaOptions<{
    timestamps: true;
}>> & mongoose.FlatRecord<{
    status: "PENDING" | "FAILED" | "COMPLETED";
    orderID: mongoose.Types.ObjectId;
    razorpayOrderID: string;
    price?: {
        amount: number;
        cureency: "INR" | "USR";
    } | null;
    paymentID?: string | null;
    signature?: string | null;
} & mongoose.DefaultTimestampProps> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
//# sourceMappingURL=payment.model.d.ts.map