import type { Request, Response } from "express";
export declare const registerController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const loginController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const logoutController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getUserAddressController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const deletAddressController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const currentUserController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const addAddressController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=auth.controller.d.ts.map