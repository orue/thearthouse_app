<template>
  <div class="single-blog-post">
    <div class="blog-image">
      <nuxt-link :to="event.url">
        <img :src="event.featureImageUrl" :alt="event.title" />
      </nuxt-link>

      <div v-if="showAuctionTimer" class="time-card">
        <Timer v-if="showAuctionTimer" :deadline="eventEndDate" label-prefix="Ends in " />
      </div>
      <div v-if="showSubmissionTimer" class="time-card">
        <Timer v-if="showSubmissionTimer" :deadline="submissionDeadline" label-prefix="Submission Deadline: " />
      </div>
      <div v-if="showUpcomingAuction" class="time-card">
        <Timer v-if="showUpcomingAuction" :deadline="eventStartDate" label-prefix="Starts in " />
      </div>
    </div>

    <div class="blog-post-content">
      <div class="post-tag">
        <span>{{ event.category }}</span>
      </div>
      <h3>
        <nuxt-link :to="event.url">
          {{ event.title }}
        </nuxt-link>
      </h3>
      <div>
        <span class="date"><i class="fas fa-calendar" /> {{ event.eventDates }}</span>
      </div>
      <!-- <div>{{ $moment_timezone(eventStartDate).tz(user.timezone) }}</div> -->
      <div>{{ eventStartDate }}</div>
      <!-- <div>{{ $moment_timezone(eventEndDate).tz(user.timezone) }}</div> -->
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex"
import Timer from "@/components/shared/Timer"
import moments from "@/mixins/moments"

export default {
  name: "EventCard",
  components: { Timer },
  props: {
    event: { required: true, type: Object },
    eventType: { required: true, type: String },
  },
  computed: {
    ...mapState({
      user: (state) => {
        return { ...state.user.user }
      },
    }),
    currentTime() {
      return moments.ToString(Date.now(), "YYYY-MM-DD HH:mm:ss")
    },
    eventStartDate() {
      return moments.ToString(this.event.eventStartDate, "YYYY-MM-DD HH:mm:ss")
    },
    eventEndDate() {
      return moments.ToString(this.event.eventEndDate, "YYYY-MM-DD HH:mm:ss")
    },
    submissionDeadline() {
      return moments.ToString(this.event.submissionDeadline, "YYYY-MM-DD HH:mm:ss")
    },
    notificationDate() {
      return moments.ToString(this.event.notificationDate, "YYYY-MM-DD HH:mm:ss")
    },
    showAuctionTimer() {
      return (
        this.eventType === "auction" &&
        this.event.eventStartDate <= moments.UTCTime() &&
        this.event.eventEndDate > moments.UTCTime()
      )
    },
    showSubmissionTimer() {
      return (
        this.eventType === "exhibition" && this.event.submissionDeadline && this.event.submissionDeadline > moments.UTCTime()
      )
    },
    showUpcomingAuction() {
      return this.eventType === "auction" && this.event.eventStartDate > moments.UTCTime()
    },
  },
}
</script>

<style lang="scss" scope>
.single-blog-post {
  max-height: 100%;
}
.single-blog-post .blog-image {
  position: relative;
  overflow: hidden;
}
.blog-image {
  position: relative;
  text-align: center;
}
.timer-title {
  background: #222;
}

.time-card {
  color: var(--primary);
  background: #222;
  margin-bottom: 1.2rem;
  text-transform: capitalize;
  // font-size: 0.9rem;
  font-weight: 500;
  padding-top: 7px;
  padding-right: 20px;
  padding-bottom: 7px;
  padding-left: 20px;
  position: absolute;
  left: 0;
  top: 180px;
}
</style>
