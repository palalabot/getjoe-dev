/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Retired post; keep the indexed URL working.
      {
        source: "/blog/pfsense-general-information",
        destination: "/blog",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
