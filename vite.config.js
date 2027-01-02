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
  esbuild: {
    drop: ['console', 'debugger'],
    legalComments: 'none',
  },
  build: {
    outDir: 'dist',
    target: 'es2020',
    minify: 'esbuild',
    cssMinify: true,
    cssCodeSplit: true,
    sourcemap: false,
    modulePreload: {
      resolveDependencies(_filename, deps) {
        // 仅允许首屏必需的 vendor/entry 预加载，非首屏重模块绝不塞进首屏 preload
        const blocked = [
          'three-vendor',
          'math-vendor',
          'gsap-vendor',
          'fuse-vendor',
          'bili-videos',
          'appendix-data',
          'concept-extras',
          'teacher-data',
          'orbital-data',
          'hybrid-engine',
          'mol3d-data',
          'chem-templates',
          'katex-vendor',
          'symbols-data',
          'symbol-archives',
          'library-q-',
          'library-n-',
          'library-m-',
          'library-glossary',
          'exam-guide-data',
          'CheatSheetView',
          'mock-paper-',
          'splash-intro',
        ];
        return deps.filter((d) => !blocked.some((name) => d.includes(name)));
      },
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('SplashIntro') || id.includes('splash.css')) return 'splash-intro';
          if (id.includes('node_modules/katex')) return 'katex-vendor';
          if (id.includes('node_modules/three')) return 'three-vendor';
          if (id.includes('node_modules/mathjs')) return 'math-vendor';
          if (id.includes('node_modules/gsap') || id.includes('node_modules/@gsap')) return 'gsap-vendor';
          if (id.includes('node_modules/fuse.js')) return 'fuse-vendor';
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) return 'react-vendor';
          if (id.includes('node_modules/lucide-react')) return 'icons-vendor';
          if (id.includes('/src/data/biliVideos') || id.includes('\\src\\data\\biliVideos')) return 'bili-videos';
          if (id.includes('/src/components/tools/appendixData') || id.includes('\\src\\components\\tools\\appendixData')) return 'appendix-data';
          if (id.includes('/src/data/conceptExtras') || id.includes('\\src\\data\\conceptExtras')) return 'concept-extras';
          if (id.includes('/src/components/teacher/teacherFocusData') || id.includes('\\src\\components\\teacher\\teacherFocusData')) return 'teacher-data';
          if (id.includes('/src/components/orbital/orbitalData') || id.includes('\\src\\components\\orbital\\orbitalData')) return 'orbital-data';
          if (id.includes('/src/components/hybrid/hybridEngine') || id.includes('\\src\\components\\hybrid\\hybridEngine')) return 'hybrid-engine';
          if (id.includes('/src/components/mol3d/molecules') || id.includes('\\src\\components\\mol3d\\molecules')) return 'mol3d-data';
          if (id.includes('/src/components/tools/chemTemplates') || id.includes('\\src\\components\\tools\\chemTemplates')) return 'chem-templates';
          if (id.includes('/src/data/symbolsData') || id.includes('\\src\\data\\symbolsData') || id.includes('symbolsExtraData') || id.includes('dynamicSymbolRegistry') || id.includes('symbolAnnotator')) return 'symbols-data';
          if (id.includes('/src/data/symbolArchives') || id.includes('\\src\\data\\symbolArchives') || id.includes('symbolExtraArchives')) return 'symbol-archives';
          if (id.includes('questions-ch1')) return 'library-q-ch1';
          if (id.includes('questions-ch2')) return 'library-q-ch2';
          if (id.includes('questions-ch3')) return 'library-q-ch3';
          if (id.includes('questions-ch4')) return 'library-q-ch4';
          if (id.includes('questions-ch5')) return 'library-q-ch5';
          if (id.includes('notes-ch1')) return 'library-n-ch1';
          if (id.includes('notes-ch2')) return 'library-n-ch2';
          if (id.includes('notes-ch3')) return 'library-n-ch3';
          if (id.includes('notes-ch4')) return 'library-n-ch4';
          if (id.includes('notes-ch5')) return 'library-n-ch5';
          if (id.includes('methods-ch1')) return 'library-m-ch1';
          if (id.includes('methods-ch2')) return 'library-m-ch2';
          if (id.includes('methods-ch3')) return 'library-m-ch3';
          if (id.includes('methods-ch4')) return 'library-m-ch4';
          if (id.includes('methods-ch5')) return 'library-m-ch5';
          if (id.includes('/src/data/library/glossary') || id.includes('\\src\\data\\library\\glossary')) return 'library-glossary';
          if (id.includes('examGuideData')) return 'exam-guide-data';
          if (id.includes('mockExams/paper1') || id.includes('mockExams\\paper1')) return 'mock-paper-1';
          if (id.includes('mockExams/paper2') || id.includes('mockExams\\paper2')) return 'mock-paper-2';
          if (id.includes('mockExams/paper3') || id.includes('mockExams\\paper3')) return 'mock-paper-3';
          if (id.includes('mockExams/paper4') || id.includes('mockExams\\paper4')) return 'mock-paper-4';
          if (id.includes('mockExams/paper5') || id.includes('mockExams\\paper5')) return 'mock-paper-5';
          return undefined;
        },
      },
    },
  },
});
