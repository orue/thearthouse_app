<template>
  <div>
    <b-form-group horizontal :label="title">
      <b-form-select v-model="selectedOption" :options="options" @input="onInput" />
    </b-form-group>
  </div>
</template>

<script>
export default {
  name: "DropDown",
  props: {
    value: {
      type: String,
      required: false,
      default() {
        return null
      },
    },
    options: {
      type: Array,
      required: true,
    },
    title: {
      type: String,
      default: "",
    },
  },

  data() {
    return {
      // bound to select tag with v-model
      selectedOption: null,
    }
  },

  watch: {
    value: function (newValue) {
      this.selectedOption = newValue
    },
  },
  created() {
    this.selectedOption = this.value
  },
  methods: {
    onInput(newValue) {
      this.$emit("input", newValue)
    },
  },
}
</script>
