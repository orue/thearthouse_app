import Vue from "vue"
import Snotify, { SnotifyPosition } from "vue-snotify"

const options = {
  toast: {
    position: SnotifyPosition.rightTop,
    timeout: 2000,
    showProgress: false,
    closeOnClick: false,
    pauseOnHover: true,
  },
}

Vue.use(Snotify, options)
