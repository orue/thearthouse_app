<template>
  <div>
    <BreadCrumbs :items="[{ text: 'Cookie Policy', url: '' }]" />
    <section class="contact-area ptb-60">
      <div class="container">
        <div class="section-title">
          <h2><span class="dot" /> Cookie Policy</h2>
        </div>

        <div class="row">
          <div class="col-md-12">
            <div class="contact-info">
              <CKViewer :html-content="cookiePolicy" />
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
import CKViewer from "@/components/UI/CKEditor/CKViewer"

export default {
  name: "CookiePolicy",
  components: { CKViewer, BreadCrumbs },
  computed: {
    ...mapGetters("resources", ["cookiePolicy"]),
  },
  head() {
    return {
      title: "Cookie Policy - The Art House Gallery",
    }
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
