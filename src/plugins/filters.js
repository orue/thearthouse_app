import Vue from "vue"
import moment from "moment"

Vue.filter("formatDate", (date) => {
  if (date) return moment(date, "YYYY-MM-DD HH:mm:ss").format("LL")
  else return ""
})

Vue.filter("formatYear", (date) => {
  if (date) return moment(date, "YYYY-MM-DD HH:mm:ss").format("YYYY")
  else return ""
})
