import Vue from "vue"
import moment from "moment"
import moments from "@/mixins/moments"
const dateTimeFormat = moments.data().dateTimeFormat

Vue.filter("formatDate", (date) => {
  if (date) return moment(date, dateTimeFormat).format("LL")
  else return ""
})

Vue.filter("formatDateTime", (date) => {
  if (date) return moment(date, dateTimeFormat).format(dateTimeFormat)
  else return ""
})

Vue.filter("formatYear", (date) => {
  if (date) return moment(date, dateTimeFormat).format("YYYY")
  else return ""
})

Vue.filter("zeroPad", (num) => {
  if (num === undefined) return ""
  else return num.toString().padStart(2, "0")
})
