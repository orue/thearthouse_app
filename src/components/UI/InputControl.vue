<template>
  <div>
    <b-form-group horizontal :label="title">
      <b-form-input :value="value" @keydown.enter.prevent="() => {}" @input="$emit('input', $event)" />
    </b-form-group>
  </div>
</template>
<script>
export default {
  name: "InputControl",
  props: {
    value: {
      type: String,
      default: "",
    },
    title: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
  },
}
</script>
