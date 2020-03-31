<template>
  <section class="main-view">
    <div class="container-scroller">
      <CmsHeader />
      <div class="container-fluid page-body-wrapper">
        <CmsSidebar />
        <div class="main-panel">
          <div class="content-wrapper">
            <nuxt />
          </div>
          <!-- content wrapper ends -->
          <CmsFooter />
        </div>
        <!-- main panel ends -->
      </div>
      <!-- page-body-wrapper ends -->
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
