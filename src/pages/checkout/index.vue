<template>
  <div>
    <div>Reservation: {{ order.id }}</div>
    <div>Artwork: {{ order.artworkUrl }}</div>
    <div>User: {{ order.userId }}</div>
    <Timer :deadline="order.dateExpired" />
  </div>
</template>

<script>
import Timer from "@/components/shared/Timer"
import { mapGetters, mapState } from "vuex"
import moments from "@/mixins/moments"
import IsEmptyObject from "@/mixins/IsEmptyObject"

export default {
  name: "Checkout",
  components: { Timer },
  data() {
    return {
      currentTime: null,
      deadline: null,
      speed: 1000,
      secondsToComplete: 300,
      expired: null,
    }
  },
  computed: {
    ...mapState({
      artwork: (state) => {
        return state.frontEnd.artworks.artwork
      },
      order: (state) => {
        return state.user && state.user.order && state.user.order.id ? state.user.order : {}
      },
      user: (state) => {
        return state.user ? state.user.user : {}
      },
    }),
    expirationDate() {
      return moments.ToDateTimeMoment(this.order.dateExpired, "YYYY-MM-DDTHH:mm:ss.sssZ")
    },
  },
  mounted() {
    if (IsEmptyObject(this.order)) {
      // order won't be populated on page refresh or direct link
      this.$store.dispatch("user/fetchCart")
    }
  },
}
</script>

<style lang="scss" scoped></style>
