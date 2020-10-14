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
      <span class="date"><i class="fas fa-calendar" /> {{ event.eventDates }}</span>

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

export default {
  props: {
    event: { required: true, type: Object },
    eventType: { required: true, type: String },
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
</style>
