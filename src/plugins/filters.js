import Vue from "vue"
import moment from "moment"

Vue.filter("formatDate", (date) => {
  return moment(date, "YYYY-MM-DD HH:mm:ss").format("LL")
})

Vue.filter("formatYear", (date) => {
  return moment(date, "YYYY-MM-DD HH:mm:ss").format("MM-YYYY")
})
