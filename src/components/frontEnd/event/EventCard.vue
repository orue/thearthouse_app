<template>
  <div class="single-blog-post">
    <div class="blog-image">
      <nuxt-link :to="event.url">
        <img :src="event.featureImageUrl" :alt="event.title" />
        <h2>
          <Timer v-show="showAuctionTimer" :deadline="event.eventEndDate" class="carousel-caption text-primary px-2" />
        </h2>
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
      <div>
        <span class="date"><i class="fas fa-calendar" /> {{ event.eventDates }}</span>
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
    showAuctionTimer() {
      return this.eventType === "auction" && this.eventEndDate > Date.now()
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
.centered {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
</style>
