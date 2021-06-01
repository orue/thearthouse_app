<template>
  <b-form-group horizontal :label="title">
    <client-only>
      <date-picker
        v-model="formattedValue"
        value-type="format"
        placeholder="Select Date"
        type="datetime"
        :format="dateFormat"
        @change="onChange"
        @keydown.enter.prevent="() => {}"
      />
    </client-only>
  </b-form-group>
</template>

<script>
const moments = require("@/mixins/moments").default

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
        return moments.data().dateFormat
      },
    },
    originalDateFormat: {
      type: String,
      required: false,
      default() {
        return moments.data().dateTimeFormat
      },
    },
  },
  data() {
    return { formattedValue: moments.ToDateMoment(this.value, this.originalDateFormat).format(this.dateFormat) }
  },
  methods: {
    onChange() {
      this.$emit("input", moments.ToDateMoment(this.formattedValue, this.dateFormat).format(this.originalDateFormat))
    },
  },
}
</script>

<style lang="scss" scoped></style>
