/** @type {import('next').NextConfig} */
const nextConfig = {
  // Reduce file watcher strain on macOS (prevents EMFILE crashes)
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        ignored: ['**/node_modules/**', '**/.git/**', '**/.next/**'],
        poll: 2000,
      }
    }
    return config
  },
}

module.exports = nextConfig
