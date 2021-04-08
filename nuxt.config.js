const env = require("./env.config")

module.exports = {
  srcDir: "src/",
  buildDir: "functions/.nuxt",
  telemetry: false,
  publicRuntimeConfig: {},
  vue: {
    config: {
      productionTip: true,
      devtools: env.vueDevTools,
    },
  },
  env: {
    fileBaseUrl: env.fileBaseUrl,
    firebaseConfig: env.firebaseConfig,
    rootUrl: env.rootUrl,
    stripeConfig: env.stripeConfig,
  },
  head: {
    title: "The Art House Gallery",
    meta: [
      { charset: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        hid: "description",
        name: "description",
        content: process.env.npm_package_description || "",
      },
    ],
    link: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Roboto:wght@300;500;900&display=swap",
      },
      {
        rel: "stylesheet",
        href:
          "https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=NTR&family=Quattrocento+Sans&display=swap",
      },
      { rel: "stylesheet", href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.11.2/css/all.min.css" },
      {
        rel: "stylesheet",
        href: "https://cdnjs.cloudflare.com/ajax/libs/MaterialDesign-Webfont/4.4.95/css/materialdesignicons.min.css",
      },
    ],
  },

  /*
   ** Customize the progress-bar color
   */
  loading: { color: "#DF8023", height: "5px" },

  /*
   ** Global CSS
   */
  css: ["./src/assets/scss/style.scss", "./src/assets/scss/responsive.scss"],

  /*
   ** Plugins to load before mounting the App
   */
  plugins: [
    { src: "~/plugins/filters" },
    { src: "~/plugins/axios" },
    { src: "~/plugins/vuelidate.js" },
    { src: "~/plugins/vue-snotify", ssr: false },
    { src: "~/plugins/ckeditor", ssr: false },
    { src: "~/plugins/vuedraggable", ssr: false },
    { src: "~/plugins/vue-advanced-cropper", ssr: false },
    { src: "~/plugins/vue-datepicker", ssr: false },
    { src: "~/plugins/vue-backtotop", ssr: false },
    { src: "~/plugins/paginate.js", ssr: false },
    { src: "~/plugins/vueperslides", ssr: false },
    { src: "~/plugins/vue-cool-lightbox", ssr: false },
    { src: "~/plugins/vue-form-wizard", ssr: false },
    { src: "~/plugins/vue-phone-number-input.js", ssr: false },
    { src: "~/plugins/vue-cookie-law.js", ssr: false },
    { src: "~/plugins/vue-gtag" },
    { src: "~/plugins/moment-timezone-inject" },
  ],
  router: {
    middleware: ["fire-auth"],
  },
  /*
   ** Nuxt.js dev-modules


  /*
   ** Nuxt.js modules
   */
  modules: [
    // Doc: https://bootstrap-vue.js.org
    "bootstrap-vue/nuxt",
    // Doc: https://axios.nuxtjs.org/usage
    "@nuxtjs/axios",
    "@nuxtjs/firebase",
    [
      "nuxt-stripe-module",
      {
        publishableKey: env.stripeConfig.publicKey,
      },
    ],
    // Site Map for better SEO
    "@nuxtjs/sitemap",
    "vue-social-sharing/nuxt",
  ],

  //Nuxt-Fire Module Options
  firebase: {
    config: env.firebaseConfig,
    onFirebaseHosting: false,
    services: {
      auth: {
        initialize: {
          onAuthStateChangedAction: "auth/onAuthStateChanged",
        },
        ssr: true,
      },
      firestore: true,
      realtimeDb: true,
      storage: true,
      // performance: true,
      analytics: true,
    },
    analytics: {
      collectionEnabled: true,
    },
  },

  sitemap: {
    exclude: ["/cms/**", "/admin/**"],
  },
  /*
   ** Axios module configuration
   ** See https://axios.nuxtjs.org/options
   */
  // todo: Change Axios properties to true
  axios: {
    baseURL: env.apiBaseUrl,
  },
  build: {
    extractCSS: { ignoreOrder: true },

    /*
     ** You can extend webpack config here
     */
    extend(config, ctx) {
      // Run ESLint on save
      if (ctx.isdev && ctx.isClient) {
        config.module.rules.push({
          enforce: "pre",
          test: /\.(js|vue)$/,
          loader: "eslint-loader",
          exclude: /(node_modules)/,
        })
      }
    },
  },
}
