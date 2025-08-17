import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    images: {
        remotePatterns: [
            {
                protocol: "https", // Restrict to HTTPS for security
                hostname: "**", // Wildcard to allow all domains
            },
        ],
    },
};

export default nextConfig;
