import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { motion } from "framer-motion";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { X } from "lucide-react";

type FormValues = {
  title: string;
  description: string;
  priceAmount: number;
  priceCurrency: string;
  stocks: number;
  files?: FileList;
};

interface ProductModalProps {
  open: boolean;
  onClose: () => void;
  existingProduct?: any;
  mode?: "add" | "edit";
}

export default function ProductModal({
  open,
  onClose,
  existingProduct,
  mode = "add",
}: ProductModalProps) {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>();

  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);

  useEffect(() => {
    if (mode === "edit" && existingProduct) {
      setValue("title", existingProduct.title);
      setValue("description", existingProduct.description);
      setValue("priceAmount", existingProduct.price.amount);
      setValue("priceCurrency", existingProduct.price.currency || "INR");
      setValue("stocks", existingProduct.stocks);
      setPreviewUrls(existingProduct.images?.map((img: any) => img.url) || []);
    }
  }, [mode, existingProduct, setValue]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setSelectedFiles(files);
      const previews = Array.from(files).map((file) => URL.createObjectURL(file));
      setPreviewUrls(previews);
    }
  };


  const mutation = useMutation({
    mutationFn: async (formData: FormValues) => {
      if (mode === "add") {
        const data = new FormData();
        data.append("title", formData.title);
        data.append("description", formData.description);
        data.append("priceAmount", formData.priceAmount.toString());
        data.append("priceCurrency", formData.priceCurrency);
        data.append("stocks", formData.stocks.toString());
        if (selectedFiles) Array.from(selectedFiles).forEach((f) => data.append("files", f));

        const res = await axios.post("http://localhost:3001/api/products", data, {
          withCredentials: true,
        });
        return res.data;
      } else {
     
        const updates = {
          title: formData.title,
          description: formData.description,
          price: {
            amount: formData.priceAmount,
            currency: formData.priceCurrency,
          },
        };
        const res = await axios.put(
          `http://localhost:3001/api/products/${existingProduct._id}`,
          updates,
          { withCredentials: true }
        );
        return res.data;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myArt"] });
      alert(`Product ${mode === "add" ? "added" : "updated"} successfully ✅`);
      onClose();
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        alert(error.response?.data?.message || "Request failed");
      } else alert("Unexpected error occurred");
    },
  });

  const onSubmit = (data: FormValues) => mutation.mutate(data);

  if (!open) return null;

  return (
    <div className="fixed inset-0 flex justify-center items-center p-6 bg-black/40 backdrop-blur-xs overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white w-full max-w-2xl rounded-2xl shadow-lg p-8"
      >
        <div className="flex justify-end cursor-pointer mb-2" onClick={onClose}>
          <X />
        </div>

        <h1 className="text-3xl font-semibold text-center mb-6 text-gray-800">
          {mode === "add" ? "🛍️ Add New Product" : "✏️ Edit Product"}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Title
            </label>
            <input
              type="text"
              {...register("title", { required: "Title is required" })}
              placeholder="Enter product title"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              {...register("description", { required: "Description is required" })}
              placeholder="Write a short description..."
              className="w-full border rounded-lg px-3 py-2 h-28 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
            />
          </div>

          {/* Price & Stocks */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price
              </label>
              <input
                type="number"
                {...register("priceAmount", { required: "Price is required" })}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Currency
              </label>
              <input
                type="text"
                {...register("priceCurrency")}
                defaultValue="INR"
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Stocks */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stocks</label>
            <input
              type="number"
              {...register("stocks", { required: "Stock is required" })}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Image Upload (only for Add mode) */}
          {mode === "add" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Images
              </label>
              <div className="border-2 border-dashed border-gray-300 p-6 rounded-lg text-center hover:bg-gray-50 transition cursor-pointer">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="files"
                />
                <label htmlFor="files" className="cursor-pointer text-gray-600">
                  <span className="text-blue-600 font-medium">Click to upload</span> or drag
                  images here
                </label>
              </div>
              {previewUrls.length > 0 && (
                <div className="grid grid-cols-3 gap-3 mt-4">
                  {previewUrls.map((url, idx) => (
                    <img key={idx} src={url} alt="" className="rounded-lg border object-cover" />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Submit */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            disabled={mutation.isPending}
            className="w-full bg-gradient-to-r cursor-pointer from-blue-500 to-indigo-600 text-white py-3 rounded-xl font-medium shadow-md hover:opacity-90 disabled:opacity-60"
          >
            {mutation.isPending
              ? mode === "add"
                ? "Creating..."
                : "Updating..."
              : mode === "add"
              ? "Add Product"
              : "Update Product"}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
