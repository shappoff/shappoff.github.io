import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    trailingSlash: false,
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'radzima.net',
                port: '',
                pathname: '/*',
                search: '',
            },
        ],
    },
};

export default nextConfig;
