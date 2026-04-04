import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Login from "./Login";
import { useSelector } from "react-redux";
import { Loader } from "lucide-react";

const Layout = () => {
  const { user, loading } = useSelector((state) => state.auth);

  if (loading) {
    return <Loader />;
  }
  return (
    <div>
      {user ? (
        <div className="min-h bg-gray-50">
          <Navbar />
          <Outlet />
        </div>
      ) : (
        <Login />
      )}
    </div>
  );
};

export default Layout;
