import moment from "moment"

const dateFormat = "MM-DD-YYYY"
export default {
  data() {
    return {
      dateFormat: dateFormat,
    }
  },
  ToString(date) {
    return moment(date).format(dateFormat)
  },
  ToMoment(date) {
    return moment(date, dateFormat)
  },
}
