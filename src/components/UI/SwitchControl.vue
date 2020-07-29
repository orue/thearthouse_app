<template>
  <div>
    <b-form-group horizontal :label="title">
      <b-form-checkbox :checked="value" switch @change="$emit('input', $event)" />
    </b-form-group>
  </div>
</template>
<script>
export default {
  name: "SwitchControl",
  props: {
    value: {
      type: Boolean,
      required: false,
      default() {
        return true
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
}
</script>
