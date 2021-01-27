<template>
  <div class="artwork-card-div">
    <div class="single-blog-post">
      <div class="blog-image" @click="openEditModal()">
        <img :src="artwork.coverImageUrl" :alt="artwork.title" />
      </div>
      <!-- <i v-if="showDeleteButton" @click="$emit('deleteArtwork')" class="fas fa-times-circle"></i> -->
      <span v-if="showDeleteButton" class="close" @click="$emit('deleteArtwork')">&times;</span>

      <div class="blog-post-content" @click="openEditModal()">
        <h3 class="text-primary">
          {{ artwork.title }}
        </h3>
        <b-button v-show="showEditButton" @click="openEditModal()"> EDIT </b-button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ArtworkCard",
  props: {
    artwork: { type: Object, required: true },
    showDeleteButton: { type: Boolean, required: false, default: true },
    showEditButton: { type: Boolean, required: false, default: true },
  },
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
.close {
  position: absolute;
  top: 2px;
  right: 2px;
  z-index: 100;
  background-color: #fff;
  padding: 5px 2px 2px;
  color: #000;
  font-weight: bold;
  cursor: pointer;
  opacity: 0.2;
  text-align: center;
  font-size: 22px;
  line-height: 10px;
  border-radius: 50%;
}
:hover .close {
  opacity: 1;
}
</style>
