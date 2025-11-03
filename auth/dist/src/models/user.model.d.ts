import mongoose from "mongoose";
export declare const UserModel: mongoose.Model<{
    username: string;
    email: string;
    password: string;
    role: "user" | "seller";
    address: mongoose.Types.DocumentArray<{
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }> & {
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }>;
    fullname?: {
        firstname: string;
        lastname: string;
    } | null;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    username: string;
    email: string;
    password: string;
    role: "user" | "seller";
    address: mongoose.Types.DocumentArray<{
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }> & {
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }>;
    fullname?: {
        firstname: string;
        lastname: string;
    } | null;
}, {}, mongoose.DefaultSchemaOptions> & {
    username: string;
    email: string;
    password: string;
    role: "user" | "seller";
    address: mongoose.Types.DocumentArray<{
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }> & {
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }>;
    fullname?: {
        firstname: string;
        lastname: string;
    } | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    username: string;
    email: string;
    password: string;
    role: "user" | "seller";
    address: mongoose.Types.DocumentArray<{
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }> & {
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }>;
    fullname?: {
        firstname: string;
        lastname: string;
    } | null;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    username: string;
    email: string;
    password: string;
    role: "user" | "seller";
    address: mongoose.Types.DocumentArray<{
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }> & {
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }>;
    fullname?: {
        firstname: string;
        lastname: string;
    } | null;
}>, {}, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & mongoose.FlatRecord<{
    username: string;
    email: string;
    password: string;
    role: "user" | "seller";
    address: mongoose.Types.DocumentArray<{
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }> & {
        street?: string | null;
        city?: string | null;
        country?: string | null;
        zip?: string | null;
        state?: string | null;
    }>;
    fullname?: {
        firstname: string;
        lastname: string;
    } | null;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
//# sourceMappingURL=user.model.d.ts.map