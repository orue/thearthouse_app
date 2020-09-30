<template>
  <span>
    {{ label }}
    <nuxt-link :to="event.url"> {{ event.title }} </nuxt-link>
  </span>
</template>

<script>
export default {
  name: "EventCard",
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

<style lang="scss" scoped></style>
