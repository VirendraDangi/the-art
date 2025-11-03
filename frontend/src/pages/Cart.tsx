// CartModal.tsx
import {  useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import axios from "axios";
import { ShoppingCartIcon, X } from "lucide-react";
import { useNavigate } from "react-router-dom";


interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartModal = ({ isOpen, onClose }: CartModalProps) => {




  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const Navigate = useNavigate()

  const { data, isPending, error ,refetch } = useQuery({
    queryKey: ["cartData"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3002/api/cart", {
        withCredentials: true,
      });
      return res.data;
    },
  });


  const deleteItemMutation = useMutation({
  mutationFn: async (productId: string) => {
    return await axios.delete(`http://localhost:3002/api/cart/${productId}`, {
      withCredentials: true,
    });
  },
  onSuccess: () => {
    refetch()
  },
});

  if (!isOpen) return null; 

  const cartItems =
    data?.cart?.item?.map((item: any) => {
      const product = data?.productDetail?.find(
        (p: any) => p._id === item.productId
      );
      return { ...item, product };
    }) || [];

  const subtotal = cartItems.reduce(
    (acc: number, item: any) =>
      acc + (item.product?.price?.amount || 0) * (item.quantity || 1),
    0
  );
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  const handleApplyPromo = () => {
    if (promoCode.trim()) setPromoApplied(true);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-end z-50">
      {/* Drawer */}
      <div className="w-full sm:w-[30rem] h-full bg-white shadow-2xl p-6 overflow-y-auto animate-slideIn">
        {/* Close Button */}
        <div className="flex justify-between items-center mb-6">
      <div className="flex space-x-6">
            <ShoppingCartIcon/>
          <h2 className="text-2xl font-medium">Your Cart</h2>
      </div>


          <button
            onClick={onClose}
            className="p-2 rounded-full cursor-pointer hover:bg-gray-100 transition"
          >
            <X size={24} />
          </button>
        </div>

       <div className="flex items-center gap-2 pb-5">
  <span className="w-2.5 h-2.5 bg-purple-600 rounded-full"></span>
  <span className="text-gray-700 font-semibold">On Purchase</span>
</div>

        {isPending ? (
          <p className="text-gray-500">Loading your cart...</p>
        ) : error ? (
          <p className="text-red-500">Error loading cart.</p>
        ) : cartItems.length === 0 ? (
          <div className="text-center text-gray-500 mt-20">
            <p className="text-5xl mb-4">🛒</p>
            <p>Your cart is empty.</p>
          </div>
        ) : (
          <div>
            {/* Cart Items */}
            <div className="space-y-6 mb-8">
              {cartItems.map((item: any) => (
                <div
                  key={item._id}
                  className="flex gap-4 border-b pb-4 items-center"
                >
                  <img
                    src={
                      item.product?.images?.[0]?.thumbnail || "/placeholder.jpg"
                    }
                    className="w-20 h-20 rounded object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">
                      {item.product?.title}
                    </h3>
                    <p className="text-gray-500 text-sm">
                      ₹{item.product?.price?.amount?.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <p className="font-medium">
                    x{item.quantity} = ₹
                    {(
                      (item.product?.price?.amount || 0) *
                      (item.quantity || 1)
                    ).toLocaleString("en-IN")}
                  </p>
                  +  <button
   onClick={() => deleteItemMutation.mutate(item.productId)}
    className="p-2 cursor-pointer text-red-600 hover:bg-red-100 rounded-lg transition"
    title="Remove from cart"
  >
    <X size={20} />
  </button>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₹{discount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between font-bold mt-2">
                <span>Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {/* Promo Code */}
            <div className="mt-6">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Promo code"
                disabled={promoApplied}
                className="border rounded-lg px-3 py-2 w-full mb-2"
              />
              <button
                onClick={handleApplyPromo}
                disabled={promoApplied || !promoCode.trim()}
                className="bg-gray-900 text-white w-full py-2 rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
              >
                Apply Code
              </button>
            </div>

            <button
            onClick={()=>Navigate("/cart/purchase")}
              className="bg-blue-600 cursor-pointer text-white w-full mt-6 py-3 rounded-lg hover:bg-blue-500 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>

    </div>
  );
};

export default CartModal;
