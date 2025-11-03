import mongoose from "mongoose";
export declare const cartModel: mongoose.Model<{
    user: mongoose.Types.ObjectId;
    item: mongoose.Types.DocumentArray<{
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }> & {
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }>;
} & mongoose.DefaultTimestampProps, {}, {}, {}, mongoose.Document<unknown, {}, {
    user: mongoose.Types.ObjectId;
    item: mongoose.Types.DocumentArray<{
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }> & {
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }>;
} & mongoose.DefaultTimestampProps, {}, {
    timestamps: true;
}> & {
    user: mongoose.Types.ObjectId;
    item: mongoose.Types.DocumentArray<{
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }> & {
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }>;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    user: mongoose.Types.ObjectId;
    item: mongoose.Types.DocumentArray<{
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }> & {
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }>;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    user: mongoose.Types.ObjectId;
    item: mongoose.Types.DocumentArray<{
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }> & {
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }>;
} & mongoose.DefaultTimestampProps>, {}, mongoose.ResolveSchemaOptions<{
    timestamps: true;
}>> & mongoose.FlatRecord<{
    user: mongoose.Types.ObjectId;
    item: mongoose.Types.DocumentArray<{
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }> & {
        quantity: number;
        productId: mongoose.Types.ObjectId;
    }>;
} & mongoose.DefaultTimestampProps> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
//# sourceMappingURL=cart.model.d.ts.map