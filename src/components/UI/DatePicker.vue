<template>
  <div class="input-control">
    <label><slot /></label>
    <b-form-datepicker v-bind="$attrs" :value="value" @input="$emit('input', $event)" />
    <br />
  </div>
</template>

<script>
export default {
  name: "DatePicker",
  props: {
    controlType: {
      type: String,
      default: "input",
    },
    value: {
      type: String,
      default: "",
    },
  },
}
</script>
