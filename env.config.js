// note: this file is just to format the dotenv into more complex objects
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
    publicKey: "pk_test_5cMEttl5Rg7nBLmjcQyJz0TG00LbcdtYn6",
    secretKey: "sk_test_fAcga3noQvgicwZqMDkXOdV600aNy8Xdol",
  },
}
