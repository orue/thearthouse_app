<template>
  <div>
    <client-only>
      <div>Deadline: {{ deadline }}</div>
      <div v-show="!expired">Remaining Time: {{ remainingTime }}</div>
      <div>Expired: {{ expired }}</div>
    </client-only>
  </div>
</template>

<script>
import { mapGetters, mapState } from "vuex"
import moments from "@/mixins/moments"

export default {
  props: {
    deadline: { type: Object, required: false, default: undefined }, // type: moment
    secondsToComplete: { type: Number, required: false, default: undefined },
  },
  data() {
    return {
      remainingTime: null,
      speed: 1000,
      expired: null,
    }
  },
  mounted() {
    if (!this.deadline && !this.secondsToComplete) throw new Error("Specify deadline or secondsToComplete")
    if (this.deadline && this.secondsToComplete) throw new Error("Specify only one - deadline or secondsToComplete")
    if (!this.deadline) {
      this.deadline = moments.ToDateTimeMoment(new Date()).add(this.secondsToComplete, "seconds")
    }
    this.$emit("TimerExpired", false)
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
        this.remainingTime = {
          total: t,
          days: days,
          hours: hours,
          minutes: minutes,
          seconds: seconds,
        }
        setTimeout(this.countdown, this.speed)
      } else {
        this.$emit("TimerExpired", true)
        this.expired = true
        this.remainingTime = {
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
