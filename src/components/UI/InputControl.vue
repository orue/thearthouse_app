<template>
  <div class="input-control">
    <b-form-group><slot /></b-form-group>
    <b-form-input v-if="controlType === 'input'" size="sm" v-bind="$attrs" :value="value" @input="$emit('input', $event)" />
    <br />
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
