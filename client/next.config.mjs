/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d2cj5gv0sab1kl.cloudfront.net",
        port: "",
        pathname: "/static-ecw/**",
      },
    ],
  },
};

export default nextConfig;
