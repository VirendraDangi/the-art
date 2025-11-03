import { oredrModel } from "../models/order.model.js";
import { ProductModel } from "../models/product.model.js";
export const getMetricsController = async (req, res) => {
    try {
        const sellerId = req.user?.id;
        if (!sellerId) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        // ✅ Get all product IDs of this seller
        const products = await ProductModel.find({ seller: sellerId }, "_id name price");
        const productIDs = products.map((p) => p._id);
        // ✅ Run aggregation on orders
        const stats = await oredrModel.aggregate([
            {
                $match: {
                    "item.product": { $in: productIDs },
                    status: { $in: ["CONFIRMED", "SHIPPED", "DELIVERED"] },
                },
            },
            { $unwind: "$item" },
            {
                $match: {
                    "item.product": { $in: productIDs },
                },
            },
            {
                $group: {
                    _id: "$item.product",
                    totalQuantity: { $sum: "$item.quantity" },
                    totalRevenue: { $sum: { $multiply: ["$item.quantity", "$item.price.amount"] } },
                },
            },
            { $sort: { totalQuantity: -1 } },
            { $limit: 5 }, // ✅ top 5 products
        ]);
        // ✅ Calculate overall totals separately (optional but recommended)
        const totals = await oredrModel.aggregate([
            {
                $match: {
                    "item.product": { $in: productIDs },
                    status: { $in: ["CONFIRMED", "SHIPPED", "DELIVERED"] },
                },
            },
            { $unwind: "$item" },
            {
                $match: {
                    "item.product": { $in: productIDs },
                },
            },
            {
                $group: {
                    _id: null,
                    totalSales: { $sum: "$item.quantity" },
                    totalRevenue: { $sum: { $multiply: ["$item.quantity", "$item.price.amount"] } },
                },
            },
        ]);
        const totalSales = totals[0]?.totalSales || 0;
        const totalRevenue = totals[0]?.totalRevenue || 0;
        // ✅ Attach product details to top products
        const topProducts = stats.map((stat) => {
            const prod = products.find((p) => p._id.toString() === stat._id.toString());
            return {
                product: prod || null,
                quantity: stat.totalQuantity,
                revenue: stat.totalRevenue,
            };
        });
        res.status(200).json({
            totalSales,
            totalRevenue,
            topProducts,
        });
    }
    catch (error) {
        console.error("Seller dashboard error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};
export const getOrdersController = async (req, res) => {
    try {
        const sellerId = req.user?.id;
        if (!sellerId) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        const orders = await oredrModel
            .find({ "item.seller": sellerId })
            .populate("item.product", "name price")
            .populate("buyer", "name email")
            .sort({ createdAt: -1 });
        res.status(200).json({ orders });
    }
    catch (error) {
        console.error("Get orders error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};
export const getProductsController = async (req, res) => {
    try {
        const sellerId = req.user?.id;
        if (!sellerId) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        const products = await ProductModel.find({ seller: sellerId }).sort({ createdAt: -1 });
        res.status(200).json({ products });
    }
    catch (error) {
        console.error("Get products error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};
//# sourceMappingURL=sellerDashboard.controller.js.map