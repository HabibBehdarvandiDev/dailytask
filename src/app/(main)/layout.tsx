import React from "react";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <section className="min-h-screen min-w-screen bg-background flex flex-col relative">
            {children}
        </section>
    );
};

export default MainLayout;
