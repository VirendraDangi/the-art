import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import Navbar2 from "../componenets/Navbar2";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Footer from "../componenets/Footer";

const Order = () => {
  const navigate = useNavigate();
  const [showAddressForm, setShowAddressForm] = useState(false);


  const { data, isPending, error } = useQuery({
    queryKey: ["cartData"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3002/api/cart", {
        withCredentials: true,
      });
      return res.data;
    },
  });


  const createOrderMutation = useMutation({
    mutationFn: async () => {
      const res = await axios.post(
        "http://localhost:3003/api/order/",
        {},
        { withCredentials: true }
      );
      return res.data;
    },
    onSuccess: (data) => {
      console.log("✅ Order created:", data);
      const orderID = data?.order?._id;
      if (orderID) navigate(`/payment-page/${orderID}`);
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const msg = error.response?.data?.message || "Something went wrong";

        if (msg.includes("Please add your shipping address")) {
          setShowAddressForm(true);
        }else if(msg.includes("Something went wrong")){
             setShowAddressForm(true);
        }
        
        else {
          alert(`❌ ${msg}`);
        }
      }
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      street: "",
      city: "",
      state: "",
      country: "",
      zip: "",
    },
  });


  const addAddressMutation = useMutation({
    mutationFn: async (formData) => {
      const res = await axios.post(
        "http://localhost:3000/api/auth/user/me/address",
          formData ,
        { withCredentials: true }
      );
      return res.data;
    },
    onSuccess: () => {
      alert("✅ Address added successfully!");
      reset();
      setShowAddressForm(false);
      createOrderMutation.mutate(); 
    },
    onError: () => {
      alert("❌ Failed to add address. Please try again.");
    },
  });

  const handleCheckout = () => createOrderMutation.mutate();

  if (isPending) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center text-red-500">Error loading cart</p>;

  const products = data?.productDetail || [];
  const price = products.reduce((sum:any, p:any) => sum + p.price.amount, 0);
  const tax = price * 0.2;
  const total = price + tax;

  return (
    <div className="min-h-screen bg-gray-50 relative">
      <Navbar2 />

      <div className="max-w-7xl mx-auto py-10 px-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Purchase Cart</h1>
        <p className="text-gray-600 mb-8">Review and manage your purchases</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Section - Product List */}
          <div className="lg:col-span-2 bg-white shadow rounded-xl p-6">
            <h2 className="text-sm font-semibold text-gray-600 mb-4">PRODUCT DETAILS</h2>
            <div className="divide-y">
              {products.map((product:any, idx:any) => (
                <div key={idx} className="flex items-center justify-between py-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={product.images[0]?.url}
                      alt={product.title}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div>
                      <p className="font-medium text-gray-800">{product.title}</p>
                      <p className="text-sm text-gray-500">{product.description}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 font-medium">₹ {product.price.amount}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Section - Order Summary */}
          <div className="bg-white shadow rounded-xl p-6 h-fit">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between"><p>Price</p><p>₹ {price.toFixed(2)}</p></div>
              <div className="flex justify-between"><p>Tax</p><p>₹ {tax.toFixed(2)}</p></div>
              <hr />
              <div className="flex justify-between font-semibold text-lg">
                <p>Total Amount</p>
                <p>₹ {total.toFixed(2)}</p>
              </div>
            </div>

            <div
              onClick={handleCheckout}
              className="w-full bg-[#ff4c61] cursor-pointer text-white mt-6 flex items-center justify-center space-x-2 py-3 rounded-lg text-lg font-semibold hover:bg-[#ff334b] transition"
            >
              <button disabled={createOrderMutation.isPending}>
                {createOrderMutation.isPending ? "Processing..." : "Proceed to Checkout"}
              </button>
              <ArrowRight />
            </div>
          </div>
        </div>
      </div>


      {showAddressForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-xl font-semibold mb-4">Add Shipping Address</h2>

            <form                  
              onSubmit={handleSubmit((data) => addAddressMutation.mutate(data))}
              className="space-y-3"
            >
              <input
                {...register("street", { required: "Street is required",minLength:{value:3,message:"Street must be at least 3 characters long"} })}
                placeholder="Street"
                className="border w-full p-2 rounded"
              />
              {errors.street && <p className="text-red-500 text-sm">{errors.street.message}</p>}

              <input
                {...register("city", { required: "City is required",minLength:{value:3,message:"city must be at least 3 characters long"} })}
                placeholder="City"
                className="border w-full p-2 rounded"
              />
              {errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}

              <input
                {...register("state", { required: "State is required",minLength:{value:3,message:"state must be at least 3 characters long"} })}
                placeholder="State"
                className="border w-full p-2 rounded"
              />
              {errors.state && <p className="text-red-500 text-sm">{errors.state.message}</p>}

              <input
                {...register("country", { required: "Country is required",minLength:{value:3,message:"country must be at least 3 characters long"} })}
                placeholder="Country"
                className="border w-full p-2 rounded"
              />
              {errors.country && <p className="text-red-500 text-sm">{errors.country.message}</p>}

              <input
                {...register("zip", { required: "ZIP code is required",minLength:{value:3,message:"zip must be at least 3 characters long"} })}
                placeholder="ZIP Code"
                className="border w-full p-2 rounded"
              />
              {errors.zip && <p className="text-red-500 text-sm">{errors.zip.message}</p>}

              <div className="flex gap-3 mt-4">
                <button
                  type="submit"
                  disabled={addAddressMutation.isPending || isSubmitting}
                  className="flex-1 cursor-pointer bg-[#ff4c61] text-white py-2 rounded-md font-semibold disabled:opacity-50"
                >
                  {addAddressMutation.isPending ? "Saving..." : "Save Address"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddressForm(false)}
                  className="flex-1 cursor-pointer bg-gray-300 py-2 rounded-md font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      <Footer/>
    </div>
  );
};

export default Order;
