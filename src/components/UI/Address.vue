<template>
  <div class="container-fluid">
    <div class="col-md-12 order-md-1">
      <h4 class="mb-3">{{ title }}</h4>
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
              @input="emitInput"
              @blur="$v.form.selectedCountry.$touch()"
            >
              <option value="">Choose...</option>
              <option v-for="country in countries" :key="country.name" :value="country.code"> {{ country.name }}</option>
            </select>
            <div v-if="$v.form.selectedCountry.$error" class="hasError">Please select a valid country.</div>
          </div>
          <div class="col-md-6 mb-3 pt-4">
            <label for="firstName">First name</label>
            <b-form-input
              :id="`firstName${title}`"
              v-model="form.firstName"
              :disabled="disabled"
              type="text"
              class="form-control"
              name="firstName"
              size="sm"
              autocomplete="given-name"
              placeholder=""
              value=""
              required=""
              @input="emitInput"
              @blur="$v.form.firstName.$touch()"
            />
            <div v-if="$v.form.firstName.$error" class="hasError">Valid first name is required.</div>
          </div>
          <div class="col-md-6 mb-3 pt-4">
            <label for="lastName">Last name</label>
            <b-form-input
              :id="`lastName${title}`"
              v-model="form.lastName"
              :disabled="disabled"
              type="text"
              class="form-control"
              name="lasttName"
              size="sm"
              autocomplete="family-name"
              placeholder=""
              value=""
              required=""
              @input="emitInput"
              @blur="$v.form.lastName.$touch()"
            />
            <div v-if="$v.form.lastName.$error" class="hasError">Valid last name is required.</div>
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
        return "Shipping"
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
  },
  data() {
    return {
      form: {
        firstName: this.value.firstName || "",
        lastName: this.value.lastName || "",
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
  validations: {
    form: {
      firstName: { required },
      lastName: { required },
      address1: { required },
      selectedCountry: { required },
      stateProvinceRegion: { required },
      city: { required },
      postalCode: { required, integer },
    },
  },
  isFormValid() {
    return !this.$v.$invalid
  },
  methods: {
    emitInput() {
      this.$emit("input", { ...this.form, isValid: !this.$v.$invalid })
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
