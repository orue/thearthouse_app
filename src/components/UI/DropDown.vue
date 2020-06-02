<template>
  <section class="DropDown">
    {{ formattedTitle }}
    <b-form-select v-model="selectedOption" @input="onInput">
      <option v-for="option in OptionObjects" :key="option.value" :value="option.value">
        {{ option.name }}
      </option>
    </b-form-select>
    <br />
    <br />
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
  watch: {
    value: function (newValue) {
      this.selectedOption = newValue
    },
  },
  mounted() {
    if (this.value) {
      if (this.value.name) {
        this.selectedOption = this.OptionObjects.find((option) => {
          return option.name === this.value.name
        })
      } else {
        this.selectedOption = this.OptionObjects.find((option) => {
          return option.name === this.value
        })
      }
    }
  },
  methods: {
    onInput(newValue) {
      this.$emit("input", newValue)
    },
  },
}
</script>
