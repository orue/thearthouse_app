<template>
  <div>
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li>
            <nuxt-link to="/">
              Home
            </nuxt-link>
          </li>
          <li>Cookie Policy</li>
        </ul>
      </div>
    </div>
    <section class="contact-area ptb-60">
      <div class="container">
        <div class="section-title">
          <h2><span class="dot" /> Privacy Policy</h2>
        </div>
        <div class="row">
          <div class="col-md-12">
            <div class="contact-info">
              <CKViewer :html-content="privacyPolicy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapGetters } from "vuex"
import CKViewer from "@/components/UI/CKEditor/CKViewer.vue"

export default {
  name: "PrivacyPolicy",
  components: { CKViewer },
  computed: {
    ...mapGetters("resources", ["privacyPolicy"]),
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
