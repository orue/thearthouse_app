<template>
  <b-modal
    id="modal-prevent-closing"
    ref="modal"
    title="Change Email"
    @show="resetModal"
    @hidden="resetModal"
    @ok="handleOk"
  >
    <form ref="form" @submit.stop.prevent="handleSubmit">
      <b-form-group :state="isValid" label="Email" label-for="email-input" invalid-feedback="Email is required">
        <b-form-input id="email-input" v-model="email" :state="isValid" required />
      </b-form-group>
    </form>
  </b-modal>
</template>

<script>
export default {
  data() {
    return {
      email: "",
      isValid: null,
    }
  },
  methods: {
    checkFormValidity() {
      const valid = this.$refs.form.checkValidity()
      this.isValid = valid
      return valid
    },
    resetModal() {
      this.email = ""
      this.isValid = null
    },
    handleOk(bvModalEvt) {
      // Prevent modal from closing
      bvModalEvt.preventDefault()
      // Trigger submit handler
      this.handleSubmit()
    },
    handleSubmit() {
      // Exit when the form isn't valid
      if (!this.checkFormValidity()) {
        return
      }
      this.$emit("updateEmail", this.email)
      this.$nextTick(() => {
        this.$bvModal.hide("modal-prevent-closing")
      })
    },
  },
}
</script>
<style lang="scss" scoped></style>
