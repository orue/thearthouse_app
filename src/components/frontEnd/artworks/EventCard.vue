<template>
  <div>
    <Timer :deadline="event.eventEndDate" />
    <span>
      <b-img :src="event.thumbUrl" rounded="0" />
      {{ label }}
      <nuxt-link :to="event.url"> {{ event.title }}</nuxt-link>
    </span>
  </div>
</template>

<script>
import Timer from "@/components/shared/Timer.vue"

export default {
  name: "EventCard",
  components: { Timer },
  props: {
    eventType: { type: String, required: true },
    event: { type: Object, required: true },
  },
  computed: {
    label() {
      return `Currently in an ${this.eventType}: `
    },
  },
}
</script>

<style lang="scss" scoped>
img {
  width: 45px;
  height: 45px;
}
</style>
