<template>
  <div>
    <b-form-group v-if="!inline" horizontal :label="title">
      <b-form-checkbox :checked="value" switch @change="$emit('input', $event)" />
    </b-form-group>
    <b-form-group v-if="inline" horizontal>
      <b-form-checkbox :checked="value" @change="$emit('input', $event)"> {{ title }} </b-form-checkbox>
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
    inline: {
      type: Boolean,
      required: false,
      default: false,
    },
  },
}
</script>
