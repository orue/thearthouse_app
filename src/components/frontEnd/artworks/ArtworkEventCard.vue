<template>
  <div class="product-details-content mx-4 pl-2">
    <ul class="product-info">
      <li>
        <b-img :src="event.thumbUrl" rounded="0" />
        {{ label }}
        <nuxt-link :to="event.url" class="text-primary"> {{ event.title }}</nuxt-link>
        <!-- <Timer v-show="timerLabelPrefix" :deadline="event.eventEndDate" :label-prefix="timerLabelPrefix" /> -->
      </li>
    </ul>
  </div>
</template>

<script>
import Timer from "@/components/shared/Timer.vue"
import moments from "@/mixins/moments"

export default {
  name: "ArtworkEventCard",
  components: { Timer },
  props: {
    eventType: { type: String, required: true },
    event: { type: Object, required: true },
  },
  computed: {
    label() {
      if (this.event.eventStartDate <= this.currentTime && this.event.eventEndDate > this.currentTime)
        return `Currently in an ${this.eventType}: `
      else if (this.event.eventStartDate > this.currentTime) return `In an upcoming ${this.eventType}: `
      else return ""
    },
    timerLabelPrefix() {
      if (this.event.eventStartDate <= this.currentTime && this.event.eventEndDate > this.currentTime) return "Ends in "
      else if (this.event.eventStartDate > this.currentTime) return "Starts in "
      else return ""
    },
    currentTime() {
      return moments.ToString(Date.now(), "YYYY-MM-DD HH:mm:ss")
    },
  },
}
</script>

<style lang="scss" scoped>
img {
  width: 45px;
  height: 45px;
}

.product-details-content .product-info {
  margin-top: 10px;
}
</style>
