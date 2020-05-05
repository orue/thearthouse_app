module.exports = {
  mode: "universal",
  srcDir: "src",
  buildDir: "functions/.nuxt",

  /*
   ** Headers of the page
   */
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
    { src: "~/plugins/vue-notifications", ssr: false },
    { src: "~/plugins/vue-carousel", ssr: false },
    { src: "~/plugins/vue-backtotop", ssr: false },
    { src: "~/plugins/vueperslides", ssr: false },
  ],
  router: {
    middleware: "fire-auth",
  },
  /*
   ** Nuxt.js dev-modules
   */ buildModules: [],

  /*
   ** Nuxt.js modules
   */
  modules: [
    // Doc: https://bootstrap-vue.js.org
    "bootstrap-vue/nuxt",
    // Doc: https://axios.nuxtjs.org/usage
    "@nuxtjs/axios",
    "@nuxtjs/proxy",
    "@nuxtjs/firebase",
  ],

  //Nuxt-Fire Module Options
  firebase: {
    config: {
      apiKey: "AIzaSyDQgoBlLgqK9HYw3YlK617DTzHg2JrGLfg",
      authDomain: "thearthouse-webapp.firebaseapp.com",
      databaseURL: "https://thearthouse-webapp.firebaseio.com",
      projectId: "thearthouse-webapp",
      storageBucket: "thearthouse-webapp.appspot.com",
      messagingSenderId: "429054884951",
      appId: "1:429054884951:web:062b42dd54bdd11ff1b712",
      measurementId: "G-0TY9JDMK73",
    },
    onFirebaseHosting: false,
    services: {
      auth: {
        initialize: {
          onAuthStateChangedAction: "auth/onAuthStateChanged",
        },
        ssr: true,
      },
      firestore: true,
      functions: {
        // emulatorPort: 12345
      },
      storage: true,
      realtimeDb: true,
      performance: true,
      analytics: true,
      remoteConfig: {
        settings: {
          fetchTimeoutMillis: 60000,
          minimumFetchIntervalMillis: 43200000,
        },
        defaultConfig: {
          welcome_message: "Welcome",
        },
      },
      messaging: {
        createServiceWorker: true,
      },
    },
  },

  /*
   ** Axios module configuration
   ** See https://axios.nuxtjs.org/options
   */
  // todo: Change Axios properties to true
  axios: {
    baseURL: "https://us-central1-thearthouse-webapp.cloudfunctions.net/api/v1_0",
  },
  build: {
    extractCSS: true,

    /*
     ** You can extend webpack config here
     */
    extend(config, ctx) {
      // Run ESLint on save
      if (ctx.isDev && ctx.isClient) {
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
