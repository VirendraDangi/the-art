import { ProductModel } from "../models/product.model.js";
import { uploadImage } from "../services/imagekit.service.js";
import mongoose from "mongoose";
import pkg from "lodash";
const { pick } = pkg;
export const createProductController = async (req, res) => {
    try {
        const { title, description, priceAmount, priceCurrency = "INR" } = req.body;
        if (!priceAmount || !priceCurrency) {
            return res.status(400).json({
                message: "priceAmount and priceCurrency are required"
            });
        }
        const seller = req.user?.id;
        const price = {
            amount: Number(priceAmount),
            currency: priceCurrency
        };
        const images = await Promise.all((Array.isArray(req.files) ? req.files : []).map(async (file) => {
            const uploaded = await uploadImage({ buffer: file.buffer });
            return uploaded; // ✅ keep { url, thumbnail, id } object
        }));
        const product = await ProductModel.create({
            title,
            description,
            price,
            seller,
            images,
        });
        return res.status(201).json({
            message: "product created sucessfully",
            product
        });
    }
    catch (error) {
        console.log("create product error", error);
        return res.status(500).json({
            message: "internal server error"
        });
    }
};
export const getProductController = async (req, res) => {
    const { q, skip = 0, limit = 20, minprice, maxprice } = req.query;
    const filter = {};
    if (q) {
        filter.$text = { $search: q };
    }
    if (minprice) {
        filter["price.amount"] = { ...filter["price.amount"], $gte: Number(minprice) };
    }
    if (maxprice) {
        filter["price.amount"] = { ...filter["price.amount"], $lte: Number(maxprice) };
    }
    const products = await ProductModel.find(filter).skip(Number(skip)).limit(Math.min(Number(limit), 20));
    return res.status(200).json({
        products: products
    });
};
export const getProductbyIdController = async (req, res) => {
    const { id } = req.params;
    const product = ProductModel.findById(id);
    if (!product) {
        return res.status(404).json({
            message: "product not found"
        });
    }
    return res.status(200).json({
        product: product
    });
};
export const updateProductController = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            message: "invalid product id"
        });
    }
    const allowField = ["title", "description", "price"];
    const updates = pick(req.body, allowField);
    const updateProduct = await ProductModel.findOneAndUpdate({ _id: id, seller: req.user?.id }, { $set: updates }, { new: true });
    if (!updateProduct) {
        return res.status(404).json({
            message: "product not found or you cannot update it  "
        });
    }
    res.status(200).json({
        message: "Product updated successfully",
        product: updateProduct
    });
};
export const deleteProductController = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            message: "invalid product id"
        });
    }
    const product = await ProductModel.findOneAndDelete({
        _id: id,
        seller: req.user?.id
    });
    if (!product) {
        return res.status(404).json({
            message: "product not found or you cannot delete it"
        });
    }
    return res.status(200).json({
        message: "product deleted sucessfully"
    });
};
export const getSellerProductController = async (req, res) => {
    const { skip = 0, limit = 20 } = req.query;
    const products = ProductModel.find({ seller: req.user?.id }).skip(Number(skip)).limit(Math.min(Number(limit), 20));
    return res.status(200).json({
        products: products
    });
};
//# sourceMappingURL=createProduct.controller.js.map