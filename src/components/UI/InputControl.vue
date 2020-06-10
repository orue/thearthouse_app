<template>
  <div class="input-control">
    <b-form-group><slot /></b-form-group>
    <b-form-input
      v-if="controlType === 'input'"
      v-bind="$attrs"
      :value="value"
      :formatter="formatter"
      @keydown.enter.prevent="() => {}"
      @input="$emit('input', $event)"
    />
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
  methods: {
    formatter(value) {
      if (this.controlType.toLowerCase() == "date") {
        return value.format("MM-DD-YYYY")
      } else {
        return value
      }
    },
  },
}
</script>
