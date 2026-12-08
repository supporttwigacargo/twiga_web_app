/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // The old demo portal was removed; send old links to the shop page.
    return [{ source: "/portal", destination: "/shop", permanent: true }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;

