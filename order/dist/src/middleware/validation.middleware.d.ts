import { z, type ZodTypeAny } from "zod";
import type { Request, Response, NextFunction } from "express";
export declare const addressSchema: z.ZodObject<{
    street: z.ZodString;
    city: z.ZodString;
    state: z.ZodString;
    zip: z.ZodNumber;
    country: z.ZodString;
}, z.core.$strip>;
export declare const addresValidate: (Schema: ZodTypeAny) => (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=validation.middleware.d.ts.map