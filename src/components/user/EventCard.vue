<template>
  <div>
    <div class="single-blog-post">
      <div class="blog-image">
        <nuxt-link :to="event.url">
          <img :src="event.featureImageUrl" :alt="event.title" />
        </nuxt-link>
      </div>

      <div class="blog-post-content">
        <h3 v-show="event.title">
          <nuxt-link :to="event.url">
            {{ event.title }}
          </nuxt-link>
        </h3>

        <h5>
          <span>{{ event.eventStartDate | formatDate }} - {{ event.eventEndDate | formatDate }}</span>
        </h5>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "EventCard",
  props: { event: { type: Object, required: true } },
}
</script>

<style lang="scss" scoped>
.single-blog-post .blog-post-content h3 {
  font-size: 16px;
  font-weight: 400;
}
.single-blog-post .blog-post-content h3 a {
  color: var(--primary);
}
a {
  text-decoration: none;
  background-color: transparent;
}
</style>
