<template>
  <section class="CheckBoxList">
    {{ title }}
    <ul>
      <li v-for="option in options" :key="option">
        <input v-model="selectedOptions" :value="option" type="checkbox" @change="updateSelection" />
        <label>{{ option }}</label>
      </li>
    </ul>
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
  created() {
    // set initial values from props passed in from the parent
    this.selectedOptions = this.initialValues
  },
  methods: {
    updateSelection: function () {
      // send an event back to the parent
      this.$emit("updateSelection", this.selectedOptions)
    },
  },
}
</script>
