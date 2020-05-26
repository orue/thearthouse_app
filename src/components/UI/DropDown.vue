<template>
  <section class="DropDown">
    {{ formattedTitle }}
    <select v-model="selectedOption" @change="updateSelection">
      <option v-for="option in OptionObjects" :key="option.value" :value="option.value">
        {{ option.name }}
      </option>
    </select>
    <br />
    <br />
  </section>
</template>

<script>
export default {
  name: "DropDown",
  props: {
    options: {
      type: Array,
      required: true,
    },
    initialValue: {
      type: String,
      default: null,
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
  computed: {
    formattedTitle() {
      if (this.title !== "") {
        return `${this.title}:  `
      } else {
        return ""
      }
    },
    OptionObjects() {
      // convert a string array into an object array (allow a string array to be passed in for flexibility)
      let options = []
      this.options.forEach((option) => {
        if (typeof option === "object") {
          options.push({ name: option.name, value: option.value })
        } else {
          options.push({ name: option, value: option })
        }
      })
      return options
    },
  },
  created() {
    // set initial value from parent
    this.selectedOption = this.initialValue
  },
  methods: {
    updateSelection: function () {
      // send an event back to the parent
      this.$emit("updateSelection", this.selectedOption)
    },
  },
}
</script>
