<template>
  <div>
    <div>Reservation: {{ reservation.id }}</div>
    <div>Artwork: {{ reservation.artworkUrl }}</div>
    <div>User: {{ reservation.userId }}</div>
    <Timer :deadline="reservationDate" />
  </div>
</template>

<script>
import Timer from "@/components/shared/Timer"
import { mapGetters, mapState } from "vuex"
import moment from "moment"
import global from "@/mixins/global"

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
    reservationDate() {
      return moment(this.reservation.dateExpired)
    },
  },
  mounted() {
    if (global.methods.IsEmptyObject(this.reservation)) {
      // reservation won't be populated on page refresh or direct link
      this.$store.dispatch("user/fetchCart")
    }
  },
}
</script>

<style lang="scss" scoped></style>
