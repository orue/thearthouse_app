<template>
  <b-form-group horizontal :label="title">
    <client-only>
      <date-picker
        v-model="newValue"
        value-type="format"
        format="YYYY"
        placeholder="Select Year"
        type="year"
        @change="onChange"
        @keydown.enter.prevent="() => {}"
      />
    </client-only>
  </b-form-group>
</template>

<script>
export default {
  name: "YearPickerControl",
  props: {
    value: {
      type: String,
      required: false,
      default() {
        return "2000"
      },
    },
    title: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
  },
  data() {
    return {
      newValue: this.value,
    }
  },
  methods: {
    onChange() {
      this.$emit("input", this.newValue)
    },
  },
}
</script>

<style lang="scss" scoped></style>
