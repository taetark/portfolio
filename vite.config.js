import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base '/' = the site lives at the top of the domain (Vercel)
export default defineConfig({ base: '/', plugins: [react()] })