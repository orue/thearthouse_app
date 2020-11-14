<template>
  <div class="col-md-12 order-md-1">
    <h4 class="mb-3">{{ title }}</h4>
    <form class="needs-validation" novalidate="" @submit.prevent="cancelCheckout">
      <div class="row">
        <div class="col-md-6 mb-3">
          <label for="firstName">First name</label>
          <input
            v-model="info.firstName"
            :disabled="disabled"
            type="text"
            class="form-control"
            placeholder=""
            value=""
            required=""
            @input="emitInput"
          />
          <div class="invalid-feedback">Valid first name is required.</div>
        </div>
        <div class="col-md-6 mb-3">
          <label for="lastName">Last name</label>
          <input
            v-model="info.lastName"
            :disabled="disabled"
            type="text"
            class="form-control"
            placeholder=""
            value=""
            required=""
            @input="emitInput"
          />
          <div class="invalid-feedback">Valid last name is required.</div>
        </div>
      </div>
      <div class="mb-3">
        <label for="address">Address</label>
        <input
          v-model="info.address1"
          :disabled="disabled"
          type="text"
          class="form-control"
          placeholder="1234 Main St"
          required=""
          @input="emitInput"
        />
        <div class="invalid-feedback">Please enter your shipping address.</div>
      </div>
      <div class="mb-3">
        <label for="address2">Address 2 <span class="text-muted">(Optional)</span></label>
        <input
          v-model="info.address2"
          :disabled="disabled"
          type="text"
          class="form-control"
          placeholder="Apartment or suite"
          @input="emitInput"
        />
      </div>
      <div class="row">
        <div class="col-md-5 mb-3">
          <label for="country">Country</label>
          <select
            v-model="info.selectedCountry"
            :disabled="disabled"
            class="custom-select d-block w-100"
            required=""
            @input="emitInput"
          >
            <option value="">Choose...</option>
            <option v-for="country in countries" :key="country.name"> {{ country.name }}</option>
          </select>
          <div class="invalid-feedback">Please select a valid country.</div>
        </div>
        <div class="col-md-4 mb-3">
          <label for="state">State, province, or region</label>
          <input
            v-model="info.stateProvinceRegion"
            :disabled="disabled"
            type="text"
            class="form-control"
            placeholder=""
            required=""
            @input="emitInput"
          />
          <div class="invalid-feedback">Please provide a valid state.</div>
        </div>
        <div class="col-md-3 mb-3">
          <label for="zip">Postal code</label>
          <input
            v-model="info.postalCode"
            :disabled="disabled"
            type="text"
            class="form-control"
            placeholder=""
            required=""
            @input="emitInput"
          />
          <div class="invalid-feedback">Zip code required.</div>
        </div>
      </div>
    </form>
  </div>
</template>

<script>
const countryData = require("@/assets/countries.json")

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
      info: {
        firstName: this.value.firstName || "",
        lastName: this.value.lastName || "",
        email: this.value.email || "",
        address1: this.value.address1 || "",
        address2: this.value.address2 || "",
        selectedCountry: this.value.selectedCountry || "",
        stateProvinceRegion: this.value.stateProvinceRegion || "",
        postalCode: this.value.postalCode || "",
      },
      countries: countryData,
    }
  },
  // watch: {
  //   info(newValue) {
  //     console.log({ info: this.info })
  //     this.$emit("input", this.info)
  //   },
  // },
  methods: {
    emitInput() {
      this.$emit("input", this.info)
    },
  },
}
</script>

<style lang="scss" scoped></style>
