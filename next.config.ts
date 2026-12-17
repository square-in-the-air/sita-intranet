import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  // The page used to live at /resources and /company-information; keep old links and bookmarks working
  async redirects() {
    return [
      { source: '/resources', destination: '/company', permanent: true },
      { source: '/company-information', destination: '/company', permanent: true },
      // News and the Inspo board were combined into Latest
      { source: '/news', destination: '/latest', permanent: true },
      { source: '/news/:slug', destination: '/latest/:slug', permanent: true },
      { source: '/inspo-board', destination: '/latest', permanent: true },
    ]
  },
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
