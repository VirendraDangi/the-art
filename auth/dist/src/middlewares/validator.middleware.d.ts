import { z } from "zod";
import type { Request, Response, NextFunction } from "express";
import type { ZodTypeAny } from "zod";
export declare const registerSchema: z.ZodObject<{
    username: z.ZodString;
    email: z.ZodString;
    password: z.ZodString;
    fullname: z.ZodObject<{
        firstname: z.ZodString;
        lastname: z.ZodString;
    }, z.core.$strip>;
    role: z.ZodDefault<z.ZodEnum<{
        user: "user";
        seller: "seller";
    }>>;
}, z.core.$strip>;
export declare const loginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, z.core.$strip>;
export declare const addressSchema: z.ZodObject<{
    street: z.ZodString;
    city: z.ZodString;
    country: z.ZodString;
    zip: z.ZodString;
    state: z.ZodString;
}, z.core.$strip>;
export declare const loginValidate: (schema: ZodTypeAny) => (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export declare const registerValidate: (schema: ZodTypeAny) => (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export declare const addresValidate: (Schema: ZodTypeAny) => (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=validator.middleware.d.ts.map