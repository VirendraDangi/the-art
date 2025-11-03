import { useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import Navbar2 from "../componenets/Navbar2";
import { useState } from "react";
import Footer from "../componenets/Footer";

interface cartDataI {
  item: {
    productId?: string;
    quantity: number;
  }[];
}

const ProductDetail = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState("");

  // 🛒 Mutation to Add Product to Cart
  const mutation = useMutation({
    mutationFn: async (cartData: cartDataI) => {
      const res = await axios.post("http://localhost:3002/api/cart", cartData, {
        withCredentials: true,
      });
      return res.data;
    },
    onSuccess: (data) => {
      console.log("Added to cart successfully:", data);
      alert("Item added to cart ✅");
    },
    onError: (error) => {
      console.error("Error adding to cart:", error);
      alert("Failed to add to cart ❌");
    },
  });

  // 🧾 Fetch product details
  const { data, isPending, error } = useQuery({
    queryKey: ["productDetail", id],
    queryFn: async () => {
      const res = await axios.get(`http://localhost:3001/api/products/${id}`, {
        withCredentials: true,
      });
      return res.data.product;
    },
  });

  if (isPending)
    return <div className="text-center mt-20 text-xl">Loading...</div>;
  if (error)
    return (
      <div className="text-center mt-20 text-red-500">
        Error fetching product.
      </div>
    );
  if (!data) return null;

  const images = data.images || [];
  const mainImage = selectedImage || images[0]?.url || "";

  // 🧩 Handle Add to Cart
  const handleAddToCart = () => {
    mutation.mutate({
      item: [
        {
          productId: id,
          quantity: 1,
        },
      ],
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar2 />

      <div className="max-w-6xl mx-auto mt-10 bg-white rounded-2xl flex flex-col lg:flex-row gap-10 p-6">
        {/* 🖼️ Left: Thumbnails */}
        <div className="flex flex-col items-center gap-3">
          {images.map((img:any, index:any) => (
            <img
              key={index}
              src={img.thumbnail || img.url}
              alt={`thumb-${index}`}
              className={`w-20 h-20 object-cover rounded-lg cursor-pointer border transition-all duration-300 transform hover:scale-110 ${
                mainImage === img.url
                  ? "border-black shadow-md"
                  : "border-gray-200 hover:border-gray-400"
              }`}
              onClick={() => setSelectedImage(img.url)}
            />
          ))}
        </div>

        {/* 🎨 Center: Main Image */}
        <div className="flex-1 flex justify-center items-center">
          <div className="relative group w-full max-w-lg h-[480px] overflow-hidden rounded-2xl shadow-lg">
            <img
              src={mainImage}
              alt={data.title}
              className="w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-105 group-hover:brightness-105"
            />

            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-700"></div>
          </div>
        </div>

        {/* 🧾 Right: Product Info */}
        <div className="w-full lg:w-1/3 bg-[#f3f3f3] py-5 px-5 flex flex-col gap-4 rounded-2xl shadow-sm">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{data.title}</h1>
            <p className="text-red-600 font-semibold mt-1">By Artist Name</p>
            <p className="text-gray-500 text-sm">India</p>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-gray-700 mb-2">{data.description}</p>
            <p className="text-gray-500 text-sm">
              Ships in a Box 📦 | Stock: {data.stocks}
            </p>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-3xl font-semibold text-gray-900">
              ₹{data.price.amount.toLocaleString("en-IN")}{" "}
              <span className="text-lg font-normal">{data.price.currency}</span>
            </p>

            <div className="flex flex-col gap-3 mt-4">
              <button
                onClick={handleAddToCart}
                disabled={mutation.isPending}
                className={`${
                  mutation.isPending
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-black hover:bg-gray-900"
                } text-white py-3 cursor-pointer rounded-lg font-medium transition-all duration-300`}
              >
                {mutation.isPending ? "ADDING..." : "ADD TO CART"}
              </button>

              <button className="border border-gray-300 hover:bg-gray-100 py-3 rounded-lg font-medium transition-all duration-300">
                💬 Make an Offer
              </button>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4 text-sm text-gray-600 space-y-2">
            <p>✔ Shipping included</p>
            <p>✔ 14-day satisfaction guarantee</p>
          </div>
        </div>
      </div>
   <div className="pt-10">
       <Footer/>
   </div>
    </div>
  );
};

export default ProductDetail;
