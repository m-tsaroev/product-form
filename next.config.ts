import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	/* config options here */
	reactCompiler: true,
	env: {
		APP_ENV: process.env.APP_ENV,
		APP_URL: process.env.APP_URL,
		SERVER_URL: process.env.SERVER_URL,
		DOMAIN: process.env.DOMAIN,
		TOKEN: process.env.TOKEN
	},
	async rewrites() {
		return [
			{
				source: '/api/v1/:path*',
				destination: `${process.env.SERVER_URL}api/v1/:path*`
			}
		]
	},
}

export default nextConfig
