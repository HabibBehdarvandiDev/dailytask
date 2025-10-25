import DashboardHeader from "@/components/shared/dashboard/header/header";
import DashboardSidebar from "@/components/shared/dashboard/sidebar/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <SidebarProvider>
            <section className="min-h-screen min-w-screen bg-background flex relative">
                <DashboardSidebar />

                <section className="flex flex-col flex-1 h-screen">
                    <DashboardHeader />

                    <main className="flex-1 overflow-auto p-4 bg-background container">
                        {children}
                    </main>
                </section>
            </section>
        </SidebarProvider>
    );
};

export default DashboardLayout;
