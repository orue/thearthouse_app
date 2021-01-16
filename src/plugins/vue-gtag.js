import Vue from "vue"
import VueGtag from "vue-gtag"

Vue.use(VueGtag, {
  // config: { id: "G-0TY9JMK73" },
  config: { id: process.env.measurementId },
})

// console.log(process.env.measurementId)
