import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/keyboardCourse',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        paymentCallback: resolve(__dirname, 'payment-callback.html'),
        contactSupport: resolve(__dirname, 'contact-support.html'),
        privacyPolicy: resolve(__dirname, 'privacy-policy.html'),
        termsOfService: resolve(__dirname, 'terms-of-service.html'),
        refundPolicy: resolve(__dirname, 'refund-policy.html'),
        communityGuidelines: resolve(__dirname, 'community-guidelines.html'),
      },
    },
  },
});
