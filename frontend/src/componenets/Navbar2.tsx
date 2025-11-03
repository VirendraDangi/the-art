import { Bell, Menu, X, ShoppingCart, User2Icon } from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import CartModal from "../pages/Cart";
import Ai from "../pages/Ai";
import type { RootState } from "../store/Store";
import type { UserState } from "./Navbar";

const Navbar2 = () => {
  const user = useSelector((state: RootState) => state.userReducer as UserState);
  const [cartOpen, setCartOpen] = useState(false);
  const [AgentOn, setAgentOn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="w-full flex items-center justify-between bg-[#102030] px-6 md:px-10 py-4 text-white z-50">
        
        {/* Logo */}
        <h1 className="text-xl sm:text-2xl font-bold">
          THE <span className="text-blue-400">Art</span>
        </h1>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          <NavLink to="/" className={(e) => (e.isActive ? "text-blue-400" : "")}>
            Home
          </NavLink>

          <NavLink
            to="/arts"
            className={(e) => (e.isActive ? "text-blue-400" : "")}
          >
            Arts
          </NavLink>

          {user?.data?.role === "seller" && (
            <>
              <NavLink
                to="/product/myArt"
                className={(e) => (e.isActive ? "text-blue-400" : "")}
              >
                MyArt
              </NavLink>

              <NavLink
                to="/seller/dashboard"
                className={(e) => (e.isActive ? "text-blue-400" : "")}
              >
                Seller-Dashboard
              </NavLink>
            </>
          )}

          {user?.data?.role === "user" && (
            <div
              onClick={() => setAgentOn(true)}
              className="cursor-pointer hover:text-blue-400"
            >
              Ai-agent
            </div>
          )}
        </div>

        {/* Desktop Icons */}
        <div className="hidden md:flex items-center gap-6">
          <Bell className="cursor-pointer hover:text-blue-400" />

          <ShoppingCart
            onClick={() => setCartOpen(true)}
            className="cursor-pointer hover:text-blue-400"
          />

          {user.data ? (
            <NavLink
              className={(e) => (e.isActive ? "text-blue-400" : "")}
              to="/user/profile"
            >
              <User2Icon />
            </NavLink>
          ) : (
            <NavLink
              to="/login"
              className="px-4 py-2 border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-500 hover:text-white transition"
            >
              Login
            </NavLink>
          )}
        </div>

       
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

    
      {menuOpen && (
        <div className="md:hidden absolute w-full bg-[#102030] text-white top-16 left-0 p-6 flex flex-col gap-6 z-40 border-t border-gray-700">
          
          <NavLink onClick={() => setMenuOpen(false)} to="/" className="hover:text-blue-400">
            Home
          </NavLink>

          <NavLink onClick={() => setMenuOpen(false)} to="/arts" className="hover:text-blue-400">
            Arts
          </NavLink>

          {user?.data?.role === "seller" && (
            <>
              <NavLink
                onClick={() => setMenuOpen(false)}
                to="/product/myArt"
                className="hover:text-blue-400"
              >
                MyArt
              </NavLink>

              <NavLink
                onClick={() => setMenuOpen(false)}
                to="/seller/dashboard"
                className="hover:text-blue-400"
              >
                Seller-Dashboard
              </NavLink>
            </>
          )}

          {user?.data?.role === "user" && (
            <div
              onClick={() => {
                setAgentOn(true);
                setMenuOpen(false);
              }}
              className="cursor-pointer hover:text-blue-400"
            >
              Ai-agent
            </div>
          )}

          <div className="flex items-center gap-6 pt-4 border-t border-gray-700">
            <Bell className="cursor-pointer" />

            <ShoppingCart
              onClick={() => {
                setCartOpen(true);
                setMenuOpen(false);
              }}
              className="cursor-pointer"
            />

            {user.data ? (
              <NavLink
                onClick={() => setMenuOpen(false)}
                to="/user/profile"
              >
                <User2Icon />
              </NavLink>
            ) : (
              <NavLink
                onClick={() => setMenuOpen(false)}
                to="/login"
                className="px-4 py-2 border border-blue-500 text-blue-500 rounded-lg text-sm hover:bg-blue-500 hover:text-white transition"
              >
                Login
              </NavLink>
            )}
          </div>
        </div>
      )}

    
      <CartModal isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <Ai open={AgentOn} onClose={() => setAgentOn(false)} />
    </>
  );
};

export default Navbar2;
