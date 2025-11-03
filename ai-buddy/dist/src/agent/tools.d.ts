import z from "zod";
export declare const searchProduct: import("@langchain/core/tools").DynamicStructuredTool<z.ZodObject<{
    query: z.ZodString;
}, "strip", z.ZodTypeAny, {
    query: string;
}, {
    query: string;
}>, {
    token: string;
    query: string;
}, {
    query: string;
}, string>;
export declare const addProductToCart: import("@langchain/core/tools").DynamicStructuredTool<z.ZodObject<{
    productId: z.ZodString;
    quantity: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    productId: string;
    quantity: number;
}, {
    productId: string;
    quantity?: number | undefined;
}>, {
    token: string;
    productId: string;
    quantity: number;
}, {
    productId: string;
    quantity?: number | undefined;
}, string>;
//# sourceMappingURL=tools.d.ts.map