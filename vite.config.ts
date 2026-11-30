import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { fileURLToPath, URL } from 'node:url';
import handler from './api/contact.ts';

function apiContactPlugin(): Plugin {
  return {
    name: 'api-contact-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split('?')[0];
        if (path === '/api/contact') {
          await handler(req, res);
        } else {
          next();
        }
      });
    }
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load all .env keys into process.env so the /api/contact middleware can read SMTP_*.
  const env = loadEnv(mode, process.cwd(), '');
  for (const [key, value] of Object.entries(env)) {
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }

  return {
    plugins: [react(), apiContactPlugin()],
    server: {
      watch: {
        // Chrome locks unfinished downloads. Watching them crashes the dev server on Windows.
        ignored: ['**/.git/**', '**/node_modules/**', '**/*.crdownload']
      }
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: (id) => {
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router')) {
              return 'react-vendor';
            }
            if (id.includes('node_modules/gsap')) {
              return 'gsap-vendor';
            }
            if (id.includes('node_modules/framer-motion')) {
              return 'animation-vendor';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'ui-vendor';
            }
            return undefined;
          }
        }
      }
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  };
});
