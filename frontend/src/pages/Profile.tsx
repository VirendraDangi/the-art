import { useState } from "react";
import Navbar2 from "../componenets/Navbar2";
import axios from "axios";
import { useQuery, useMutation } from "@tanstack/react-query";
import {MapPin, Trash2,User,Mail,LogOut,  Plus, X} from "lucide-react";
import Footer from "../componenets/Footer";

interface Address {
  _id?: string;
  street: string;
  city: string;
  state: string;
  country: string;
  zip: string;
}

interface UserType {
  id: string;
  username: string;
  email: string;
  name : string
}

const Profile = () => {
 
  const [modalOpen, setModalOpen] = useState(false);

  const [address, setAddress] = useState<Address>({
    street: "",
    city: "",
    state: "",
    country: "",
    zip: "",
  });


  const { data: userData, isLoading } = useQuery<UserType>({
    queryKey: ["current-user"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3000/api/auth/me", {
        withCredentials: true,
      });
      return res.data.user;
    },
  });

 
  const { data: addressData } = useQuery({
    queryKey: ["user-address"],
    queryFn: async () => {
      const res = await axios.get(
        "http://localhost:3000/api/auth/user/me/address",
        { withCredentials: true }
      );
      return res.data.address;
    },
  });


  const addAddressMutation = useMutation({
    mutationFn: async () =>
      axios.post("http://localhost:3000/api/auth/user/me/address", address, {
        withCredentials: true,
      }),
    onSuccess: () => {
      alert("address added")
      setModalOpen(false);
      setAddress({ street: "", city: "", state: "", country: "", zip: "" });
    },
  });

  const deleteHandler = async (id: string) => {
    await axios.delete(`http://localhost:3000/api/auth/user/me/address/${id}`, {
      withCredentials: true,
    });
  };


  const logoutHandler = async () => {
    await axios.get("http://localhost:3000/api/auth/logout", { withCredentials: true });
    window.location.href = "/login";
  };

  if (isLoading)
    return (
      <div className="w-full text-center py-40 text-lg text-gray-600">
        Loading Profile...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar2 />

      <div className="max-w-5xl mx-auto p-6 mt-8">
        
        {/* ✅ Profile Card */}
        <div className="bg-white shadow-md rounded-xl p-6 flex items-center gap-6">
          <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center text-3xl font-bold">
            {userData?.username?.charAt(0)?.toUpperCase()}
          </div>

          <div className="flex-1">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <User size={20} /> {userData?.name}
            </h2>
            <p className="text-gray-600 flex items-center gap-2">
              <Mail size={18} /> {userData?.email}
            </p>
          </div>

          <button
            onClick={logoutHandler}
            className="flex cursor-pointer items-center gap-2 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>

        {/* ✅ Address Section */}
        <div className="mt-10">
          <div className="flex justify-between mb-4">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <MapPin /> Saved Addresses
            </h3>
            <button
              onClick={() => setModalOpen(true)}
              className="flex cursor-pointer items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              <Plus size={18} /> Add Address
            </button>
          </div>

          {/* ✅ Address Cards */}
          {addressData?.length ? (
            <div className="grid md:grid-cols-2 gap-4">
              {addressData.map((addr: Address) => (
                <div key={addr._id} className="bg-white p-4 rounded-lg shadow-md">
                  <p className="font-medium">{addr.street}</p>
                  <p className="text-sm text-gray-600">
                    {addr.city}, {addr.state} - {addr.zip}
                  </p>
                  <p className="text-sm text-gray-600">
                    {addr.country}
                  </p>

                  <button
                    onClick={() => deleteHandler(addr._id!)}
                    className="text-red-600 cursor-pointer mt-2 flex items-center gap-1"
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No addresses added yet.</p>
          )}
        </div>
      </div>

      {/* ✅ Modal: Add Address */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-96 relative">

            <button
              className="absolute cursor-pointer right-3 top-3 text-gray-600"
              onClick={() => setModalOpen(false)}
            >
              <X />
            </button>

            <h3 className="text-xl font-bold mb-4">Add Address</h3>

            <div className="flex flex-col gap-3">
              {Object.keys(address).map((key) => (
                <input
                  key={key}
                  placeholder={key.toUpperCase()}
                  value={(address as any)[key]}
                  onChange={(e) =>
                    setAddress({ ...address, [key]: e.target.value })
                  }
                  className="border p-2 rounded-md"
                />
              ))}
            </div>

            <button
              onClick={() => addAddressMutation.mutate()}
              className="mt-4 w-full cursor-pointer bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg"
            >
              Save Address
            </button>
          </div>
        </div>
      )}
      <div className="pt-30">
        <Footer/>
      </div>
    </div>
  );
};

export default Profile;
