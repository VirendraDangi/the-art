import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Navbar2 from "../componenets/Navbar2";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Footer from "../componenets/Footer";

interface ProductI {
  _id: string;
  title: string;
  description: string;
  images: { url: string; thumbnail: string }[];
  price: { amount: number; currency: string };
}

interface FilterForm {
  q: string;
  minprice: string;
  maxprice: string;
}

const Arts = () => {
  const navigate = useNavigate();


  const { register, handleSubmit, watch } = useForm<FilterForm>({
    defaultValues: {
      q: "",
      minprice: "",
      maxprice: "",
    },
  });

  const q = watch("q");
  const minprice = watch("minprice");
  const maxprice = watch("maxprice");

  const [debounceSearch, setdebounceSearch] = useState(q);

  const { data, isPending, error, refetch } = useQuery<ProductI[]>({
    queryKey: ["productData", debounceSearch, minprice, maxprice],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (debounceSearch) params.append("q", debounceSearch);
      if (minprice) params.append("minprice", minprice);
      if (maxprice) params.append("maxprice", maxprice);

      const res = await axios.get(`http://localhost:3001/api/products?${params.toString()}`, {
        withCredentials: true,
      });

      return res.data.products;
    },
  });

  useEffect(() => {
    const handler = setTimeout(() => {
      setdebounceSearch(q);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [q]);


  const onSubmit = () => refetch();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar2 />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Art Products
          </h1>
          <p className="text-gray-600 text-lg">Discover unique artwork from talented artists</p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-2xl shadow-md p-6 mb-10 border border-gray-100"
        >
          <div className="flex flex-wrap gap-4 items-center justify-center">
            <div className="relative flex-1 min-w-[250px] max-w-md">
              <svg
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Search artworks..."
                {...register("q")}
                className="border border-gray-200 rounded-xl pl-12 pr-4 py-3 w-full focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all outline-none"
              />
            </div>

            <div className="relative min-w-[140px]">
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">₹</span>
              <input
                type="number"
                placeholder="Min Price"
                {...register("minprice")}
                className="border border-gray-200 rounded-xl pl-8 pr-4 py-3 w-full focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all outline-none"
              />
            </div>

            <div className="relative min-w-[140px]">
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">₹</span>
              <input
                type="number"
                placeholder="Max Price"
                {...register("maxprice")}
                className="border border-gray-200 rounded-xl pl-8 pr-4 py-3 w-full focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all outline-none"
              />
            </div>
          </div>
        </form>

       
        {isPending ? (
          <div className="text-center mt-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-500"></div>
            <p className="mt-4 text-gray-600">Loading amazing artworks...</p>
          </div>
        ) : error ? (
          <div className="text-center mt-20">
            <div className="text-red-500 text-xl mb-2">⚠️ Something went wrong!</div>
            <p className="text-gray-600">Please try again later</p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {data?.map((product) => (
              <div
                key={product._id}
                onClick={() => navigate(`/product/details/${product._id}`)}
                className="group cursor-pointer bg-white rounded-3xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:-translate-y-2"
              >
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={product.images[0]?.thumbnail || product.images[0]?.url}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm font-semibold text-gray-800">View Details</span>
                  </div>
                </div>
                
                <div className="p-5">
                  <h2 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {product.title}
                  </h2>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-500 uppercase tracking-wide mb-1">Price</span>
                      <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        ₹{product.price.amount.toLocaleString()}
                      </span>
                    </div>
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-full group-hover:scale-110 transition-transform">
                      <svg
                        className="w-5 h-5 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {data && data.length === 0 && (
          <div className="text-center mt-20">
            <div className="text-6xl mb-4">🎨</div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">No artworks found</h3>
            <p className="text-gray-600">Try adjusting your filters</p>
          </div>
        )}
      </div>
      <Footer/>
    </div>
  );
};

export default Arts;