import Vue from "vue"
import DatePicker from "vue2-datepicker"
import "vue2-datepicker/index.css"

DatePicker.props.format.default = "YYYY-MM-DD hh:mm a"

Vue.component("date-picker", DatePicker)
