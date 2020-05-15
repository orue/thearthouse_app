<template>
  <div class="single-blog-post">
    <div class="blog-image">
      <nuxt-link :to="`/press/${item.slug}`">
        <img :src="item.imageUrl" :alt="item.title" />
      </nuxt-link>
    </div>
    <div class="blog-post-content">
      <div class="post-tag">
        <span>{{ item.category }}</span>
      </div>
      <h3>
        <nuxt-link :to="`/press/${item.slug}`">
          {{ item.title }}
        </nuxt-link>
      </h3>
      <span class="date"><i class="fa fa-calendar" /> {{ item.eventDate | formatDate }}</span>
      <br />
      <p>{{ getPreview(item.body) }}</p>
      <nuxt-link :to="`/press/${item.slug}`" class="read-more-btn">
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
  methods: {
    getPreview(body) {
      let previewLength = 120
      if (body) {
        if (body.length > previewLength) return body.substring(0, previewLength) + "..."
        else return body
      } else return ""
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
  height: 280px;
}
</style>
