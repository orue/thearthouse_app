import moments from "@/mixins/moments"
import moment from "moment"
import Vue from "vue"
const dateTimeFormat = moments.data().dateTimeFormat

Vue.filter("formatDate", (date) => {
  if (date === "Invalid date") return ""
  else if (date) return moment(date).format("LL")
  else return ""
})

Vue.filter("formatDateTime", (date) => {
  if (date === "Invalid date") return ""
  else if (date) return moment(date).format(dateTimeFormat)
  else return ""
})

Vue.filter("formatYear", (date) => {
  if (date) return moment(date).format("YYYY")
  else return ""
})

Vue.filter("zeroPad", (num) => {
  return moments.zeroPad(num)
})

Vue.filter("formatCurrency", (num) => {
  if (num) return `$${Number(num).toFixed(2)}`
  else return ""
})

Vue.filter("formatNumber", (num) => {
  if (num) {
    const formatted = Number(num).toFixed(2)
    if (!isNaN(formatted)) return formatted
  }
  return ""
})
