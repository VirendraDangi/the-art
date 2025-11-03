import mongoose from "mongoose";
import z, { ZodType } from "zod";
export const cartSchema = z.object({
    item: z
        .array(z.object({
        productId: z
            .string()
            .refine((val) => mongoose.Types.ObjectId.isValid(val), {
            message: "Invalid productId",
        }),
        quantity: z
            .number({
            message: "Quantity must be a number",
        })
            .min(1, "Quantity must be at least 1"),
    }))
        .nonempty("At least one item is required"),
});
export const cartValidate = (Schema) => (req, res, next) => {
    const result = Schema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({
            errors: result.error.flatten()
        });
    }
    next();
};
//# sourceMappingURL=cartValidation.middleware.js.map