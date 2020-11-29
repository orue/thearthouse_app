<template>
  <div class="form-group col-md-12 order-md-1">
    <input
      id="phone"
      v-model="phone"
      type="text"
      class="form-control"
      placeholder="Enter your phone number"
      autocomplete="phone"
      name="name"
      @blur="$v.phone.$touch()"
      @change="phoneChanged"
    />
    <div v-if="$v.phone.$error">
      <span v-if="!$v.phone.required" class="hasError">phone number is required</span>
      <!-- <span v-if="!$v.phone.phoneValidator" class="hasError">phone number is not valid</span> -->
    </div>
  </div>
</template>
<script>
import { required, phone } from "vuelidate/lib/validators"

export default {
  props: {
    value: { type: String, required: true },
  },
  data() {
    return {
      phone: null,
    }
  },
  validations: {
    phone: { required },
  },
  computed: {
    isValid() {
      return !this.$v.$invalid
    },
  },
  watch: {
    value(newVal) {
      this.phone = this.value
    },
  },
  mounted() {
    this.phone = this.value
  },
  methods: {
    phoneChanged() {
      if (this.isValid) {
        this.$emit("input", this.phone)
      } else {
        this.$emit("invalidInput", this.phone)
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
