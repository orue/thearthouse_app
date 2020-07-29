<template>
  <b-form-group horizontal :label="title">
    <client-only>
      <date-picker
        v-model="formattedValue"
        value-type="format"
        placeholder="Select Date"
        :format="dateFormat"
        @change="onChange"
        @keydown.enter.prevent="() => {}"
      />
    </client-only>
  </b-form-group>
</template>

<script>
const moment = require("moment")

export default {
  name: "DatePickerControl",
  props: {
    value: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
    title: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
    dateFormat: {
      type: String,
      required: false,
      default() {
        return "MM-DD-YYYY"
      },
    },
    originalDateFormat: {
      type: String,
      required: false,
      default() {
        return "YYYY-MM-DD HH:mm:ss"
      },
    },
  },
  data() {
    return { formattedValue: moment(this.value, this.originalDateFormat).format("MM-DD-YYYY") }
  },
  methods: {
    onChange() {
      this.$emit("input", moment(this.formattedValue, this.dateFormat).format(this.originalDateFormat))
    },
  },
}
</script>

<style lang="scss" scoped></style>
