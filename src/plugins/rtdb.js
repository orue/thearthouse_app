import { rtdbPlugin } from "vuefire"

import Vue from "vue"
import firebase from "firebase/app"
import "firebase/database"

Vue.use(rtdbPlugin)

const config = process.env.firebaseConfig
if (!firebase.apps.length) {
  firebase.initializeApp(config)
  firebase.database()
} else {
  firebase.app()
}

const rtdb = firebase.database()
export default rtdb
