<template>
  <div class="col-md-12 order-md-1">
    <h4 v-show="title" :class="titleClass">{{ title }}</h4>
    <form class="needs-validation" novalidate="" @submit.prevent="cancelCheckout">
      <div class="row">
        <div class="col-md-12 mb-3">
          <label for="country">Country</label>
          <select
            :id="`country${title}`"
            v-model="form.selectedCountry"
            :disabled="disabled"
            class="custom-select d-block w-100"
            required=""
            @input="emitCountryInput"
            @blur="$v.form.selectedCountry.$touch()"
          >
            <option value="">Choose...</option>
            <option v-for="country in countries" :key="country.name" :value="country.code"> {{ country.name }}</option>
          </select>
          <div v-if="$v.form.selectedCountry.$error" class="hasError">Please select a valid country.</div>
        </div>
        <div class="col-md-12 mb-3 pt-4">
          <label for="name">Name</label>
          <b-form-input
            :id="`name${title}`"
            v-model="form.name"
            :disabled="disabled"
            type="text"
            class="form-control"
            name="name"
            size="sm"
            autocomplete="name"
            placeholder=""
            value=""
            required=""
            @input="emitInput"
            @blur="$v.form.name.$touch()"
          />
          <div v-if="$v.form.name.$error" class="hasError">Valid name is required.</div>
        </div>
      </div>
      <div class="mb-3">
        <label for="address">Address</label>
        <b-form-input
          :id="`address${title}`"
          v-model="form.address1"
          :disabled="disabled"
          type="text"
          class="form-control"
          name="address"
          size="sm"
          autocomplete="address-line1"
          placeholder="1234 Main St"
          required=""
          @input="emitInput"
          @blur="$v.form.address1.$touch()"
        />
        <div v-if="$v.form.address1.$error" class="hasError">Please enter your shipping address.</div>
      </div>
      <div class="mb-3">
        <label for="address2">Address 2 <span class="text-muted">(Optional)</span></label>
        <b-form-input
          :id="`address2${title}`"
          v-model="form.address2"
          :disabled="disabled"
          autocomplete="address-line2"
          type="text"
          size="sm"
          class="form-control"
          placeholder="Apartment or suite"
          @input="emitInput"
        />
      </div>
      <div class="row">
        <div class="col-md-6 mb-3">
          <label for="City">City</label>
          <b-form-input
            :id="`city${title}`"
            v-model="form.city"
            autocomplete="address-level2"
            name="city"
            :disabled="disabled"
            size="sm"
            type="text"
            class="form-control"
            placeholder=""
            required=""
            @input="emitInput"
            @blur="$v.form.city.$touch()"
          />
          <div v-if="$v.form.stateProvinceRegion.$error" class="hasError">This is a required field.</div>
        </div>
        <div class="col-md-3 mb-3">
          <label for="state">State/Province</label>
          <b-form-input
            :id="`state${title}`"
            v-model="form.stateProvinceRegion"
            name="state"
            autocomplete="address-level1"
            :disabled="disabled"
            size="sm"
            type="text"
            class="form-control"
            placeholder=""
            required=""
            @input="emitInput"
            @blur="$v.form.stateProvinceRegion.$touch()"
          />
          <div v-if="$v.form.stateProvinceRegion.$error" class="hasError">This is a required field.</div>
        </div>
        <div class="col-md-3 mb-3">
          <label for="zip">Postal code</label>
          <b-form-input
            :id="`zip${title}`"
            v-model="form.postalCode"
            name="zip"
            autocomplete="postal-code"
            size="sm"
            :disabled="disabled"
            type="text"
            class="form-control"
            placeholder=""
            required=""
            @input="emitInput"
            @blur="$v.form.postalCode.$touch()"
          />
          <div v-if="$v.form.postalCode.$error">
            <span v-if="!$v.form.postalCode.required" class="hasError">This is a required field.</span>
            <span v-if="!$v.form.postalCode.integer" class="hasError">Must be a valid postal code</span>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>

<script>
const countryData = require("@/assets/countries.json")
import { required, integer } from "vuelidate/lib/validators"

export default {
  name: "Address",
  props: {
    title: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
    initialValue: {
      type: Object,
      required: false,
      default() {
        return {}
      },
    },
    value: {
      type: Object,
      required: false,
      default() {
        return {}
      },
    },
    disabled: {
      type: Boolean,
      required: false,
      default() {
        return false
      },
    },
    textPrimaryTitle: {
      type: Boolean,
      required: false,
      default() {
        return true
      },
    },
  },
  data() {
    return {
      form: {
        name: this.value.name || "",
        address1: this.value.address1 || "",
        address2: this.value.address2 || "",
        city: this.value.city || "",
        selectedCountry: this.value.selectedCountry || "",
        stateProvinceRegion: this.value.stateProvinceRegion || "",
        postalCode: this.value.postalCode || "",
      },
      countries: countryData,
    }
  },
  computed: {
    titleClass() {
      return this.textPrimaryTitle ? "mb-3 text-primary" : "mb-3"
    },
    isFormValid() {
      return !this.$v.$invalid
    },
  },
  validations: {
    form: {
      name: { required },
      address1: { required },
      selectedCountry: { required },
      stateProvinceRegion: { required },
      city: { required },
      postalCode: { required },
    },
  },
  watch: {
    isFormValid(newValue) {
      this.$emit("AddressValid", newValue)
    },
    initialValue(newValue) {
      if (this.initialValue) {
        this.form.name = this.form.name || this.initialValue.name
        this.form.address1 = this.form.address1 || this.initialValue.address1
        this.form.address2 = this.form.address2 || this.initialValue.address2
        this.form.city = this.form.city || this.initialValue.city
        this.form.selectedCountry = this.form.selectedCountry || this.initialValue.selectedCountry
        this.form.stateProvinceRegion = this.form.stateProvinceRegion || this.initialValue.stateProvinceRegion
        this.form.postalCode = this.form.postalCode || this.initialValue.postalCode
      }
    },
  },
  mounted() {
    if (this.initialValue.name) this.form.name = this.initialValue.name
    if (this.initialValue.address1) this.form.address1 = this.initialValue.address1
    if (this.initialValue.address2) this.form.address2 = this.initialValue.address2
    if (this.initialValue.city) this.form.city = this.initialValue.city
    if (this.initialValue.selectedCountry) this.form.selectedCountry = this.initialValue.selectedCountry
    if (this.initialValue.stateProvinceRegion) this.form.stateProvinceRegion = this.initialValue.stateProvinceRegion
    if (this.initialValue.postalCode) this.form.postalCode = this.initialValue.postalCode
    this.$emit("AddressValid", this.isFormValid)
  },
  formValidation() {
    return this.$v
  },
  methods: {
    emitCountryInput(event) {
      const newCountry = event.target.value
      if (newCountry != this.value.selectedCountry) {
        this.$emit("countryChanged", newCountry)
        this.$emit("input", { ...this.form, selectedCountry: newCountry, isFormValid: this.isFormValid })
      }
    },
    emitInput() {
      this.$emit("input", { ...this.form, isFormValid: this.isFormValid })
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
