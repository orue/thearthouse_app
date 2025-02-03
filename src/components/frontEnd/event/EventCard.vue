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
        <span class="date"><i class="fas fa-calendar" /> {{ eventDates }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex"
import moment from "moment"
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
    eventDates() {
      return `${moments.formatDate(new Date(this.eventStartDate))} - ${moments.formatDate(new Date(this.eventEndDate))}`
    },
    currentTime() {
      return moments.UTCTime()
    },
    eventStartDate() {
      return moment(this.event.eventStartDate).toISOString()
    },
    eventEndDate() {
      return moment(this.event.eventEndDate).toISOString()
    },
    submissionDeadline() {
      return moment(this.event.submissionDeadline).toISOString()
    },
    notificationDate() {
      return moment(this.event.notificationDate).toISOString()
    },
    showAuctionTimer() {
      return this.eventType === "auction" && this.eventStartDate <= this.currentTime && this.eventEndDate > this.currentTime
    },
    showSubmissionTimer() {
      return this.eventType === "exhibition" && this.submissionDeadline && this.submissionDeadline > this.currentTime
    },
    showUpcomingAuction() {
      return this.showSubmissionTimer == false && this.eventStartDate > this.currentTime
    },
  },
}
</script>

<style lang="scss" scope>
.single-blog-post {
  max-height: 100%;
  overflow-wrap: anywhere;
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
