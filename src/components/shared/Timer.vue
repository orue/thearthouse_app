<template>
  <div class="auction-timer">
    <client-only>
      <div class="deadline">Deadline: {{ deadline }}</div>
      <div v-show="!expired" class="remaining-time">
        <div v-if="remainingTime" class="remaining-time-days">
          <span class="remaining-time-label remaining-time-days-label"> days: </span>
          <span class="remaining-time-value remaining-time-days-value"> {{ remainingTime.days }} </span>
          <span class="remaining-time-delimiter remaining-time-days-delimiter"> : </span>
        </div>
        <div v-if="remainingTime" class="remaining-time-hours">
          <span class="remaining-time-label remaining-time-hours-label"> hours: </span>
          <span class="remaining-time-value remaining-time-hours-value">
            {{ remainingTime.hours | zeroPad }}
          </span>
          <span class="remaining-time-delimiter remaining-time-hours-delimiter"> : </span>
        </div>
        <div v-if="remainingTime" class="remaining-time-minutes">
          <span class="remaining-time-label remaining-time-minutes-label"> minutes: </span>
          <span class="remaining-time-value remaining-time-minutes-value">
            {{ remainingTime.minutes | zeroPad }}
          </span>
          <span class="remaining-time-delimiter remaining-time-minutes-delimiter"> : </span>
        </div>
        <div v-if="remainingTime" class="remaining-time-seconds">
          <span class="remaining-time-label remaining-time-seconds-label"> seconds: </span>
          <span class="remaining-time-value remaining-time-seconds-value">
            {{ remainingTime.seconds | zeroPad }}
          </span>
          <!-- <span class="remaining-time-delimiter remaining-time-seconds-delimiter"> : </span> -->
        </div>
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
