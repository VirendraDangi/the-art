// src/components/ProtectedRoute.jsx
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { type ReactNode } from 'react';
import type { RootState } from '../store/Store';
import type { UserState } from './Navbar';

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const user = useSelector((state:RootState)=>state.userReducer as UserState)
  console.log("p",user?.data?.role);
  

  if (user?.data?.role !== "seller") {
    return <Navigate to="/" replace />;
  }

  return children;  
};

export default ProtectedRoute;
