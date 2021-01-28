<template>
  <div>
    <a href="#" class="card-link text-primary" @click="showModal">
      <h4>Click here to agree to the terms of use.</h4>
    </a>

    <b-modal
      id="terms-modal"
      ok-title="I agree"
      size="lg"
      scrollable
      hide-backdrop
      content-class="shadow"
      title="Terms of Use"
      @ok="agreeToTerms"
    >
      <p class="my-4 px-4">
        <CKViewer :html-content="termsOfUse" />
      </p>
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
}
</script>
