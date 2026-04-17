import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../../components/dashboard/Sidebar.jsx";

export default function DashboardLayout() {
  return (
    <div className="container-pc py-8">
      <div className="grid lg:grid-cols-[280px_1fr] gap-4 items-start">
        <div className="lg:sticky lg:top-20">
          <Sidebar />
        </div>
        <div className="space-y-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
