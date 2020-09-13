<template>
  <div class="single-blog-post">
    <div class="blog-image">
      <nuxt-link :to="item.url">
        <img :src="item.featureImageUrl" :alt="item.title" />
      </nuxt-link>
    </div>
    <div class="blog-post-content">
      <div class="post-tag">
        <span>{{ item.category }}</span>
      </div>
      <h3>
        <nuxt-link :to="item.url">
          {{ item.title }}
        </nuxt-link>
      </h3>
      <span class="date"><i class="fas fa-calendar" /> {{ item.eventDate | formatDate }}</span>
      <br />
      <p>{{ item.preview }}</p>
      <nuxt-link :to="item.url" class="read-more-btn">
        Read More
      </nuxt-link>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    item: {
      required: true,
      type: Object,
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
</style>
