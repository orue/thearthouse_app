<template>
  <b-form-group horizontal :label="title">
    <client-only>
      <date-picker
        v-model="formattedValue"
        value-type="format"
        placeholder="Select Date"
        class="from-control"
        :format="dateFormat"
        @change="onChange"
      />
    </client-only>
  </b-form-group>
</template>

<script>
const moment = require("moment")
export default {
  name: "DatePickerControl",
  props: {
    value: { type: String, required: true },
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
  },
  data() {
    return { formattedValue: moment(this.value).format(this.dateFormat) }
  },
  methods: {
    onChange() {
      this.$emit("input", this.formattedValue)
    },
  },
}
</script>

<style lang="scss" scoped></style>
