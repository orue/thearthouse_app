<template>
  <div class="single-blog-post">
    <div class="blog-image">
      <nuxt-link :to="event.url">
        <img :src="event.featureImageUrl" :alt="event.title" />
      </nuxt-link>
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
      <div v-show="showEventDates">
        <span class="date"><i class="fas fa-calendar" /> {{ event.eventDates }}</span>
      </div>
      <div v-show="showAuctionTimer">
        <Timer :deadline="eventEndDate" />
      </div>

      <!-- <br />
      <p>{{ event.preview }}</p>
      <nuxt-link :to="event.url" class="read-more-btn">
        Read More
      </nuxt-link> -->
    </div>
  </div>
</template>

<script>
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
    eventEndDate() {
      return moments.ToDateTimeMoment(this.event.eventEndDate)
    },
    showEventDates() {
      return this.eventType === "exhibition"
    },
    showAuctionTimer() {
      return this.eventType === "auction" && this.eventEndDate > Date.now()
    },
  },
}
</script>

<style scope>
.single-blog-post {
  max-height: 100%;
}
.single-blog-post .blog-image {
  position: relative;
  overflow: hidden;
  /* height: 280px; */
}
.auction-timer .expired {
  display: none;
}
.auction-timer .deadline {
  display: none;
}
.auction-timer .remaining-time .remaining-time-hours {
  font-size: 20px;
}
.auction-timer .remaining-time .remaining-time-hours .remaining-time-hours-value {
  font-weight: bold;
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
