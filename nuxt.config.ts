// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules    : ['@pinia/nuxt'],
  ssr        : false,
  typescript : {
    typeCheck: true,
  },
  telemetry : false,
  vite      : {
    clearScreen : false,
    envPrefix   : ['VITE_', 'TAURI_'],
    server      : {
      strictPort: true,
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "@/presentation/assets/style/main.scss" as *;
          `,
        },
      },
    },
  },
  // @ts-ignore
  eslint: {
    lintOnStart : false,
    fix         : true,
  },
  // @ts-ignore
  stylelint: {
    lintOnStart : false,
    fix         : true,
  },
  ignore : ['**/src-tauri/**'],
  srcDir : 'src/',
  dir    : {
    pages   : 'presentation/views',
    layouts : 'presentation/layouts',
    assets  : 'presentation/assets',
  },
  components: [
    { path: '~/presentation/components', pathPrefix: false },
  ],
  imports: {
    dirs: [
      'presentation/composables',
      'presentation/viewmodels',
    ],
  },
  build: {
    transpile: ['tsyringe', 'reflect-metadata'],
  },
  compatibilityDate : '2025-05-15',
  devtools          : { enabled: true },
});
