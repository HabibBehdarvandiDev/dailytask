import DashboardDock from "@/components/shared/dashboard/dock/dock";
import DashboardHeader from "@/components/shared/dashboard/header/header";
import DashboardSidebar from "@/components/shared/dashboard/sidebar/sidebar";
import React from "react";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <section className="min-h-screen min-w-screen bg-background flex relative">

      <DashboardSidebar />

      <section className="flex flex-col flex-1 h-screen">
        <DashboardHeader />

        <main className="flex-1 overflow-auto p-4 bg-background container">
          {children}
        </main>
      </section>

      <DashboardDock />
    </section>
  );
};

export default DashboardLayout;
