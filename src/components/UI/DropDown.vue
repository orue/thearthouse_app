<template>
  <section class="DropDown">
    <b-form-group horizontal :label="title">
      <b-form-select v-model="selectedOption" @input="onInput">
        <option v-for="option in options" :key="option" :value="option">
          {{ option }}
        </option>
      </b-form-select>
    </b-form-group>
  </section>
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
  computed: {
    formattedTitle() {
      if (this.title !== "") {
        return `${this.title}:  `
      } else {
        return ""
      }
    },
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
