import type { NextFunction, Request, Response } from "express";
import z, { ZodType } from "zod";
export declare const cartSchema: z.ZodObject<{
    item: z.ZodArray<z.ZodObject<{
        productId: z.ZodString;
        quantity: z.ZodNumber;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>;
export declare const cartValidate: (Schema: ZodType) => (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=cartValidation.middleware.d.ts.map