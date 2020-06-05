<template>
  <section class="CheckBoxList">
    {{ title }}
    <b-form-checkbox
      v-for="(option, index) in options"
      :key="index"
      v-model="selectedOptions"
      :value="option"
      inline
      @input="onInput"
    >
      {{ option }}
    </b-form-checkbox>
  </section>
</template>

<script>
export default {
  name: "CheckBoxList",
  props: {
    options: {
      type: Array,
      required: true,
    },
    initialValues: {
      type: Array,
      default: () => {
        return []
      },
    },
    title: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      // bound to the checkbox list with v-model
      selectedOptions: [],
    }
  },
  watch: {
    value: function (newValue) {
      this.selectedOptions = newValue
    },
  },
  created() {
    // set initial values from props passed in from the parent
    console.log(this.initialValues)
    this.selectedOptions = this.initialValues
  },
  methods: {
    onInput: function (newValue) {
      // send an event back to the parent
      this.$emit("input", newValue)
    },
  },
}
</script>
