import { useState } from "react";
import SideBar from "./components/SiderBar";
import Topbar from "./components/TopBar";
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Orders from './pages/Orders'
import Report from './pages/Report';
import Users from './pages/Users'
import SignIn from "./pages/SignIn";
import Unauthorized from "./pages/Unauthorized"
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import { useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ProtectedRoute = ({ children,  allowedRoles }) => {
  const {user, isAuthenticated } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if(!user || !allowedRoles.includes(user.role)){
    return <Navigate to="/unauthorized"  replace/>

  }

  return (
    <>
      <SideBar />
      <Topbar />
      <div className="ml-[18%] mt-[70px] w-[82%] overflow-x-hidden">
        {children}
      </div>
    </>
  );
};

function App() {
  return (
    <>
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<SignIn />} />
          
          {/* Protected Routes */}
          <Route path="/" element={
            <ProtectedRoute allowedRoles={["admin", "institution"]}>
              <Navigate to="/dashboard" replace />
            </ProtectedRoute>
          } />

          <Route path="/dashboard" element={
            <ProtectedRoute allowedRoles={["admin", "institution"]}>
              <Dashboard />
            </ProtectedRoute>
          } />

          <Route path="/products" element={
            <ProtectedRoute allowedRoles={["admin", "institution"]}>
              <Products />
            </ProtectedRoute>
          } />

          <Route path="/orders" element={
            <ProtectedRoute allowedRoles={["admin", "institution"]}>
              <Orders />
            </ProtectedRoute>
          } />
          <Route path="/users" element={
            <ProtectedRoute allowedRoles={["admin", "institution"]}>
              <Users/>
            </ProtectedRoute>
          } />
          
          <Route path="/reports" element={
            <ProtectedRoute allowedRoles={["admin", "institution"]}>
              <Report />
            </ProtectedRoute>
          } />

          <Route path="/unauthorized" element={<Unauthorized />} />


         
        </Routes>
      </div>
    </Router>
     <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;