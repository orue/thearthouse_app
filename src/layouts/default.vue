<template>
  <div>
    <TheTopHeader />
    <TheMenubar />
    <nuxt />
    <TheFooter />
  </div>
</template>

<script>
import TheMenubar from '@/components/Navigation/TheMenubar'
import TheTopHeader from '@/components/Navigation/TheTopHeader'
import TheFooter from '@/components/Navigation/TheFooter'
export default {
  components: {
    TheMenubar,
    TheTopHeader,
    TheFooter,
  },
}
</script>
