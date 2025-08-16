import SwirlingEffectSpinner from "@/components/shared/swirling-effect-spinner";
import React from "react";

const loading = () => {
    return (
        <div className="absolute top-0 right-0 z-50 bg-background flex items-center justify-center align-middle">
            <SwirlingEffectSpinner />
        </div>
    );
};

export default loading;
