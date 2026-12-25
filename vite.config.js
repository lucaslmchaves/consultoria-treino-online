import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Nada é embutido como "data:", que a política de segurança não permite para fontes.
  build: { assetsInlineLimit: 0 },
  server: {
    // Necessário para o Vite perceber alterações dentro do contêiner no Windows.
    watch: { usePolling: process.env.VITE_POLLING === 'true' },
  },
})
