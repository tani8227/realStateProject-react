import React from "react";

import { Outlet } from "react-router";

import Sidebar from "../components/Sidebar";

const AgentLayout = () => {
  return (
    <div className="min-h-screen bg-[#F5F5F7] p-3 md:p-5">
      <div className="flex gap-5">
        <Sidebar />
        <div className="flex-1">
          <div className="mt-5">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentLayout;