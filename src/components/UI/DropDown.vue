<template>
  <section class="DropDown">
    {{ formattedTitle }}
    <select v-model="selectedOption" @change="updateSelection">
      <option v-for="option in options" :key="option" :value="option">
        {{ option }}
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
