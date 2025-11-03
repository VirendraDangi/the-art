import { tool } from "@langchain/core/tools";
import axios from "axios";
import z from "zod";
export const searchProduct = tool(async ({ token, query }) => {
    console.log("search product", token);
    const response = await axios.get(`http://localhost:3001/api/products?q=${query}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return JSON.stringify(response.data);
}, {
    name: "searchProduct",
    description: "search for produts based on query",
    schema: z.object({
        query: z.string().describe("the search query for products"),
    })
});
export const addProductToCart = tool(async ({ productId, token, quantity = 1 }) => {
    console.log("add to cart ", token);
    const response = await axios.post(`http://localhost:3002/api/cart`, {
        item: [
            {
                productId: productId,
                quantity: 1
            }
        ]
    }, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    console.log(response.data);
    return `added product with id ${productId} (qty:${quantity}) to cart`;
}, {
    name: "addProductToCart",
    description: "add a product to the shopiing cart",
    schema: z.object({
        productId: z.string().describe("the id of the product to add to cart"),
        quantity: z.number().describe("the quantity").default(1),
    })
});
//# sourceMappingURL=tools.js.map