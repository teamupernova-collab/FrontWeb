import React from "react";
import Sidebar from "@/layouts/DashSlidebar";


const Home: React.FC = () => {
  return (
    <div className="bg-slate-200 pt-12 w-full">
      <Sidebar>
        <h1 className="text-3xl font-medium py-3">Dashboard</h1>
      </Sidebar>
    </div>
  );
};

export default Home;
