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
  },
  data() {
    return { formattedValue: this.value }
  },
  methods: {
    onChange() {
      this.$emit("input", this.formattedValue)
    },
  },
}
</script>

<style lang="scss" scoped></style>
