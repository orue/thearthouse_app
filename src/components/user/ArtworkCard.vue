<template>
  <div>
    <div class="single-blog-post">
      <div class="blog-image">
        <nuxt-link :to="artwork.url">
          <img :src="artwork.coverImageUrl" :alt="artwork.title" />
        </nuxt-link>
      </div>

      <div class="blog-post-content">
        <h5>
          {{ artwork.artistName }}
        </h5>

        <h3>
          <nuxt-link :to="artwork.url">
            {{ artwork.title }}
          </nuxt-link>
        </h3>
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

<style lang="scss" scoped></style>
