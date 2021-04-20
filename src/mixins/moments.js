import moment from "moment"

const _dateFormat = "MM-DD-YYYY"
const _dateTimeFormat = "YYYY-MM-DD hh:mm a"

export default {
  data() {
    return {
      dateFormat: _dateFormat,
      dateTimeFormat: _dateTimeFormat,
    }
  },
  ToString(date, dateFormat = _dateFormat) {
    return date === undefined ? undefined : moment(date).format(dateFormat)
  },
  ToDateTimeString(date, dateTimeFormat = _dateTimeFormat) {
    return moment(date).format(dateTimeFormat)
  },
  ToDateMoment(date, dateFormat = _dateFormat) {
    return moment(date, dateFormat)
  },
  ToDateTimeMoment(date, dateTimeFormat = _dateTimeFormat) {
    return moment(date, dateTimeFormat)
  },
  LocalToUTCTime(localTime, dateTimeFormat = _dateTimeFormat) {
    const utcTime = moment(localTime, dateTimeFormat).utc().toISOString()
    return utcTime
  },
  UTCTime() {
    return moment.utc(moment.now()).toISOString()
  },
  TimeStamp(date) {
    return moment(date).format("YYYYMMDDHHmmSS")
  },
  formatDate(date, dateTimeFormat = _dateTimeFormat) {
    return moment(date, dateTimeFormat).format("ll")
  },
  zeroPad(num) {
    if (num === undefined) return ""
    else return num.toString().padStart(2, "0")
  },
}
