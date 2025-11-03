import mongoose from "mongoose";
export declare const ProductModel: mongoose.Model<{
    seller: mongoose.Types.ObjectId;
    title: string;
    images: mongoose.Types.DocumentArray<{
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }> & {
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }>;
    stocks: number;
    description?: string | null;
    price?: {
        amount: number;
        currency: "USD" | "INR";
    } | null;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    seller: mongoose.Types.ObjectId;
    title: string;
    images: mongoose.Types.DocumentArray<{
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }> & {
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }>;
    stocks: number;
    description?: string | null;
    price?: {
        amount: number;
        currency: "USD" | "INR";
    } | null;
}, {}, mongoose.DefaultSchemaOptions> & {
    seller: mongoose.Types.ObjectId;
    title: string;
    images: mongoose.Types.DocumentArray<{
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }> & {
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }>;
    stocks: number;
    description?: string | null;
    price?: {
        amount: number;
        currency: "USD" | "INR";
    } | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    seller: mongoose.Types.ObjectId;
    title: string;
    images: mongoose.Types.DocumentArray<{
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }> & {
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }>;
    stocks: number;
    description?: string | null;
    price?: {
        amount: number;
        currency: "USD" | "INR";
    } | null;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    seller: mongoose.Types.ObjectId;
    title: string;
    images: mongoose.Types.DocumentArray<{
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }> & {
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }>;
    stocks: number;
    description?: string | null;
    price?: {
        amount: number;
        currency: "USD" | "INR";
    } | null;
}>, {}, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & mongoose.FlatRecord<{
    seller: mongoose.Types.ObjectId;
    title: string;
    images: mongoose.Types.DocumentArray<{
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }> & {
        url: string;
        id?: string | null;
        thumbnail?: string | null;
    }>;
    stocks: number;
    description?: string | null;
    price?: {
        amount: number;
        currency: "USD" | "INR";
    } | null;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
//# sourceMappingURL=product.model.d.ts.map