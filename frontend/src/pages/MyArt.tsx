import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Navbar2 from "../componenets/Navbar2";
import axios from "axios";
import { motion } from "framer-motion";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import AddProduct from "./AddProduct";
import Footer from "../componenets/Footer";

const MyArt = () => {
  const queryClient = useQueryClient();
    const [popUp, setpopUp] = useState(false)
    const [editProduct, setEditProduct] = useState<any>(null);


  const { data, isPending, error  } = useQuery({
    queryKey: ["myArt"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3001/api/products/seller", {
        withCredentials: true,
      });
      return res.data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await axios.delete(`http://localhost:3001/api/products/${id}`, {
        withCredentials: true,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myArt"] });
    },
  });

  if (isPending)
    return (
 <div> 
     <Navbar2 /> 
      <div className="flex items-center justify-center min-h-screen text-lg font-medium text-gray-600">
        Loading your artworks...
      </div>
      </div>
    );

  if (error)
    return (
 <div>    
      <Navbar2/>
      <div className="flex items-center justify-center min-h-screen text-red-500 text-lg font-semibold">
        No arts found
      </div>
      </div>
    );

  const products = data?.products || [];
   


  return (
    <div className="min-h-screen relative bg-gradient-to-b from-gray-50 to-gray-100">
      <Navbar2 />

      <div className="max-w-7xl mx-auto px-6 py-10">

         <AddProduct open={popUp} onClose={()=>{setpopUp(false)} } mode="add" />

 <AddProduct
  open={!!editProduct}
  onClose={() => setEditProduct(null)}
  existingProduct={editProduct}
  mode="edit"
/>


   <div className="flex gap-2 justify-end">
  <button
    onClick={() => setpopUp(true)}
    className="flex cursor-pointer  items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md text-sm font-medium shadow-sm hover:shadow-md transition-all duration-200"
  >
    <Plus className="text-xl " />
    Add Arts
  </button>
</div>


        <h1 className="text-3xl font-bold text-gray-800 mb-10 text-center">
          🎨 My Art Gallery
        </h1>

    

        {products.length === 0 ? (
          <div className="text-gray-500 text-center py-20 text-lg">
            You haven’t uploaded any artworks yet.
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.map((art: any, i: number) => (
              <motion.div
                key={art._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl shadow hover:shadow-lg transition-all overflow-hidden"
              >
                <img
                  src={art.images?.[0]?.url}
                  alt={art.title}
                  className="w-full h-56 object-cover"
                />

                <div className="p-5 flex flex-col justify-between h-[220px]">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-800 truncate">
                      {art.title}
                    </h2>
                    <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                      {art.description}
                    </p>
                  </div>

                  <div className="flex justify-between items-end mt-4">
                    <div>
                      <p className="text-gray-900 font-bold">
                        ₹{art.price.amount.toLocaleString()}
                      </p>
                      <p
                        className={`text-sm ${
                          art.stocks > 0
                            ? "text-green-600"
                            : "text-red-500 font-medium"
                        }`}
                      >
                        {art.stocks > 0
                          ? `${art.stocks} in stock`
                          : "Out of stock"}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditProduct(art)}
                        className="flex cursor-pointer items-center gap-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-md text-sm transition"
                      >
                        <Pencil size={15} />
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          deleteMutation.mutate(art._id, {
                            onSuccess: () =>
                              alert(`${art.title} deleted successfully ✅`),
                          })
                        }
                        className="flex cursor-pointer items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-md text-sm transition"
                      >
                        <Trash2 size={15} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
      <Footer/>
    </div>
  );
};

export default MyArt;
