<template>
  <div class="artwork-card-div" @click="openEditModal()">
    <div class="single-blog-post">
      <div class="blog-image">
        <img :src="artwork.coverImageUrl" :alt="artwork.title" />
      </div>

      <div class="blog-post-content">
        <h3 class="text-primary">
          {{ artwork.title }}
        </h3>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ArtworkCard",
  props: { artwork: { type: Object, required: true } },
  methods: {
    openEditModal() {
      this.$emit("openEditModal")
    },
  },
}
</script>

<style lang="scss" scoped>
.artwork-card-div {
  cursor: pointer;
}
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
