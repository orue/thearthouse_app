<template>
  <div class="form-group col-md-12 order-md-1">
    <h4 v-show="title" class="mb-3 text-primary">{{ title }}</h4>

    <b-form-input
      id="email"
      v-model="email"
      type="text"
      class="form-control"
      placeholder="Enter your email"
      autocomplete="email"
      name="name"
      size="sm"
      @blur="$v.email.$touch()"
      @change="emailChanged"
    />
    <div v-if="$v.email.$error">
      <span v-if="!$v.email.required" class="hasError">Email is required</span>
      <span v-if="!$v.email.emailValidator" class="hasError">Email address is not valid</span>
    </div>
  </div>
</template>
<script>
import { required, email } from "vuelidate/lib/validators"

export default {
  props: {
    value: {
      type: String,
      required: true,
      default() {
        return ""
      },
    },
    title: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
  },
  data() {
    return {
      email: null,
    }
  },
  validations: {
    email: { required, emailValidator: email },
  },
  computed: {
    isValid() {
      return !this.$v.$invalid
    },
  },
  watch: {
    value(newVal) {
      this.email = this.value
    },
  },
  mounted() {
    this.email = this.value
  },
  methods: {
    emailChanged() {
      if (this.isValid) {
        this.$emit("input", this.email)
      } else {
        this.$emit("invalidInput", this.email)
      }
    },
  },
}
</script>
<style lang="scss" scoped>
.hasError {
  display: block;
  width: 100%;
  margin-top: 0.25rem;
  font-size: 80%;
  color: #dc3545;
}
</style>
