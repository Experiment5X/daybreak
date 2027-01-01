import type { NextConfig } from 'next'

const config: NextConfig = {
  images: {
    localPatterns: [
      { pathname: '/**', search: '' },
      { pathname: '/parks/*/hero.webp' },
    ],
  },
}

export default config
