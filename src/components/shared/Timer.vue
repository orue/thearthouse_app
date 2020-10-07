<template>
  <div>
    <div>Deadline: {{ deadline }}</div>
    <div>Current Time: {{ currentTime }}</div>
    <div>Expired: {{ expired }}</div>
  </div>
</template>

<script>
import { mapGetters, mapState } from "vuex"
import moment from "moment"

export default {
  props: {
    deadline: { type: Date, required: false, default: undefined },
    secondsToComplete: { type: Number, required: false, default: undefined },
  },
  data() {
    return {
      currentTime: null,
      speed: 1000,
      expired: null,
    }
  },
  mounted() {
    if (!this.deadline && !this.secondsToComplete) throw new Error("Specify deadline or secondsToComplete")
    if (this.deadline && this.secondsToComplete) throw new Error("Specify only one - deadline or secondsToComplete")
    if (!this.deadline) {
      this.deadline = moment(new Date()).add(this.secondsToComplete, "seconds")
    }
    setTimeout(this.countdown, 1)
  },
  methods: {
    countdown() {
      let t = Date.parse(this.deadline) - Date.parse(new Date())
      let seconds = Math.floor((t / 1000) % 60)
      let minutes = Math.floor((t / 1000 / 60) % 60)
      let hours = Math.floor((t / (1000 * 60 * 60)) % 24)
      let days = Math.floor(t / (1000 * 60 * 60 * 24))
      if (t > 0) {
        this.expired = false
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
