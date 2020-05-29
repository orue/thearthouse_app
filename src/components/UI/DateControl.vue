<template>
  <div class="input-control">
    <b-form-group><slot /></b-form-group>
    <b-form-input size="sm" v-bind="$attrs" :value="value" @input="$emit('input', $event)" />
    <br />
  </div>
</template>

<script>
import VueDatePicker from "@mathieustan/vue-datepicker"

export default {
  name: "DateControl",
  props: {
    value: {
      type: Date,
      required: false,
      default() {
        return Date.now()
      },
    },
  },
}
</script>
