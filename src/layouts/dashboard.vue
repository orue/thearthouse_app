<template>
  <section class="main-view">
    <div class="container-scroller">
      <CmsHeader />
      <div class="container-fluid page-body-wrapper">
        <CmsSidebar />
        <div class="main-panel">
          <div class="content-wrapper">
            <nuxt-child />
          </div>
          <CmsFooter />
        </div>
        <!-- main panel ends -->
      </div>
    </div>
  </section>
</template>

<script>
import CmsHeader from '~/components/Layout/CmsHeader'
import CmsSidebar from '~/components/Layout/CmsSidebar'
import CmsFooter from '~/components/Layout/CmsFooter'

export default {
  components: {
    CmsHeader,
    CmsSidebar,
    CmsFooter
  }
}
</script>
<style lang="scss">
@import '../../node_modules/@mdi/font/css/materialdesignicons.min.css';
@import '../../node_modules/font-awesome/css/font-awesome.min.css';
@import '../../node_modules/simple-line-icons/css/simple-line-icons.css';
@import '../../node_modules/ti-icons/css/themify-icons.css';
@import '../../node_modules/sweetalert2/dist/sweetalert2.min.css';
@import '../../node_modules/vue-snotify/styles/material.scss';
@import '../assets/scss/style.scss';
</style>
