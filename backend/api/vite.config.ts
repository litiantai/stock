import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vite'

// host: 允许局域网内手机 / 模拟器（10.x、192.168.x）通过本机 IP 访问；
// 仅默认 localhost 时，外机连 ERR_NETWORK。
export default defineConfig({
  plugins: [cloudflare()],
  server: {
    host: true,
    port: 5174,
    strictPort: true,
  },
})
