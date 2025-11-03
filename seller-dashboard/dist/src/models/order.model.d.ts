import mongoose from "mongoose";
export declare const oredrModel: mongoose.Model<{
    userId: mongoose.Types.ObjectId;
    item: mongoose.Types.DocumentArray<{
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }> & {
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }>;
    shippingAddress: {
        street?: string | null;
        city?: string | null;
        state?: string | null;
        zip?: number | null;
        country?: string | null;
    };
    status?: "PENDING" | "CONFIRMEND" | "CANCLLED" | "SHIPPED" | "DELIVERD" | null;
    totlaPrice?: {
        amount: number;
        currency: "INR" | "USD";
    } | null;
} & mongoose.DefaultTimestampProps, {}, {}, {}, mongoose.Document<unknown, {}, {
    userId: mongoose.Types.ObjectId;
    item: mongoose.Types.DocumentArray<{
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }> & {
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }>;
    shippingAddress: {
        street?: string | null;
        city?: string | null;
        state?: string | null;
        zip?: number | null;
        country?: string | null;
    };
    status?: "PENDING" | "CONFIRMEND" | "CANCLLED" | "SHIPPED" | "DELIVERD" | null;
    totlaPrice?: {
        amount: number;
        currency: "INR" | "USD";
    } | null;
} & mongoose.DefaultTimestampProps, {}, {
    timestamps: true;
}> & {
    userId: mongoose.Types.ObjectId;
    item: mongoose.Types.DocumentArray<{
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }> & {
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }>;
    shippingAddress: {
        street?: string | null;
        city?: string | null;
        state?: string | null;
        zip?: number | null;
        country?: string | null;
    };
    status?: "PENDING" | "CONFIRMEND" | "CANCLLED" | "SHIPPED" | "DELIVERD" | null;
    totlaPrice?: {
        amount: number;
        currency: "INR" | "USD";
    } | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    userId: mongoose.Types.ObjectId;
    item: mongoose.Types.DocumentArray<{
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }> & {
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }>;
    shippingAddress: {
        street?: string | null;
        city?: string | null;
        state?: string | null;
        zip?: number | null;
        country?: string | null;
    };
    status?: "PENDING" | "CONFIRMEND" | "CANCLLED" | "SHIPPED" | "DELIVERD" | null;
    totlaPrice?: {
        amount: number;
        currency: "INR" | "USD";
    } | null;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    userId: mongoose.Types.ObjectId;
    item: mongoose.Types.DocumentArray<{
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }> & {
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }>;
    shippingAddress: {
        street?: string | null;
        city?: string | null;
        state?: string | null;
        zip?: number | null;
        country?: string | null;
    };
    status?: "PENDING" | "CONFIRMEND" | "CANCLLED" | "SHIPPED" | "DELIVERD" | null;
    totlaPrice?: {
        amount: number;
        currency: "INR" | "USD";
    } | null;
} & mongoose.DefaultTimestampProps>, {}, mongoose.ResolveSchemaOptions<{
    timestamps: true;
}>> & mongoose.FlatRecord<{
    userId: mongoose.Types.ObjectId;
    item: mongoose.Types.DocumentArray<{
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }> & {
        products: mongoose.Types.ObjectId;
        quantity: number;
        price?: {
            amount: number;
            currency: "INR" | "USD";
        } | null;
    }>;
    shippingAddress: {
        street?: string | null;
        city?: string | null;
        state?: string | null;
        zip?: number | null;
        country?: string | null;
    };
    status?: "PENDING" | "CONFIRMEND" | "CANCLLED" | "SHIPPED" | "DELIVERD" | null;
    totlaPrice?: {
        amount: number;
        currency: "INR" | "USD";
    } | null;
} & mongoose.DefaultTimestampProps> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
//# sourceMappingURL=order.model.d.ts.map