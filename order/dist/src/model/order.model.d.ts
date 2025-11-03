import mongoose from "mongoose";
export declare const oredrModel: mongoose.Model<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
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
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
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
}, {}, {
    timestamps: true;
}> & {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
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
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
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
}>, {}, mongoose.ResolveSchemaOptions<{
    timestamps: true;
}>> & mongoose.FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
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
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
//# sourceMappingURL=order.model.d.ts.map