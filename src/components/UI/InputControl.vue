<template>
  <div>
    <b-form-group horizontal :label="title">
      <b-form-input
        v-if="controlType === 'input'"
        v-bind="$attrs"
        :value="value"
        :formatter="formatter"
        @keydown.enter.prevent="() => {}"
        @input="$emit('input', $event)"
      />
    </b-form-group>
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
    title: {
      type: String,
      required: false,
      default() {
        return ""
      },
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
