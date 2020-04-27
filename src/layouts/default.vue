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
import TheMenubar from "@/components/Navigation/TheMenubar"
import TheTopHeader from "@/components/Navigation/TheTopHeader"
import TheFooter from "@/components/Navigation/TheFooter"
import TheBackToTop from "@/components/Navigation/TheBackToTop"

export default {
  components: {
    TheMenubar,
    TheTopHeader,
    TheFooter,
    TheBackToTop,
  },
}
</script>
