<template>
  <div class="col-md-12 order-md-1">
    <h4 class="mb-3">Shipping</h4>
    <form class="needs-validation" novalidate="" @submit.prevent="cancelCheckout">
      <div class="row">
        <div class="col-md-6 mb-3">
          <label for="firstName">First name</label>
          <input v-model="firstName" type="text" class="form-control" placeholder="" value="" required="" />
          <div class="invalid-feedback">Valid first name is required.</div>
        </div>
        <div class="col-md-6 mb-3">
          <label for="lastName">Last name</label>
          <input v-model="lastName" type="text" class="form-control" placeholder="" value="" required="" />
          <div class="invalid-feedback">Valid last name is required.</div>
        </div>
      </div>
      <div class="mb-3">
        <label for="email">Email</label>
        <input v-model="email" type="email" class="form-control" placeholder="you@example.com" />
        <div class="invalid-feedback">Please enter a valid email address for shipping updates.</div>
      </div>
      <div class="mb-3">
        <label for="address">Address</label>
        <input v-model="address1" type="text" class="form-control" placeholder="1234 Main St" required="" />
        <div class="invalid-feedback">Please enter your shipping address.</div>
      </div>
      <div class="mb-3">
        <label for="address2">Address 2 <span class="text-muted">(Optional)</span></label>
        <input v-model="address2" type="text" class="form-control" placeholder="Apartment or suite" />
      </div>
      <div class="row">
        <div class="col-md-5 mb-3">
          <label for="country">Country</label>
          <select v-model="selectedCountry" class="custom-select d-block w-100" required="">
            <option value="">Choose...</option>
            <option v-for="country in countries" :key="country.name"> {{ country.name }}</option>
          </select>
          <div class="invalid-feedback">Please select a valid country.</div>
        </div>
        <div class="col-md-4 mb-3">
          <label for="state">State, province, or region</label>
          <input v-model="stateProvinceRegion" type="text" class="form-control" placeholder="" required="" />
          <div class="invalid-feedback">Please provide a valid state.</div>
        </div>
        <div class="col-md-3 mb-3">
          <label for="zip">Postal code</label>
          <input v-model="postalCode" type="text" class="form-control" placeholder="" required="" />
          <div class="invalid-feedback">Zip code required.</div>
        </div>
      </div>
    </form>
  </div>
</template>

<script>
export default {
  name: "Address",
  props: {
    initialInfo: {
      type: Object,
      required: false,
      default() {
        return {}
      },
    },
  },
  data() {
    return {
      firstName: this.initialInfo.firstName || "",
      lastName: this.initialInfo.lastName || "",
      email: this.initialInfo.email || "",
      address1: this.initialInfo.address1 || "",
      address2: this.initialInfo.address2 || "",
      selectedCountry: this.initialInfo.selectedCountry || "",
      stateProvinceRegion: this.initialInfo.stateProvinceRegion || "",
      postalCode: this.initialInfo.postalCode || "",
    }
  },
}
</script>

<style lang="scss" scoped></style>
