<template>
  <div>
    <div>Reservation: {{ reservation.id }}</div>
    <div>Artwork: {{ reservation.artworkUrl }}</div>
    <div>User: {{ reservation.userId }}</div>
    <Timer :deadline="expirationDate" />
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
      reservation: (state) => {
        return state.user && state.user.reservation && state.user.reservation.id ? state.user.reservation : {}
      },
      user: (state) => {
        return state.user ? state.user.user : {}
      },
    }),
    expirationDate() {
      return moments.ToDateTimeMoment(this.reservation.dateExpired, "YYYY-MM-DDTHH:mm:ss.sssZ")
    },
  },
  mounted() {
    if (IsEmptyObject(this.reservation)) {
      // reservation won't be populated on page refresh or direct link
      this.$store.dispatch("user/fetchCart")
    }
  },
}
</script>

<style lang="scss" scoped></style>
