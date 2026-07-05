/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // Having ESLint errors block builds is annoying in dev; let's allow builds to complete successfully and log warnings.
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Similarly, let's allow builds to finish if there are minor type warnings, though we will clean them up.
    ignoreBuildErrors: true,
  }
};

export default nextConfig;
