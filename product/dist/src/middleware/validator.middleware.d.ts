import type { NextFunction, Request, Response } from "express";
import { z, ZodType } from "zod";
export declare const productSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    priceAmount: z.ZodCoercedNumber<unknown>;
    priceCurrency: z.ZodDefault<z.ZodEnum<{
        USD: "USD";
        INR: "INR";
    }>>;
}, z.core.$strip>;
export declare const productValidate: (Schema: ZodType) => (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=validator.middleware.d.ts.map