<template>
  <div>
    <b-form-group horizontal :label="title">
      <b-input-group :prepend="prepend">
        <b-form-input
          :value="value"
          :placeholder="placeholder"
          :disabled="disabled"
          @keydown.enter.prevent="() => {}"
          @input="$emit('input', $event)"
        />
      </b-input-group>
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
    placeholder: {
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
    disabled: {
      type: Boolean,
      required: false,
      default() {
        return false
      },
    },
  },
}
</script>
