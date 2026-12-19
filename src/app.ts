import { createApp as createClientApp, createSSRApp } from 'vue'
import type { RouterHistory } from 'vue-router'
import App from './App.vue'
import { makeRouter } from './router'
import './assets/fonts'
import './assets/main.css'

// Shared by the browser entry (hydration) and the build-time prerender.
// `hydrate: false` renders from scratch instead of adopting the prerendered HTML.
export function createApp(history: RouterHistory, hydrate = true) {
  const app = hydrate ? createSSRApp(App) : createClientApp(App)
  const router = makeRouter(history)
  app.use(router)
  return { app, router }
}
