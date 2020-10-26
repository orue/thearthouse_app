<template>
  <div class="auction-timer">
    <client-only>
      <div class="deadline">Deadline: {{ deadline }}</div>
      <div v-show="!expired" class="remaining-time">
        {{ displayTime }}
      </div>
      <div class="expired">Expired: {{ expired }}</div>
    </client-only>
  </div>
</template>

<script>
import { mapGetters, mapState } from "vuex"
import moments from "@/mixins/moments"

export default {
  props: {
    deadline: { type: String, required: false, default: undefined }, // type: moment
    secondsToComplete: { type: Number, required: false, default: undefined },
    labelPrefix: { type: String, required: false, default: "" },
  },
  data() {
    return {
      remainingTime: null,
      speed: 1000,
      expired: null,
    }
  },
  computed: {
    timerEndTime() {
      if (this.deadline) {
        return moments.ToDateTimeMoment(this.deadline)
      } else {
        return moments.ToDateTimeMoment(new Date()).add(this.secondsToComplete, "seconds")
      }
    },
    displayDays() {
      return moments.zeroPad(this.remainingTime.days)
    },
    displayHours() {
      return moments.zeroPad(this.remainingTime.hours)
    },
    displayMinutes() {
      return moments.zeroPad(this.remainingTime.minutes)
    },
    displaySeconds() {
      return moments.zeroPad(this.remainingTime.seconds)
    },
    displayTime() {
      if (!this.remainingTime) return ""
      if (this.displayDays > 1) return `${this.labelPrefix} ${this.displayDays} days`
      else if (this.expired) return "This auction has ended"
      else return `${this.labelPrefix} ${this.displayHours}:${this.displayMinutes}:${this.displaySeconds}`
    },
  },
  mounted() {
    if (!this.deadline && !this.secondsToComplete) throw new Error("Specify deadline or secondsToComplete")
    if (this.deadline && this.secondsToComplete) throw new Error("Specify only one - deadline or secondsToComplete")
    this.$emit("TimerExpired", false)
    setTimeout(this.countdown, 1)
  },
  methods: {
    countdown() {
      let t = Date.parse(this.timerEndTime) - Date.parse(new Date())
      let seconds = Math.floor((t / 1000) % 60)
      let minutes = Math.floor((t / 1000 / 60) % 60)
      let hours = Math.floor((t / (1000 * 60 * 60)) % 24)
      let days = Math.floor(t / (1000 * 60 * 60 * 24))
      if (t > 0) {
        this.expired = false
        this.remainingTime = {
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

<style lang="scss" scoped>
.auction-timer .expired {
  display: none;
}
.auction-timer .deadline {
  display: none;
}
.auction-timer .remaining-time .remaining-time-label {
  display: none;
}
.auction-timer .remaining-time .remaining-time-value {
  float: left;
}
.auction-timer .remaining-time .remaining-time-delimiter {
  float: left;
}
</style>
