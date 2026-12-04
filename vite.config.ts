import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type ProxyOptions } from 'vite'
import path from 'path'

const API_ENDPOINTS: Record<string, string> = {
  '/api/login': 'https://qf5k9fspl0.execute-api.us-east-1.amazonaws.com/default/login',
  '/api/balance': 'https://2k0ic4z7s5.execute-api.us-east-1.amazonaws.com/default/balance',
  '/api/transfer': 'https://ofqx4zxgcf.execute-api.us-east-1.amazonaws.com/default/transfer',
  '/api/transfer-list': 'https://n0qaa2fx3c.execute-api.us-east-1.amazonaws.com/default/transferList',
}

/**
 * Builds Vite proxy entries so browser requests stay same-origin and avoid
 * CORS failures against the AWS API Gateway endpoints.
 */
function createApiProxy(endpoints: Record<string, string>): Record<string, ProxyOptions> {
  // Match more specific prefixes (e.g. /api/transfer-list) before shorter ones (/api/transfer).
  const sortedEntries = Object.entries(endpoints).sort(([a], [b]) => b.length - a.length)

  return Object.fromEntries(
    sortedEntries.map(([localPath, remoteUrl]) => {
      const { origin, pathname } = new URL(remoteUrl)
      return [
        localPath,
        {
          target: origin,
          changeOrigin: true,
          rewrite: (reqPath) => reqPath.replace(localPath, pathname),
        },
      ]
    }),
  )
}

const apiProxy = createApiProxy(API_ENDPOINTS)

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  server: {
    proxy: apiProxy,
  },
  preview: {
    proxy: apiProxy,
  },
})
