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

function getReservation() {
  return JSON.parse(
    '{ "artworkId": "uJzOhWgCPJPWciYAEXLf", "artworkUrl": "/artists/mr-rebando/artworks/roadrunner", "userId": "wCqhunbuTiNCMoHRLzxRckyPrB82", "dateCreated": "2020-10-06T16:15:11.685Z", "dateModified": "2020-10-06T15:49:27.902Z" }'
  )
}
export default {
  name: "Checkout",
  components: { Timer },
  fetch() {
    this.$store.dispatch("user/fetchCart")
  },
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
        if (state.user && state.user.reservation.id) return state.user.reservation
        else return getReservation()
      },
    }),
    reservationDate() {
      return moment(this.reservation.dateCreated).add(5, "minutes")
    },
  },
  mounted() {
    const createDate = this.reservation ? moment(this.reservation.dateCreated) : undefined
    if (createDate) {
      this.deadline = createDate.add(this.secondsToComplete, "seconds")
      this.expired = false
      setTimeout(this.countdown, 1)
    }
  },
  methods: {
    countdown() {
      let t = Date.parse(this.deadline) - Date.parse(new Date())
      let seconds = Math.floor((t / 1000) % 60)
      let minutes = Math.floor((t / 1000 / 60) % 60)
      let hours = Math.floor((t / (1000 * 60 * 60)) % 24)
      let days = Math.floor(t / (1000 * 60 * 60 * 24))
      if (t > 0) {
        this.currentTime = {
          total: t,
          days: days,
          hours: hours,
          minutes: minutes,
          seconds: seconds,
        }
        setTimeout(this.countdown, this.speed)
      } else {
        this.expired = true
        this.currentTime = {
          total: 0,
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped></style>
