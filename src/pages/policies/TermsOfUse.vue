<template>
  <div>
    <BreadCrumbs :items="[{ text: 'Terms of Use', url: '' }]" />
    <section class="contact-area ptb-60">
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
    </section>
  </div>
</template>

<script>
import { mapGetters } from "vuex"

import BreadCrumbs from "@/components/UI/BreadCrumbs"
import CKViewer from "@/components/UI/CKEditor/CKViewer.vue"

export default {
  name: "TermsOfUse",
  components: { CKViewer, BreadCrumbs },
  computed: {
    ...mapGetters("resources", ["termsOfUse"]),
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
