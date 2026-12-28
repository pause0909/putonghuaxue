import { execSync } from 'node:child_process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function resolveBuildMeta() {
  let commit = (process.env.GITHUB_SHA || '').trim().slice(0, 7);
  if (!commit) {
    try {
      commit = execSync('git rev-parse --short HEAD', {
        stdio: ['ignore', 'pipe', 'ignore'],
      })
        .toString()
        .trim();
    } catch {
      commit = 'local';
    }
  }
  const now = new Date();
  const stamp = now.toISOString().replace(/[-:TZ.]/g, '').slice(0, 14);
  return {
    commit,
    version: `${commit}-${stamp}`,
    builtAt: now.toISOString(),
  };
}

function versionManifestPlugin(base) {
  const meta = resolveBuildMeta();
  const payload = JSON.stringify(meta, null, 2);

  return {
    name: 'pt-version-manifest',
    transformIndexHtml(html) {
      return html
        .replace(/__APP_VERSION__/g, meta.version)
        .replace(/__APP_COMMIT__/g, meta.commit)
        .replace(/__APP_BASE__/g, base);
    },
    configureServer(server) {
      const paths = new Set([`${base}version.json`, '/version.json']);
      server.middlewares.use((req, res, next) => {
        const cleanPath = (req.url || '').split('?')[0];
        if (paths.has(cleanPath)) {
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
          res.end(payload);
          return;
        }
        next();
      });
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: payload,
      });
    },
  };
}

const APP_BASE = '/putonghuaxue/';

export default defineConfig({
  base: APP_BASE,
  plugins: [react(), versionManifestPlugin(APP_BASE)],
  build: {
    outDir: 'dist',
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three-vendor';
          if (id.includes('node_modules/mathjs')) return 'math-vendor';
          if (id.includes('node_modules/gsap') || id.includes('node_modules/@gsap')) return 'gsap-vendor';
          if (id.includes('node_modules/fuse.js')) return 'fuse-vendor';
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) return 'react-vendor';
          if (id.includes('node_modules/lucide-react')) return 'icons-vendor';
          return undefined;
        },
      },
    },
  },
});
