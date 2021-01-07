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
          <li>About</li>
        </ul>
      </div>
    </div>
    <section class="contact-area ptb-60">
      <div class="container">
        <div class="section-title">
          <h2><span class="dot" /> About Us</h2>
        </div>

        <div class="row">
          <div class="col-md-12">
            <div class="contact-info">
              <CKViewer :html-content="about" class="px-5 mx-5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import CKViewer from "@/components/UI/CKEditor/CKViewer"
import { mapGetters } from "vuex"

export default {
  name: "About",
  components: { CKViewer },
  data() {
    return {
      seoKeywords:
        this.$store.getters["resources/seoKeywords"].find((kw) => {
          return kw.hid === "about"
        }) || {},
    }
  },
  computed: {
    ...mapGetters("resources", ["about"]),
  },
  head() {
    return {
      title: "About Us - The Art House Gallery",
      meta: [this.seoKeywords],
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
