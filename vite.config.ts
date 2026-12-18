import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // experimental Rust port of the React Compiler via oxc-transform-react: https://oxc.rs/docs/guide/usage/transformer/react-compiler
  plugins: [react({ compiler: { reportDiagnostics: true } })],
  server: {
    port: 5173,
    strictPort: false,
  },
});
