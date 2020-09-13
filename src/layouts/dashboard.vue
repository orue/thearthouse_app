<template>
  <section class="main-view">
    <div class="container-scroller">
      <TheCmsHeader />
      <div class="container-fluid page-body-wrapper">
        <TheCmsSidebar />
        <div class="main-panel">
          <div class="content-wrapper">
            <nuxt-child />
          </div>
          <TheCmsFooter />
        </div>
        <!-- main panel ends -->
      </div>
    </div>
    <client-only>
      <vue-snotify />
    </client-only>
  </section>
</template>

<script>
import TheCmsHeader from "@/components/Navigation/TheCmsHeader"
import TheCmsSidebar from "@/components/Navigation/TheCmsSidebar"
import TheCmsFooter from "@/components/Navigation/TheCmsFooter"

export default {
  components: {
    TheCmsHeader,
    TheCmsSidebar,
    TheCmsFooter,
  },
}
</script>
<style lang="scss">
@import "../../node_modules/@mdi/font/css/materialdesignicons.min.css";
@import "../../node_modules/font-awesome/css/font-awesome.min.css";
@import "../../node_modules/simple-line-icons/css/simple-line-icons.css";
@import "../../node_modules/ti-icons/css/themify-icons.css";
@import "../../node_modules/sweetalert2/dist/sweetalert2.min.css";
@import "../../node_modules/vue-snotify/styles/material.scss";
@import "../assets/scss/cms.scss";
</style>
