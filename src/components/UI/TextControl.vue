<template>
  <div>
    <b-form-group horizontal :label="title">
      <b-input-group :prepend="prepend">
        <b-form-textarea :value="value" rows="2" @input="$emit('input', $event)" />
      </b-input-group>
    </b-form-group>
  </div>
</template>
<script>
export default {
  name: "TextControl",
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
    prepend: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
  },
}
</script>
