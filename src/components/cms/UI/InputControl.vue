<template>
  <div>
    <label><slot /></label>
    <b-form-input size="sm" type="input" v-bind="$attrs" :value="value" />
  </div>
</template>

<script>
export default {
  name: "InputControl",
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
