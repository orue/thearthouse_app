<template>
  <div>
    <a href="#" class="text-primary" @click="showModal">
      <span>Please agree to the terms of use before proceeding</span>
    </a>

    <b-modal
      id="terms-modal"
      button-size="sm"
      size="lg"
      ok-title="I agree"
      hide-backdrop
      class="modal-sm"
      content-class="shadow"
      title="Terms of Use"
      @ok="agreeToTerms"
    >
      <div class="container">
        <div class="section-title">
          <h2><span class="dot" />Terms Of Use</h2>
        </div>
        <div class="row">
          <div class="col-md-12">
            <div class="contact-info">
              <CKViewer :html-content="termsOfUse" />
            </div>
          </div>
        </div>
      </div>
    </b-modal>
  </div>
</template>

<script>
import { mapGetters } from "vuex"

import CKViewer from "@/components/UI/CKEditor/CKViewer.vue"

export default {
  name: "TermsOfUse",
  components: { CKViewer },
  computed: {
    ...mapGetters("resources", ["termsOfUse"]),
  },
  methods: {
    showModal() {
      this.$bvModal.show("terms-modal")
    },
    agreeToTerms() {
      this.$emit("agreeToTerms")
    },
  },
  head() {
    return { title: "Privacy Policy - The Art House Gallery" }
  },
}
</script>
<style lang="scss">
.section-title h2 .dot {
  border: 1px solid #df8023;
}
.section-title h2 .dot::before {
  // background: #222222;
  background: #df8023;
}
</style>
