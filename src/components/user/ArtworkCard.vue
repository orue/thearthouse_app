<template>
  <div>
    <div class="single-blog-post">
      <div class="blog-image">
        <nuxt-link :to="artwork.url">
          <img :src="artwork.coverImageUrl" :alt="artwork.title" />
        </nuxt-link>
      </div>

      <div class="blog-post-content">
        <h3>
          <nuxt-link :to="artwork.url">
            {{ artwork.title }}
          </nuxt-link>
        </h3>

        <h5 v-show="artwork.artistName">
          {{ artwork.artistName }}
        </h5>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ArtworkCard",
  props: { artwork: { type: Object, required: true } },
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
