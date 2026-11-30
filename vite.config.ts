import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { cpSync, existsSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const legacyFiles = ['banco-roteiro.html', 'calculadora-cidadao.html', 'checklist.html', 'especies.html', 'finanto.html', 'happy.html', 'icred.html', 'minimos.html', 'quali.html', 'quem-porta.html', 'regras.html', 'troco.html']

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'preserve-apgi-originals',
      closeBundle() {
        const out = resolve('dist')
        mkdirSync(out, { recursive: true })
        for (const dir of ['documentos', 'referencia']) if (existsSync(dir)) cpSync(dir, resolve(out, dir), { recursive: true })
        for (const file of legacyFiles) if (existsSync(file)) cpSync(file, resolve(out, file))
        if (existsSync('assets')) cpSync('assets', resolve(out, 'assets'), { recursive: true })
        if (existsSync('legacy/index.html')) cpSync('legacy/index.html', resolve(out, 'legacy-index.html'))
        if (existsSync('web.config')) cpSync('web.config', resolve(out, 'web.config'))
      },
    },
  ],
  build: { target: 'es2022', sourcemap: true },
})
