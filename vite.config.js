import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Content-Security-Policy for the production build. connect-src is 'none' because the app talks to
// no server at all; loosen it only when there is one, and only for that one address.
// The dev server is left alone because hot reload needs inline scripts and a socket.
const CSP = [
  "default-src 'none'", "script-src 'self'", "style-src 'self'", "img-src 'self' data:",
  "connect-src 'none'", "object-src 'none'", "base-uri 'none'", "form-action 'none'",
].join('; ')

const securityMeta = {
  name: 'security-meta',
  apply: 'build',
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' },
    { tag: 'meta', attrs: { name: 'referrer', content: 'no-referrer' }, injectTo: 'head' },
  ],
}

export default defineConfig({
  // Relative paths, so the build works at rocky-recon.github.io/ClosetsbyDesmond/.
  base: './',
  plugins: [react(), securityMeta],
})
