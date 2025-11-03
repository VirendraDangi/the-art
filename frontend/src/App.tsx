import { Route, Routes } from "react-router-dom"

import Login from "./pages/Login"
import Arts from "./pages/Arts"
import Home from "./pages/Home"
import SignUp from "./pages/SingUp"


import ProtectedRoute from "./componenets/ProtectedRoute"

import MyArt from "./pages/MyArt"
import ProductDetail from "./pages/productDetail"
import Order from "./pages/Order"
import Payment from "./pages/Payment"
import Profile from "./pages/Profile"
import Ai from "./pages/Ai"
import SellerDashboard from "./pages/SellerDashboard"


const App = () => {


  
    

  return (
    <div>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/arts" element={<Arts />} />
        <Route path="/cart/purchase" element={<Order />} />
        <Route path="/" element={<Home />} />
   
        <Route path="/product/details/:id" element={<ProductDetail/>} />
          <Route path="/product/myArt" element={<ProtectedRoute><MyArt /></ProtectedRoute>} />
            <Route path="/seller/dashboard" element={<ProtectedRoute><SellerDashboard /></ProtectedRoute>} />
        <Route path="/payment-page/:orderID" element={<Payment/>}/>
           <Route path="/user/profile" element={<Profile />} />
              <Route path="/ai" element={<Ai/>} />
              
      </Routes>

    </div>
  )
}

export default App
