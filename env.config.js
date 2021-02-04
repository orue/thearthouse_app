// note: this file is just to format the dotenv into (only slightly) more complex objects
const env = require("dotenv").config()

module.exports = {
  env: env.parsed.ENV,
  firebaseConfig: {
    apiKey: env.parsed.apiKey,
    authDomain: env.parsed.authDomain,
    databaseURL: env.parsed.databaseURL,
    projectId: env.parsed.projectId,
    storageBucket: env.parsed.storageBucket,
    messagingSenderId: env.parsed.messagingSenderId,
    appId: env.parsed.appId,
    measurementId: env.parsed.measurementId,
  },
  apiBaseUrl: env.parsed.apiBaseUrl,
  fileBaseUrl: env.parsed.cloudStorageBaseUrl + env.parsed.storageBucket,
  rootUrl: env.parsed.rootUrl,
  stripeConfig: {
    secretKey: env.parsed.STRIPE_SECRET_KEY,
    publicKey: env.parsed.STRIPE_PUBLIC_KEY,
  },
  vueDevTools: env.parsed.VUE_DEVTOOLS === "TRUE",
}
