<template>
  <section class="main-view">
    <div class="container-scroller">
      <CmsSidebar />
      <CmsHeader />
      <nuxt />
      <CmsFooter />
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
