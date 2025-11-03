import { cartModel } from "../models/cart.model.js";
import { oredrModel } from "../models/order.model.js";
import { ProductModel } from "../models/product.model.js";
import { UserModel } from "../models/user.model.js";
import { subcribeToQueue } from "./broker.js";
// export const listner = ()=>{
//     subcribeToQueue("SELLER_DASHBOARD_USER_CREATE",async(user)=>{
//          await UserModel.create(user)
//     })
//      subcribeToQueue("SELLER_DASHBOARD_PRODUCT_CREATE",async(product)=>{
//         await ProductModel.create(product)
//      })
//      subcribeToQueue("SELLER_DASHBOARD_ORDER_CREATE",async(order)=>{
//         await oredrModel.create(order)
//      })
//      subcribeToQueue("SELLER_DASHBOARD_CART_CREATE",async(cart)=>{
//         await cartModel.create(cart)
//      })
// }
//# sourceMappingURL=listner.js.map