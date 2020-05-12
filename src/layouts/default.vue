<template>
  <div>
    <TheTopHeader />
    <TheMenubar />
    <nuxt />
    <TheBackToTop />
    <TheFooter />
  </div>
</template>

<script>
import TheTopHeader from "@/components/Navigation/TheTopHeader"
import TheMenubar from "@/components/Navigation/TheMenubar"
import TheFooter from "@/components/Navigation/TheFooter"
import TheBackToTop from "@/components/Navigation/TheBackToTop"

export default {
  components: {
    TheTopHeader,
    TheMenubar,
    TheFooter,
    TheBackToTop,
  },
}
</script>
