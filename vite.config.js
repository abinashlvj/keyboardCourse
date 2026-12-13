import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        paymentCallback: resolve(__dirname, 'payment-callback.html'),
      },
    },
  },
});
